#!/usr/bin/env node
// Builds the page, then serves site/dist on http://localhost:4173 (PORT to change).
import { once } from "node:events";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { constants, createBrotliCompress, createGzip } from "node:zlib";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".bin": "application/octet-stream",
};

// Ignore unsupported units, malformed syntax and multipart ranges.
function singleRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header);
  if (!match || (!match[1] && !match[2])) return;
  const [, first, last] = match;
  const start = first ? Number(first) : Math.max(0, size - Number(last));
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
  if (start > end) return "unsatisfiable";
  return { start, end };
}

function encodingFor(header = "") {
  let best, quality = 0;
  for (const raw of header.split(",")) {
    const part = raw.trim();
    if (!part) continue;
    const semi = part.indexOf(";");
    const coding = (semi < 0 ? part : part.slice(0, semi)).trim().toLowerCase();
    if (coding !== "br" && coding !== "gzip") continue;
    let q = 1;
    if (semi >= 0) {
      const m = /^q\s*=\s*([\d.]+)$/i.exec(part.slice(semi + 1).trim());
      if (!m) continue;
      q = Number(m[1]);
    }
    if (q > 0 && q <= 1 && (q > quality || (q === quality && coding === "br"))) {
      best = coding;
      quality = q;
    }
  }
  return best;
}

function notFound(req, res) {
  if (req.method === "HEAD") return res.writeHead(404).end();
  return res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("not found");
}

function inside(root, file) {
  const rel = path.relative(root, file);
  return rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
}

async function lookup(root, file) {
  if (!inside(root, file)) return;
  const resolved = await fs.promises.realpath(file);
  if (!inside(root, resolved)) return;
  return { file: resolved, stat: await fs.promises.stat(resolved) };
}

export function createHandler(distDir) {
  let root;
  return async (req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      return res.writeHead(405, { Allow: "GET, HEAD" }).end();
    }

    // Check the original path before URL parsing can discard dot segments.
    let rel;
    try {
      const raw = /^https?:\/\/[^/?]+/i.test(req.url)
        ? req.url.replace(/^https?:\/\/[^/?]+/i, "") || "/"
        : req.url;
      rel = decodeURIComponent(raw.split("?", 1)[0]);
    } catch {
      return res.writeHead(400).end();
    }
    if (!rel.startsWith("/") || rel.includes("\0")) return res.writeHead(400).end();

    try {
      root ??= await fs.promises.realpath(distDir);
      let asset = await lookup(root, path.resolve(root, "." + rel));
      if (asset?.stat.isDirectory()) asset = await lookup(root, path.join(asset.file, "index.html"));
      else if (asset && rel.length > 1 && rel.endsWith("/")) return notFound(req, res);
      if (!asset) return res.writeHead(403).end();
      if (!asset.stat.isFile()) return notFound(req, res);
      if (res.destroyed) return;

      const { file, stat: { size, mtimeMs } } = asset;
      const type = TYPES[path.extname(file).toLowerCase()] ?? TYPES[".bin"];
      const etag = `W/"${size.toString(16)}-${Math.floor(mtimeMs).toString(16)}"`;
      res.setHeader("ETag", etag);
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Accept-Ranges", "bytes");
      const compressible = size >= 512 && type.endsWith("; charset=utf-8");
      if (compressible) res.setHeader("Vary", "Accept-Encoding");

      const tags = req.headers["if-none-match"]?.split(",").map(tag => tag.trim());
      if (tags?.some(tag => tag === "*" || tag === etag || tag === etag.slice(2))) {
        return res.writeHead(304).end();
      }

      // Range applies only to GET. Our weak validator cannot satisfy If-Range.
      const range = req.method === "GET" && !req.headers["if-range"]
        ? singleRange(req.headers.range, size) : undefined;
      if (range === "unsatisfiable") {
        return res.writeHead(416, { "Content-Range": `bytes */${size}`, "Content-Length": 0 }).end();
      }

      let source;
      if (req.method === "GET" && size) {
        const expected = range ? range.end - range.start + 1 : size;
        source = fs.createReadStream(file, range ?? { start: 0, end: size - 1 });
        source.once("end", () => {
          if (source.bytesRead !== expected) res.destroy();
        });
        await once(source, "open");
        if (res.destroyed) return source.destroy();
      }

      res.setHeader("Content-Type", type);
      const encoding = !range && compressible && encodingFor(req.headers["accept-encoding"]);
      if (range) {
        res.statusCode = 206;
        res.setHeader("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
        res.setHeader("Content-Length", range.end - range.start + 1);
      } else if (encoding) {
        res.setHeader("Content-Encoding", encoding);
      } else {
        res.setHeader("Content-Length", size);
      }
      if (!source) return res.end();

      // pipeline destroys the file and compressor on disconnect or stream error.
      if (encoding) {
        const compress = encoding === "br"
          ? createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 4 } })
          : createGzip({ level: 1 });
        await pipeline(source, compress, res);
      } else {
        await pipeline(source, res);
      }
    } catch (err) {
      if (res.destroyed) return;
      if (res.headersSent) return res.destroy();
      for (const name of res.getHeaderNames()) res.removeHeader(name);
      if (err.code === "ENOENT" || err.code === "ENOTDIR" || err.code === "ENAMETOOLONG") return notFound(req, res);
      if (["EACCES", "EPERM", "ELOOP"].includes(err.code)) return res.writeHead(403).end();
      console.error(err);
      res.writeHead(500).end();
    }
  };
}

function isMain() {
  if (!process.argv[1]) return false;
  try { return fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url); }
  catch { return false; }
}

if (isMain()) {
  await import("./build.mjs");
  const dist = fileURLToPath(new URL("./dist/", import.meta.url));
  const port = Number(process.env.PORT || 4173);
  http.createServer(createHandler(dist)).listen(port, () => console.log(`http://localhost:${port}`));
}
