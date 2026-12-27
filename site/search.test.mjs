import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { gzipSync } from "node:zlib";

const here = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "gurus-search-test-"));
const site = path.join(tmp, "site"), dist = path.join(site, "dist");
const read = (name) => fs.readFileSync(path.join(dist, name));
const json = (name) => JSON.parse(read(name));
const build = (args = [], clean = "0") => execFileSync(process.execPath, ["site/build.mjs", ...args], {
  cwd: tmp, encoding: "utf8", env: { ...process.env, TMPDIR: tmp, TEMP: tmp, TMP: tmp, GURUS_CLEAN: clean },
});
const source = fs.readFileSync(path.join(here, "src/site.js"), "utf8");
const section = source.slice(source.indexOf("  var STOP"), source.indexOf("  form.addEventListener"));
let gv, html, ex, keys;
before(() => {
  for (const dir of ["vault", "skills", "README.md", "examples"]) fs.symlinkSync(path.resolve(here, "..", dir), path.join(tmp, dir));
  fs.mkdirSync(site);
  for (const file of ["src", "public", "build.mjs"]) fs.cpSync(path.join(here, file), path.join(site, file), { recursive: true });
  build(["--clean"]);
  html = read("index.html").toString();
  gv = Function("return " + html.match(/window.GV = (.*);<\/script>/)[1])();
  ex = read("search/ex.bin");
  keys = gv.meta.words.split(" ");
});
after(() => fs.rmSync(tmp, { recursive: true, force: true }));

function digest() {
  const hash = createHash("sha256");
  function visit(dir) {
    for (const name of fs.readdirSync(dir).sort()) {
      const file = path.join(dir, name);
      if (fs.statSync(file).isDirectory()) visit(file);
      else hash.update(file).update(fs.readFileSync(file));
    }
  }
  visit(dist);
  return hash.digest("hex");
}

test("clean, incremental and forced builds agree and remove stale assets", () => {
  const expected = digest();
  const unchanged = ["search/meta.json", "search/c/0.json", "film/gurus-vault.mp4"].map((f) => path.join(dist, f));
  const stamps = () => unchanged.map((f) => fs.statSync(f).ctimeMs);
  const before = stamps();
  assert.match(build(), /reused search index/);
  assert.deepEqual(stamps(), before);
  assert.equal(digest(), expected);
  for (const file of ["search/c/obsolete.json", "search/w/old.bin", "film/old.mp4"]) fs.writeFileSync(path.join(dist, file), "obsolete");
  fs.writeFileSync(path.join(dist, "search/meta.json"), "{}");
  assert.doesNotMatch(build(), /reused/);
  assert.equal(digest(), expected);
  assert.doesNotMatch(build([], "1"), /reused/);
  assert.equal(digest(), expected);
  assert.deepEqual(gv.meta, json("search/meta.json"));
  assert.equal(gv.chunk, 12);
  assert.equal(ex.length, gv.meta.n);
  assert.doesNotMatch(html, /\{\{\w+\}\}/);
  for (const [, body] of html.matchAll(/<script[^>]*type="application\/(?:ld\+)?json"[^>]*>(.*?)<\/script>/gs)) JSON.parse(body);
  assert.deepEqual(Object.keys(gv.chips), [...html.matchAll(/data-q="([^"]+)"/g)].map((m) => m[1]));
  let count = 0;
  for (let i = 0; i < Math.ceil(ex.length / gv.chunk); i++) {
    const { d, v } = json("search/c/" + i + ".json");
    assert.equal(d.length, Math.min(gv.chunk, ex.length - count));
    for (const [id] of d) {
      assert.equal(v[id][0], ex[count++]);
      assert.ok(gv.meta.experts[v[id][0]]);
    }
  }
});

// Independent unsigned LEB128 reader and canonical re-encoder.
function decode(bytes) {
  let pos = 0;
  const encoded = [], words = new Map();
  function number() {
    let value = 0, multiple = 1, b;
    do {
      b = bytes[pos++];
      assert.ok(b !== undefined && multiple <= 2 ** 28);
      value += (b % 128) * multiple;
      multiple *= 128;
    } while (b >= 128);
    let n = value;
    while (n >= 128) { encoded.push(128 + n % 128); n = Math.floor(n / 128); }
    encoded.push(n);
    return value;
  }
  for (let left = number(); left; left--) {
    const size = number(), word = bytes.toString("ascii", pos, pos + size);
    encoded.push(...Buffer.from(word));
    pos += size;
    const ids = [];
    let id = 0;
    for (let n = number(); n; n--) {
      const delta = number();
      assert.ok(delta || !ids.length);
      id += delta;
      assert.ok(id < gv.meta.n);
      ids.push(id);
    }
    words.set(word, ids);
  }
  assert.deepEqual(Buffer.from(encoded), bytes);
  return words;
}

function element(tag) {
  return {
    tag, children: [], getAttribute(name) { return this[name]; },
    set textContent(value) { this.children = []; this.value = value; },
    get textContent() { return (this.value || "") + this.children.map((child) => child.textContent).join(""); },
    appendChild(node) { if (node.tag === "fragment") this.children.push(...node.children); else this.children.push(node); },
  };
}
function client(fetcher, { presets = false, code = section } = {}) {
  const results = element("ol"), messages = [];
  const status = { set textContent(value) { messages.push(value); } };
  const document = { createElement: element, createDocumentFragment: () => element("fragment"), createTextNode: (textContent) => ({ textContent }) };
  const run = Function("GV", "$", "document", "fetch", '"use strict";\n' + code + "\nreturn { engine, search, shards, chunks };");
  return { results, messages, ...run(presets ? gv : { ...gv, chips: {} }, (s) => ({ "#results": results, "#status": status })[s], document, fetcher) };
}
const shard = (key) => read("search/w/" + key + ".bin");
test("all binary shards round trip, split prefixes and exact two-letter terms route correctly", () => {
  const { engine } = client();
  const split = new Set(gv.meta.split.split(" "));
  assert.deepEqual(keys, [...new Set(keys)].sort());
  assert.deepEqual([...split], [...split].sort());
  assert.deepEqual(fs.readdirSync(path.join(dist, "search/w")).sort(), keys.map((k) => k + ".bin").sort());
  for (const key of keys) {
    const data = shard(key), words = decode(data);
    let postings = 0;
    for (const [word, ids] of words) {
      assert.match(word, /^[a-z0-9]{2,24}$/);
      assert.equal(engine.key(word), key);
      assert.equal(key, word.slice(0, split.has(word.slice(0, 2)) ? 3 : 2));
      postings += ids.length;
    }
    if (!split.has(key.slice(0, 2))) assert.ok(data.length <= 4096 && postings <= 1200);
    else if (key.length === 2) assert.deepEqual([...words.keys()], [key]);
  }
  assert.equal(engine.key("co"), "co");
  assert.equal(engine.key("content"), "con");
  assert.equal(engine.key("zoom"), "zo");
});

// Reference implementation deliberately uses ordinary objects and a full sort.
function reference(terms, files) {
  const score = {}, rare = {};
  terms.forEach((t, i) => {
    const seen = new Set();
    for (const [word, ids] of files[i] ? decode(files[i]) : []) {
      if (t.length === 2 ? word !== t : !word.startsWith(t)) continue;
      for (const id of ids) {
        if (seen.has(id)) continue;
        seen.add(id);
        score[id] = (score[id] || 0) + 100 + Number(word === t);
      }
    }
    const weight = Math.log(1 + gv.meta.n / (1 + seen.size));
    for (const id of seen) rare[id] = (rare[id] || 0) + weight;
  });
  const need = Math.floor(Math.max(0, ...Object.values(score)) / 100);
  const ids = Object.keys(score).map(Number).filter((id) => Math.floor(score[id] / 100) === need);
  ids.sort((a, b) => rare[b] - rare[a] || score[b] - score[a] || a - b);
  return { need, total: ids.length, ids: ids.slice(0, 60) };
}
test("typed scoring, generation wrap, phrase boost, expert limits and presets", () => {
  const { engine } = client(undefined, { code: section.replace("qGen = 0, tGen = 0", "qGen = 4294967294, tGen = 4294967294") });
  for (const query of [...Object.keys(gv.chips), "price", "content", "email", "pricing product profit", "cold email subject line reply rate", "refactoring", "co", "zo", "zoom", "100", "qqqqqq", "raise prices"]) {
    const terms = engine.terms(query), files = terms.map((t) => engine.words.has(engine.key(t)) ? shard(engine.key(t)) : null);
    const ranked = engine.rank(terms, files);
    assert.deepEqual(ranked, reference(terms, files), query);
    const selected = engine.chunks(ranked.ids, ex);
    assert.ok(selected.length <= 8);
    const data = engine.select(query, ranked, new Map(selected.map((c) => [c, json("search/c/" + c + ".json")])));
    if (gv.chips[query]) assert.deepEqual(data, gv.chips[query]);
    const experts = data.items.map(([, v]) => v[0]);
    for (const e of experts) assert.ok(experts.filter((i) => i === e).length <= 3);
    if (["first sales hire", "email"].includes(query)) assert.equal(experts.length, 8);
    if (query === "pricing product profit") {
      const counts = new Map();
      for (const id of ranked.ids) counts.set(ex[id], Math.min(3, (counts.get(ex[id]) || 0) + 1));
      const possible = [...counts.values()].reduce((sum, n) => sum + n, 0);
      assert.equal(experts.length, Math.min(8, possible));
    }
  }
});

async function network(t, { latency = 0, fault = () => null, files = {} } = {}) {
  const requests = [], aborted = [];
  let bytes = 0;
  const server = http.createServer(async (req, res) => {
    requests.push(req.url);
    res.on("close", () => { if (!res.writableEnded) aborted.push(req.url); });
    const mode = fault(req.url);
    if (mode === "hang") return;
    if (mode === "reset") return req.socket.destroy();
    if (mode === "500") return res.writeHead(500).end();
    const body = gzipSync(files[req.url] || read(req.url));
    if (latency) await delay(latency + body.length / 50); // 400 kbit/s per connection
    if (res.destroyed) return;
    bytes += body.length;
    res.writeHead(200, { "content-encoding": "gzip" }).end(body);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => { server.close(); server.closeAllConnections(); });
  const base = "http://127.0.0.1:" + server.address().port;
  return { requests, aborted, get bytes() { return bytes; }, fetch: (url, opts) => fetch(base + url, opts) };
}

// Reconstruct the old three-hop request path from the same notes, without
// requiring a Git remote or keeping a second index fixture in the repository.
async function legacyThumbnail(t) {
  const files = {}, words = {};
  for (const key of keys.filter((k) => k.startsWith("th"))) {
    for (const [word, ids] of decode(shard(key))) words[word] = ids.map((id, i) => id - (ids[i - 1] || 0));
  }
  const prefixes = [...new Set(keys.map((k) => k.slice(0, 2)))];
  files["/meta.json"] = JSON.stringify({ n: gv.meta.n, experts: gv.meta.experts, words: prefixes.join(" ") });
  files["/th.json"] = JSON.stringify(words);
  const ids = reference(["thumbnail"], [shard("thu")]).ids;
  const chunks = [...new Set(ids.map((id) => Math.floor(id / 40)))].slice(0, 8);
  for (const c of chunks) {
    const v = {}, d = [];
    for (let i = c * 40; i < Math.min((c + 1) * 40, gv.meta.n); i++) {
      const part = json("search/c/" + Math.floor(i / gv.chunk) + ".json");
      const row = part.d[i % gv.chunk];
      d.push(row);
      v[row[0]] = part.v[row[0]];
    }
    files["/" + c + ".json"] = JSON.stringify({ v, d });
  }
  const net = await network(t, { latency: 450, files });
  const get = (url) => net.fetch(url).then((r) => r.json());
  const start = performance.now();
  await get("/meta.json");
  await get("/th.json");
  await Promise.all(chunks.map((c) => get("/" + c + ".json")));
  return { ms: performance.now() - start, bytes: net.bytes };
}

test("Slow 3G live results equal instant, zero-request preset clicks", async (t) => {
  const legacy = await legacyThumbnail(t);
  const net = await network(t, { latency: 450 });
  const inline = client(net.fetch, { presets: true }), live = client(net.fetch);
  const start = performance.now();
  for (const q of Object.keys(gv.chips)) {
    assert.equal(inline.search(q), undefined);
    assert.equal(inline.results.children.length, 8);
  }
  const elapsed = performance.now() - start;
  assert.equal(net.requests.length, 0);
  assert.equal(net.bytes, 0);
  const before = performance.now();
  await live.search("thumbnail");
  assert.ok(performance.now() - before >= 900);
  assert.ok(net.bytes > 0 && net.bytes < legacy.bytes);
  assert.ok(legacy.ms >= 1350);
  assert.ok(!net.requests.includes("/search/meta.json"));
  assert.equal(live.results.textContent, inline.results.textContent);
  assert.deepEqual(live.messages.slice(-1), inline.messages.slice(-1));
  t.diagnostic(`Legacy thumbnail ${Math.round(legacy.ms)} ms, ${legacy.bytes} gzip bytes. 5 inline clicks ${elapsed.toFixed(2)} ms, 0 bytes. Live thumbnail ${Math.round(performance.now() - before)} ms, ${net.bytes} gzip bytes`);
});

for (const mode of ["500", "reset", "hang"]) {
  test("one chunk " + mode + " still shows eight and retries only the failed chunk", async (t) => {
    let broken;
    const net = await network(t, { fault(url) {
      if (!broken && url.includes("/c/")) { broken = url; return mode; }
    } });
    const c = client(net.fetch);
    const start = performance.now();
    await c.search("price");
    assert.equal(c.results.children.length, 8);
    assert.equal(net.requests.filter((url) => url.includes("/c/")).length, 8);
    assert.ok(!c.chunks.has(broken));
    if (mode === "hang") assert.ok(performance.now() - start >= 5900);
    const count = net.requests.length;
    await c.search("price");
    assert.deepEqual(net.requests.slice(count), [broken]);
    assert.ok(c.chunks.has(broken));
    assert.equal(c.results.children.length, 8);
    assert.ok(!c.messages.some((s) => s.includes("didn't load")));
  });
}

test("loss of a unique result triggers backfill and total failures can be retried", async (t) => {
  let fail = "/w/";
  const net = await network(t, { fault(url) {
    if (fail === "once" && url.includes("/c/")) { fail = ""; return "500"; }
    if (fail && url.includes(fail)) return "500";
  } });
  const c = client(net.fetch, { code: section.replace("if (Promise.allSettled)", "if (false)") });
  for (fail of ["/w/", "/c/"]) {
    await c.search("co");
    assert.match(c.messages.at(-1), /didn't load/);
    assert.equal(c.results.children.length, 0);
  }
  fail = "once";
  await c.search("co");
  assert.equal(c.results.children.length, 8);
  assert.ok(net.requests.filter((s) => s.includes("/c/")).length > 16);
});

test("superseded requests abort, even when the next run needs the same URL", async (t) => {
  const net = await network(t, { latency: 75 });
  const c = client(net.fetch), runs = [];
  for (const q of ["price", "content", "price", "cold email", "price"]) {
    runs.push(c.search(q));
    await delay(25);
  }
  await Promise.all(runs);
  assert.ok(net.aborted.length >= 4);
  assert.equal(c.results.children.length, 8);
  assert.equal(c.messages.filter((s) => s !== "Searching…").length, 1);
  assert.match(c.messages.at(-1), /Showing 8/);
  const last = c.results.textContent;
  await c.search("price");
  assert.equal(c.results.textContent, last);
  const inline = client(net.fetch, { presets: true });
  const pending = inline.search("content");
  await delay(25);
  const n = net.requests.length;
  for (const q of Object.keys(gv.chips)) inline.search(q);
  await pending;
  assert.equal(net.requests.length, n);
  assert.equal(inline.results.children.length, 8);
  assert.ok(!inline.messages.some((s) => s.includes("didn't load")));
});

test("LRUs stay bounded, refresh on read and deduplicate same-shard terms", async () => {
  const urls = [];
  const c = client(async (url) => {
    urls.push(url);
    const data = read(url);
    return { ok: true, json: () => JSON.parse(data), arrayBuffer: async () => data };
  });
  await c.search("price pricing private");
  assert.equal(urls.filter((u) => u.endsWith("pri.bin")).length, 1);
  for (const key of keys) {
    const word = decode(shard(key)).keys().next().value;
    await c.search(word);
    if (c.shards.size === 64 && c.chunks.size === 128) break;
  }
  assert.equal(c.shards.size, 64);
  assert.equal(c.chunks.size, 128);
  const oldest = c.shards.keys().next().value;
  const key = oldest.split("/").pop().slice(0, -4);
  await c.search(decode(shard(key)).keys().next().value);
  assert.equal([...c.shards.keys()].at(-1), oldest);
  await c.search("refactoring");
  assert.ok(c.shards.has(oldest));
  assert.equal(c.shards.size, 64);
  assert.equal(c.chunks.size, 128);
  assert.equal(urls.filter((u) => u.endsWith("ex.bin")).length, 1);
});

test("a truncated binary success cannot poison the next run", async () => {
  let truncate = true;
  const c = client(async (url) => {
    const data = read(url);
    return {
      ok: true, json: () => JSON.parse(data),
      arrayBuffer: async () => truncate && url.includes("/w/") ? data.subarray(0, 4) : data,
    };
  });
  await c.search("price");
  assert.match(c.messages.at(-1), /didn't load/);
  truncate = false;
  await c.search("price");
  assert.equal(c.results.children.length, 8);
});

test("an in-place vault edit invalidates the cache even with identical file size", () => {
  const root = path.join(tmp, "fixture");
  fs.mkdirSync(root);
  for (const name of ["examples", "skills", "README.md"]) fs.symlinkSync(path.join(tmp, name), path.join(root, name));
  for (const dir of ["site/public", "vault/cases", "vault/topics", "vault/videos/alex-hormozi"]) {
    fs.mkdirSync(path.join(root, dir), { recursive: true });
  }
  for (const file of ["site/build.mjs", "site/src", "vault/experts.json", "vault/topics.json"]) {
    fs.cpSync(path.join(tmp, file), path.join(root, file), { recursive: true });
  }
  const file = path.join(root, "vault/videos/alex-hormozi/example.md");
  const tinyBuild = () => execFileSync(process.execPath, ["site/build.mjs"], {
    cwd: root, encoding: "utf8", env: { ...process.env, TMPDIR: tmp, TEMP: tmp, TMP: tmp, GURUS_CLEAN: "0" },
  });
  fs.writeFileSync(file, '---\ntitle: "Example"\ndate: 20260101\n---\n- [0:00](https://example.org) First #tag');
  tinyBuild();
  assert.match(tinyBuild(), /reused/);
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace("First", "After"));
  assert.doesNotMatch(tinyBuild(), /reused/);
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, "site/dist/search/c/0.json"))).d[0][2], "After");
});
