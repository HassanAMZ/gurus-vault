import assert from "node:assert/strict";
import { once } from "node:events";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { brotliDecompressSync, gunzipSync } from "node:zlib";
import { createHandler } from "./dev.mjs";

const types = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  svg: "image/svg+xml; charset=utf-8",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  ico: "image/x-icon",
  woff2: "font/woff2",
  mp4: "video/mp4",
  vtt: "text/vtt; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  xml: "application/xml; charset=utf-8",
  bin: "application/octet-stream",
  unknown: "application/octet-stream",
};
const data = Buffer.from(JSON.stringify(Array.from({ length: 1000 }, (_, i) => i)));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "vault-dev-"));
const dist = path.join(temp, "dist");
const server = http.createServer(createHandler(dist));
let port;

before(async () => {
  fs.mkdirSync(path.join(dist, "nested"), { recursive: true });
  for (const ext of Object.keys(types)) fs.writeFileSync(path.join(dist, "file." + ext), data);
  fs.writeFileSync(path.join(dist, "index.html"), data);
  fs.writeFileSync(path.join(dist, "nested/index.html"), "nested");
  fs.writeFileSync(path.join(dist, "empty.bin"), "");
  fs.writeFileSync(path.join(dist, "small.txt"), data.subarray(0, 511));
  fs.writeFileSync(path.join(dist, "space name.txt"), data.subarray(0, 512));
  fs.writeFileSync(path.join(dist, "large.bin"), "");
  fs.truncateSync(path.join(dist, "large.bin"), 32 * 1024 * 1024);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  port = server.address().port;
});

after(async () => {
  await new Promise(resolve => server.close(resolve));
  fs.rmSync(temp, { recursive: true, force: true });
});

// Send the raw request target, preserving dot segments and malformed escapes.
function request(target, headers = {}, method = "GET") {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, path: target, headers, method, agent: false }, res => {
      const chunks = [];
      res.on("data", chunk => chunks.push(chunk));
      res.on("error", reject);
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on("error", reject);
    req.end();
  });
}

function observeReads(t, observe) {
  const original = fs.createReadStream;
  t.after(() => { fs.createReadStream = original; });
  fs.createReadStream = (...args) => {
    const source = original(...args);
    observe(source);
    return source;
  };
}

test("serves all MIME types with the file length and range support", async () => {
  for (const [ext, type] of Object.entries(types)) {
    const { status, headers, body } = await request("/file." + ext);
    assert.equal(status, 200);
    assert.equal(headers["content-type"], type, ext);
    assert.equal(headers["content-length"], String(data.length));
    assert.equal(headers["accept-ranges"], "bytes");
    assert.deepEqual(body, data);
  }
  assert.deepEqual((await request("/")).body, data);
  assert.equal((await request("/nested/?test=1")).body.toString(), "nested");
  assert.equal((await request("/missing")).status, 404);
  assert.equal((await request("/file.mp4/foo")).status, 404);
});

test("Safari probe, bounded, open, suffix and clamped ranges read the requested bytes", async () => {
  const last = data.length - 1;
  for (const [range, start, end] of [
    ["bytes=0-1", 0, 1],
    ["bytes=0-1023", 0, 1023],
    ["bytes=1024-", 1024, last],
    ["bytes=-512", data.length - 512, last],
    ["bytes=99-999999", 99, last],
    ["bytes=-999999", 0, last],
    ["BYTES=5-5", 5, 5],
  ]) {
    const { status, headers, body } = await request("/file.mp4", { range });
    assert.equal(status, 206, range);
    assert.equal(headers["content-range"], `bytes ${start}-${end}/${data.length}`);
    assert.equal(headers["content-length"], String(end - start + 1));
    assert.equal(headers["accept-ranges"], "bytes");
    assert.equal(headers["content-type"], "video/mp4");
    assert.deepEqual(body, data.subarray(start, end + 1));
  }
});

test("one stat per file, two for an index, and only the requested bytes read", async t => {
  const original = fs.promises.stat;
  t.after(() => { fs.promises.stat = original; });
  let stats = 0;
  fs.promises.stat = (...args) => { stats++; return original(...args); };
  let stream;
  observeReads(t, source => { stream = source; });
  await request("/file.mp4", { range: "bytes=100-101" });
  assert.equal(stats, 1);
  assert.equal(stream.bytesRead, 2);
  stats = 0;
  await request("/nested/");
  assert.equal(stats, 2);
});

test("unsatisfiable ranges return an empty 416 with the resource size", async () => {
  for (const range of [`bytes=${data.length}-`, "bytes=99999-100000", "bytes=7-3", "bytes=-0", "bytes=0-1"]) {
    const empty = range === "bytes=0-1";
    const { status, headers, body } = await request(empty ? "/empty.bin" : "/file.mp4", { range });
    assert.equal(status, 416, range);
    assert.equal(headers["content-range"], "bytes */" + (empty ? 0 : data.length));
    assert.equal(headers["accept-ranges"], "bytes");
    assert.equal(body.length, 0);
  }
});

test("unsupported units, malformed and multipart ranges fall back to the full file", async () => {
  for (const range of ["bytes=0-1, 4-5", "items=0-1", "bytes=-", "bytes=foo"]) {
    const { status, headers, body } = await request("/file.mp4", { range });
    assert.equal(status, 200);
    assert.equal(headers["content-range"], undefined);
    assert.deepEqual(body, data);
  }
});

test("HEAD matches GET metadata without opening a stream, POST returns 405", async t => {
  const get = await request("/file.mp4");
  let opens = 0;
  observeReads(t, () => { opens++; });
  const head = await request("/file.mp4", { range: "bytes=0-1" }, "HEAD");
  assert.equal(head.status, 200);
  for (const name of ["content-type", "content-length", "accept-ranges", "etag"]) {
    assert.equal(head.headers[name], get.headers[name]);
  }
  assert.equal(head.body.length, 0);
  const encoded = await request("/", { "accept-encoding": "br" }, "HEAD");
  assert.equal(encoded.headers["content-encoding"], "br");
  assert.equal(encoded.headers["content-length"], undefined);
  assert.equal(encoded.headers.vary, "Accept-Encoding");
  assert.equal(encoded.body.length, 0);
  const post = await request("/", {}, "POST");
  assert.equal(post.status, 405);
  assert.equal(post.headers.allow, "GET, HEAD");
  assert.equal(opens, 0);
});

test("weak ETag revalidation takes precedence over Range and preserves Vary", async () => {
  const { mtimeMs } = fs.statSync(path.join(dist, "index.html"));
  const etag = `W/"${data.length.toString(16)}-${Math.floor(mtimeMs).toString(16)}"`;
  const first = await request("/", { "if-none-match": '"stale"' });
  assert.equal(first.status, 200);
  assert.equal(first.headers.etag, etag);
  for (const value of [etag, '"other", ' + etag, etag.slice(2), "*"]) {
    const result = await request("/", { "if-none-match": value, range: "bytes=0-1" });
    assert.equal(result.status, 304);
    assert.equal(result.headers.etag, etag);
    assert.equal(result.headers.vary, "Accept-Encoding");
    assert.equal(result.body.length, 0);
  }
  assert.equal((await request("/", { range: "bytes=0-1", "if-range": etag })).status, 200);
});

test("compresses text at 512 bytes, negotiating Brotli and gzip by quality", async () => {
  for (const [accept, encoding] of [
    ["br", "br"], ["gzip", "gzip"], ["gzip, br", "br"], ["br;q=0, gzip", "gzip"],
    ["gzip;q=0.8, br;q=0.2", "gzip"], ["br; q=0.0, gzip;q=0", undefined],
  ]) {
    for (const target of ["/file.html", "/file.json"]) {
      const { status, headers, body } = await request(target, { "accept-encoding": accept });
      assert.equal(status, 200);
      assert.equal(headers.vary, "Accept-Encoding");
      assert.equal(headers["content-encoding"], encoding);
      assert.equal(headers["content-length"], encoding ? undefined : String(data.length));
      const decoded = encoding === "br" ? brotliDecompressSync(body) : encoding ? gunzipSync(body) : body;
      assert.deepEqual(decoded, data);
    }
  }
  const accept = { "accept-encoding": "gzip" };
  assert.equal((await request("/small.txt", accept)).headers["content-encoding"], undefined);
  assert.equal((await request("/space%20name.txt", accept)).headers["content-encoding"], "gzip");
});

test("never compresses media, binary files or partial text responses", async () => {
  const accept = { "accept-encoding": "gzip, br" };
  for (const ext of ["mp4", "bin", "jpg", "png", "webp", "woff2"]) {
    const { headers, body } = await request("/file." + ext, accept);
    assert.equal(headers["content-encoding"], undefined);
    assert.deepEqual(body, data);
  }
  const result = await request("/file.json", { ...accept, range: "bytes=3-2000" });
  assert.equal(result.status, 206);
  assert.equal(result.headers["content-encoding"], undefined);
  assert.deepEqual(result.body, data.subarray(3, 2001));
});

test("malformed paths and null bytes are rejected without stopping the server", async () => {
  for (const target of ["/%E0%A4%A", "/file%00.mp4"]) assert.equal((await request(target)).status, 400);
  assert.equal((await request("/")).status, 200);
});

test("rejects traversal and escaping file, directory and index symlinks", async () => {
  const outside = path.join(temp, "dist-other");
  fs.mkdirSync(outside);
  fs.writeFileSync(path.join(temp, "secret"), "outside");
  fs.writeFileSync(path.join(outside, "index.html"), "outside");
  fs.mkdirSync(path.join(dist, "index-link"));
  fs.symlinkSync(outside, path.join(dist, "dir-link"), "dir");
  fs.symlinkSync("../secret", path.join(dist, "file-link"));
  fs.symlinkSync("../../secret", path.join(dist, "index-link/index.html"));
  for (const target of ["/../secret", "/%2e%2e/secret", "/..%2Fsecret", "/file-link", "/dir-link/", "/index-link/"]) {
    assert.equal((await request(target)).status, 403, target);
  }
});

test("a client disconnect closes the file before EOF", { timeout: 5000 }, async t => {
  const closed = new Promise(resolve => {
    observeReads(t, source => source.once("close", () => resolve(source)));
  });
  const req = http.get({ host: "127.0.0.1", port, path: "/large.bin", agent: false });
  const [res] = await once(req, "response");
  res.once("data", () => res.destroy());
  const source = await closed;
  assert.ok(source.destroyed);
  assert.ok(source.bytesRead > 0 && source.bytesRead < 32 * 1024 * 1024);
  assert.equal((await request("/")).status, 200);
});

test("a mid-stream read error terminates the response and leaves the server healthy", async t => {
  let first = true;
  observeReads(t, source => {
    if (first) source.once("data", () => source.destroy(new Error("simulated read failure")));
    first = false;
  });
  await assert.rejects(request("/large.bin"), { code: "ECONNRESET" });
  assert.equal((await request("/")).status, 200);
});

test("mid-request file size changes bound grown files and close shrunk files cleanly", async t => {
  const grow = path.join(dist, "grow.txt");
  fs.writeFileSync(grow, "0123456789");
  const origStat = fs.promises.stat;
  let injected = false;
  t.after(() => { fs.promises.stat = origStat; });
  fs.promises.stat = async (p, ...args) => {
    const st = await origStat(p, ...args);
    if (!injected && String(p).endsWith("/grow.txt")) { injected = true; fs.writeFileSync(grow, "0123456789ABCDEFGHIJ"); }
    return st;
  };
  const grown = await request("/grow.txt");
  assert.equal(grown.status, 200);
  assert.equal(grown.body.toString(), "0123456789");

  const shrink = path.join(dist, "shrink.txt");
  fs.writeFileSync(shrink, "0123456789ABCDEFGHIJ");
  injected = false;
  fs.promises.stat = async (p, ...args) => {
    const st = await origStat(p, ...args);
    if (!injected && String(p).endsWith("/shrink.txt")) { injected = true; fs.writeFileSync(shrink, "012"); }
    return st;
  };
  await assert.rejects(request("/shrink.txt"), { code: "ECONNRESET" });
  assert.equal((await request("/")).status, 200);
});

test("unreadable or raced-deleted files return 403/404, trailing slash on files and overlong names return 404, absolute targets work", async t => {
  const locked = path.join(dist, "locked.txt");
  fs.writeFileSync(locked, "secret");
  fs.chmodSync(locked, 0o000);
  t.after(() => fs.chmodSync(locked, 0o644));
  if (process.getuid?.() !== 0) {
    const denied = await request("/locked.txt");
    assert.equal(denied.status, 403);
    assert.equal(denied.headers["content-type"], undefined);
  }
  const trailing = await request("/file.mp4/");
  assert.equal(trailing.status, 404);
  assert.equal(trailing.body.toString(), "not found");
  const longName = await request("/" + "a".repeat(300));
  assert.equal(longName.status, 404);
  const abs = await request(`http://127.0.0.1:${port}/small.txt`);
  assert.equal(abs.status, 200);
  assert.equal(abs.headers["cache-control"], "no-cache");
  // Linear Accept-Encoding parser handles huge hostile headers in milliseconds.
  const t0 = performance.now();
  const res = await request("/file.json", { "accept-encoding": "br" + " ".repeat(15000) + ";q=1" });
  assert.equal(res.status, 200);
  assert.ok(performance.now() - t0 < 50);
});
