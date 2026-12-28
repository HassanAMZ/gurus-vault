// The film, its posters and their cache rules. Reads the files in plain Node, so
// CI needs no ffmpeg. Builds in a temporary copy of the site, never in site/dist.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const film = path.join(here, "public", "film");
const size = (name) => fs.statSync(path.join(film, name)).size;

// Use an isolated build directory so tests never replace the local site.
const repo = path.resolve(here, "..");
const dist = fs.mkdtempSync(path.join(os.tmpdir(), "gurus-media-"));
test.after(() => fs.rmSync(dist, { recursive: true, force: true }));
const built = spawnSync(process.execPath, [path.join(here, "build.mjs")], {
  cwd: repo, encoding: "utf8", env: { ...process.env, GURUS_SITE_DIST: dist, GURUS_BUILD_WORKERS: "1" },
});
const page = built.status === 0 ? fs.readFileSync(path.join(dist, "index.html"), "utf8") : "";
const video = /<video[\s\S]*?<\/video>/.exec(page)?.[0] || "";
const sources = [...video.matchAll(/<source ([^>]*)>/g)].map(([, tag]) => ({
  src: /src="([^"]+)"/.exec(tag)?.[1], media: /media="([^"]+)"/.exec(tag)?.[1], type: /type=(["'])(.*?)\1/.exec(tag)?.[2],
}));

// ------------------------------------------------------------ file readers

// Bytes before the child boxes, for the boxes we look inside.
const INSIDE = { moov: 0, trak: 0, mdia: 0, minf: 0, stbl: 0, stsd: 8, av01: 78, mp4a: 28 };
function boxes(buf, start = 0, end = buf.length) {
  const out = [];
  for (let at = start; at + 8 <= end;) {
    let length = buf.readUInt32BE(at), head = 8;
    const type = buf.toString("latin1", at + 4, at + 8);
    if (length === 1) { length = Number(buf.readBigUInt64BE(at + 8)); head = 16; }
    if (length === 0) length = end - at;
    assert.ok(length >= head && at + length <= end, `broken ${type} box at ${at}`);
    const body = at + head;
    out.push({ type, at, data: buf.subarray(body, at + length), children: type in INSIDE ? boxes(buf, body + INSIDE[type], at + length) : [] });
    at += length;
  }
  return out;
}
const find = (list, type) => list.flatMap((b) => [...(b.type === type ? [b] : []), ...find(b.children, type)]);

const two = (n) => String(n).padStart(2, "0");
// av01.P.LLT.DD, from the file's own av1C box.
function av1Codec(av1C) {
  assert.equal(av1C[0], 0x81, "av1C marker and version");
  const profile = av1C[1] >> 5, level = av1C[1] & 31, tier = av1C[2] >> 7 ? "H" : "M";
  const depth = av1C[2] & 0x40 ? (profile === 2 && av1C[2] & 0x20 ? 12 : 10) : 8;
  return `av01.${profile}.${two(level)}${tier}.${two(depth)}`;
}
// mp4a.40.N, from the decoder settings inside the esds box.
function aacCodec(esds) {
  let at = 4;
  const open = (tag) => {
    assert.equal(esds[at++], tag, "esds descriptor");
    while (esds[at++] & 0x80);
  };
  open(3);
  const flags = esds[at + 2];
  at += 3 + (flags & 0x80 ? 2 : 0) + (flags & 0x40 ? 1 + esds[at + 3 + (flags & 0x80 ? 2 : 0)] : 0) + (flags & 0x20 ? 2 : 0);
  open(4);
  const object = esds[at];
  at += 13;
  open(5);
  return `mp4a.${object.toString(16)}.${esds[at] >> 3}`;
}
function jpegSize(buf) {
  assert.equal(buf.readUInt16BE(0), 0xffd8, "JPEG magic bytes");
  for (let at = 2; at < buf.length; at += 2 + buf.readUInt16BE(at + 2)) {
    const marker = buf[at + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [buf.readUInt16BE(at + 7), buf.readUInt16BE(at + 5)];
  }
  assert.fail("no size in JPEG");
}
function webpSize(buf) {
  assert.equal(buf.toString("latin1", 0, 4) + buf.toString("latin1", 8, 12), "RIFFWEBP", "WebP magic bytes");
  assert.equal(buf.readUInt32LE(4) + 8, buf.length, "WebP is whole");
  assert.equal(buf.toString("latin1", 12, 16), "VP8 ", "plain lossy WebP");
  return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
}

// ------------------------------------------------------------ tests

test("the site builds", () => {
  assert.equal(built.status, 0, built.stderr);
  assert.ok(page.length > 0);
});

// /film is cached for good, so these files never change: a new cut gets a new
// name and a new line here. This also catches a damaged picture or sound, which
// the checks on the file headers below cannot see.
test("the new film files are byte for byte the ones that were checked", () => {
  const sums = {
    "gurus-vault.v2.av1.mp4": "09ea0cab93ff3abe7974ab1264a0817b7b0ae19cbaa76cff906504a41c0370e6",
    "gurus-vault-phone.v2.av1.mp4": "5039f8ff15007ae22573425d5eefc0b603485821e1d07f911089772b89be3006",
    "gurus-vault-poster.v2.webp": "b813c9fda45cc6435bde6d0989b4b1eac7c0602a02f8de6946e9cbc4728820f9",
    "gurus-vault-poster-phone.v2.webp": "a78bf99a581d0084b85b8515e5cdbd10337596bbbad6dc9f3f37eadf8c5868e4",
  };
  for (const [name, sum] of Object.entries(sums)) assert.equal(createHash("sha256").update(fs.readFileSync(path.join(film, name))).digest("hex"), sum, name);
});

test("the page offers AV1 first and H.264 after it, phone cuts before desktop", () => {
  const phone = "(max-width: 640px)";
  assert.deepEqual(sources.map((s) => [s.src, s.media]), [
    ["/film/gurus-vault-phone.v2.av1.mp4", phone], ["/film/gurus-vault-phone.mp4", phone],
    ["/film/gurus-vault.v2.av1.mp4", undefined], ["/film/gurus-vault.mp4", undefined],
  ]);
  assert.equal(sources[1].type, "video/mp4");
  assert.equal(sources[3].type, "video/mp4");
  assert.match(video, /preload="none"/);
  assert.match(video, /data-poster="\/film\/gurus-vault-poster\.v2\.webp"/);
  assert.match(video, /data-poster-phone="\/film\/gurus-vault-poster-phone\.v2\.webp"/);
});

test("every film file the page names is in the build, and so are the old posters", () => {
  const named = [...new Set(page.match(/\/film\/[\w.-]+/g))];
  assert.equal(named.length, 7, named.join(" "));
  // Pages cached before this change still ask for the JPEG posters.
  for (const file of [...named, "/film/gurus-vault-poster.jpg", "/film/gurus-vault-poster-phone.jpg"]) assert.ok(fs.existsSync(path.join(dist, file)), file);
});

for (const [name, width, height] of [["gurus-vault", 1600, 900], ["gurus-vault-phone", 720, 1280]]) {
  test(`${name}.v2.av1.mp4 is what the page says it is`, () => {
    const file = `${name}.v2.av1.mp4`, top = boxes(fs.readFileSync(path.join(film, file)));
    const order = top.map((b) => b.type);
    assert.equal(order[0], "ftyp");
    assert.ok(order.includes("moov") && order.indexOf("moov") < order.indexOf("mdat"), `moov must come before mdat: ${order}`);
    const [av01] = find(top, "av01"), [av1C] = boxes(av01.data, 78).filter((b) => b.type === "av1C"), [esds] = find(top, "esds");
    assert.deepEqual([av01.data.readUInt16BE(24), av01.data.readUInt16BE(26)], [width, height]);
    const type = `video/mp4; codecs="${av1Codec(av1C.data)}, ${aacCodec(esds.data)}"`;
    assert.equal(sources.find((s) => s.src === `/film/${file}`)?.type, type);

    // All 48 seconds at 24 frames a second, on the video track.
    const video = find(top, "trak").find((trak) => find([trak], "av01").length);
    const [mdhd] = find([video], "mdhd"), [stts] = find([video], "stts"), [stsz] = find([video], "stsz");
    const long = mdhd.data[0] === 1, scale = mdhd.data.readUInt32BE(long ? 20 : 12);
    const duration = long ? Number(mdhd.data.readBigUInt64BE(24)) : mdhd.data.readUInt32BE(16);
    const times = [];
    for (let i = 0; i < stts.data.readUInt32BE(4); i++) times.push([stts.data.readUInt32BE(8 + i * 8), stts.data.readUInt32BE(12 + i * 8)]);
    assert.equal(stsz.data.readUInt32BE(8), 1152, "frames");
    assert.equal(times.reduce((n, [count]) => n + count, 0), 1152, "timed frames");
    assert.ok(times.every(([, step]) => scale / step === 24), `frame rate: ${times} of ${scale}`);
    assert.equal(duration / scale, 48, "seconds");

    // A key frame at least every 5 seconds, up to the very end, so skipping is quick.
    const [stss] = find([video], "stss"), keys = [];
    for (let i = 0; i < stss.data.readUInt32BE(4); i++) keys.push(stss.data.readUInt32BE(8 + i * 4));
    assert.equal(keys[0], 1);
    const gaps = [...keys, 1153].slice(1).map((next, i) => (next - keys[i]) / 24);
    assert.ok(Math.max(...gaps) <= 5.1, `seconds between key frames: ${gaps}`);

    // ffmpeg's sdtp box calls some AV1 samples skippable that hold frames others
    // need. Safari's engine believes it and shows black after a skip, until the
    // next key frame. Rename the box to "free" after encoding.
    assert.equal(find(top, "sdtp").length, 0, "sdtp box");

    assert.ok(size(file) < size(`${name}.mp4`) * 0.35, `${size(file)} of ${size(`${name}.mp4`)} bytes`);
    // Slow 3G carries 400 kbit/s; the whole 48 seconds must need clearly less.
    assert.ok(size(file) * 8 / 48 < 350_000, `${Math.round(size(file) * 8 / 48)} bit/s`);
  });
}

test("the WebP posters match the JPEGs in size and are much lighter", () => {
  for (const name of ["gurus-vault-poster", "gurus-vault-poster-phone"]) {
    const read = (ext) => fs.readFileSync(path.join(film, name + ext));
    assert.deepEqual(webpSize(read(".v2.webp")), jpegSize(read(".jpg")), name);
    assert.ok(size(`${name}.v2.webp`) < size(`${name}.jpg`) * 0.55, name);
  }
  assert.deepEqual(jpegSize(fs.readFileSync(path.join(here, "public", "og.jpg"))), [1200, 630]);
});

test("the share image and icon are cached for a day, the film for good, and every page keeps its safety headers", () => {
  const { headers } = JSON.parse(fs.readFileSync(path.join(here, "vercel.json"), "utf8"));
  const cache = (url) => headers.filter((h) => new RegExp(`^${h.source}$`).test(url)).flatMap((h) => h.headers).filter((h) => h.key === "Cache-Control").map((h) => h.value);
  const day = "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800";
  for (const url of ["/og.jpg", "/favicon.svg"]) assert.deepEqual(cache(url), [day], url);
  for (const { src } of sources) assert.deepEqual(cache(src), ["public, max-age=31536000, immutable"], src);
  assert.deepEqual(cache("/search/0123456789ab/docs.bin"), ["public, max-age=31536000, immutable, no-transform"]);
  // Only those two files: nothing below them, beside them or like them.
  for (const url of ["/og.jpg/foo", "/favicon.svg/bar", "/art/og.jpg.txt", "/ogxjpg", "/og.jpgx", "/x/og.jpg", "/"]) {
    assert.ok(!cache(url).includes(day), url);
  }
  assert.deepEqual(headers.find((h) => h.source === "/(.*)")?.headers, [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  ]);
});
