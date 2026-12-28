import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync, inflateRawSync, constants } from "node:zlib";
import { setTimeout as delay } from "node:timers/promises";
import { blocks, chunksFor, decodeAux, decodeWords, engine, inflateRaw, matching, scorer, termsFor } from "./src/site.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = fs.mkdtempSync(path.join(os.tmpdir(), "gurus-search-"));
after(() => fs.rmSync(dist, { recursive: true, force: true }));
const chips = ["raise prices", "subject line", "landing page headline", "first sales hire", "thumbnail"];
const queries = ["price", "content", "cold email subject line reply rate", "refactoring", "co"];
const suite = [...chips, ...queries, "123", "AI", "art", "pro", "test tests testing", "missingzzz", "brand",
  "marketing for founders", "how to hire", "a landing page", "reply rate", "UI design", "price increase",
  "sales sales email", "client call", "hire zzzzz", "web design", "10x", "framework", "2024", "convert"];
const digest = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const files = {}, docs = [], words = [], valid = new Map();
let gv, aux, html;

function build(workers = "1") {
  execFileSync(process.execPath, [path.join(here, "build.mjs")], {
    env: { ...process.env, GURUS_SITE_DIST: dist, GURUS_BUILD_WORKERS: workers },
  });
  html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  const search = JSON.parse(html.match(/search: (.*) };/)[1]);
  const chunk = +html.match(/window.GV = .*?chunk: (\d+)/)[1];
  assert.match(search.h, /^[a-f0-9]{12}$/);
  assert.deepEqual(fs.readdirSync(path.join(dist, "search")), [search.h]);
  const dir = path.join(dist, "search", search.h);
  assert.deepEqual(fs.readdirSync(dir).sort(), ["aux.bin", "docs.bin", "postings.bin"]);
  for (const name of ["aux", "postings", "docs"]) {
    const bytes = fs.readFileSync(path.join(dir, name + ".bin"));
    if (files[name]) assert.ok(files[name].equals(bytes), name);
    files[name] = bytes;
  }
  return { search, chunk };
}

function unpack(file, start, end, index = 0) {
  valid.set(file + ":" + start + "-" + (end - 1), index);
  const span = files[file].subarray(start, end);
  const raw = inflateRawSync(span);
  assert.ok(raw.equals(inflateRaw(span)), file + " at " + start);
  return raw;
}

before(() => {
  gv = build("2");
  const { n, pb } = gv.search;
  aux = decodeAux(unpack("aux", 0, gv.search.aux), n, gv.chunk);
  let offset = 0;
  for (const [i, [first, length]] of pb.entries()) {
    const list = decodeWords(unpack("postings", offset, offset + length, i), n);
    assert.equal(list[0][0], first);
    words.push(...list);
    offset += length;
  }
  assert.equal(offset, files.postings.length);
  for (let i = 1; i < aux.offsets.length; i++) {
    const part = JSON.parse(unpack("docs", aux.offsets[i - 1], aux.offsets[i], i - 1));
    for (const d of part.d) {
      assert.equal(aux.ex[docs.length], part.v[d[0]][0]);
      docs.push([d, part.v[d[0]]]);
    }
  }
  assert.equal(aux.offsets.at(-1), files.docs.length);
  assert.equal(docs.length, n);
});

test("all unpadded blocks, document rows and postings match f28fcf8", () => {
  assert.equal(gv.chunk, 12);
  // SHA-256 of JSON.stringify on the original c/*.json [row, video] pairs
  // and w/*.json [stem, absolute IDs] pairs in lexical order. Keep the
  // behavioral checks below running as the vault grows beyond this snapshot.
  if (docs.length === 46121) {
    assert.equal(digest(docs), "d224b8ead5fd89867610fa9d0bb60b0796ea892a60d506df3216aba646c0058c");
    assert.equal(digest(words.map(([w, ids]) => [w, [...ids]])), "864203f5ce85c9fbd958a00300e8d3c4739390f99ec1a778a8608a9df1034500");
  }
  assert.deepEqual(build("1"), gv);
  const hash = createHash("sha256").update(String(gv.chunk)).update(files.postings).update(files.docs).update(files.aux);
  assert.equal(hash.digest("hex").slice(0, 12), gv.search.h);
});

test("stored, fixed, dynamic and truncated deflate", () => {
  const src = Buffer.from("abc XYZ ".repeat(10000));
  for (const options of [{ level: 0 }, { strategy: constants.Z_FIXED }, { level: 9 }]) {
    const bytes = deflateRawSync(src, options);
    assert.ok(src.equals(inflateRaw(bytes)));
    assert.throws(() => inflateRaw(bytes.subarray(0, -1)));
    assert.throws(() => inflateRaw(Buffer.concat([bytes, Buffer.alloc(1)])));
  }
});

// Independent object scorer and stable sort from the original site.
function reference(q) {
  const score = {}, rare = {};
  for (const t of termsFor(q)) {
    const seen = new Set();
    for (const [w, ids] of originalOrder) {
      if (t.length > 2 ? !w.startsWith(t) : w !== t) continue;
      for (const id of ids) if (!seen.has(id)) {
        seen.add(id);
        score[id] = (score[id] || 0) + 100 + Number(w === t);
      }
    }
    const weight = Math.log(1 + docs.length / (1 + seen.size));
    for (const id of seen) rare[id] = (rare[id] || 0) + weight;
  }
  const need = Math.floor(Object.values(score).reduce((a, b) => Math.max(a, b), 0) / 100);
  const ids = Object.keys(score).map(Number).filter(id => Math.floor(score[id] / 100) === need)
    .sort((a, b) => rare[b] - rare[a] || score[b] - score[a] || a - b);
  return { ids: ids.slice(0, 60), total: ids.length, need };
}

function expected(q) {
  const { ids, total, need } = reference(q);
  const size = gv.chunk, chunks = chunksFor(ids, aux.ex, size);
  const phrase = q.toLowerCase().match(/[a-z0-9]+/g).join(" "), counts = {};
  const rows = ids.flatMap((id, rank) => {
    if (!chunks.includes(Math.floor(id / size))) return [];
    const [d, v] = docs[id];
    const s = (d[2].toLowerCase().includes(phrase) ? 1000 : 0) - rank - (d[3] ? 6 : 0) - d[2].length / 30;
    return [{ d, v, s }];
  }).sort((a, b) => b.s - a.s).filter(({ v }) => (counts[v[0]] = (counts[v[0]] || 0) + 1) <= 3)
    .slice(0, 8).map(({ d, v }) => ({ d, v }));
  return { rows, total, need };
}

let originalOrder;
before(() => { originalOrder = words.slice().sort((a, b) => a[2] - b[2]); });
test("top 60, totals, rarity, tie breaks and preset phrase bonuses", () => {
  const rank = scorer(docs.length);
  const rankings = suite.map(q => {
    const terms = termsFor(q);
    const actual = rank(terms, terms.map(t => matching(words, t)));
    assert.deepEqual(actual, reference(q), q);
    if (chips.includes(q)) assert.deepEqual(aux.presets[q], expected(q));
    return actual;
  });
  if (docs.length === 46121) assert.equal(digest(rankings), "81b7ad7ad440c9ee288e2f347f58ff9350619744d3125ce872150cf9ba6f2746");
});

test("generation rollover clears old marks, chunks give other experts a turn", () => {
  const rank = scorer(2), run = () => rank(["x"], [[["x", [0, 1]]]]);
  const first = run();
  for (let i = 1; i < 65535; i++) rank([], []);
  assert.deepEqual(run(), first);
  assert.deepEqual(chunksFor([0,1,2,3,4,5], [0,0,0,0,1,2], 1), [0,1,2,4,5]);
});

const nativeFetch = globalThis.fetch;
async function serve(t, mode = "range") {
  const log = [], faults = [];
  const server = http.createServer((req, res) => {
    const name = path.basename(req.url.split("?")[0], ".bin"), bytes = files[name];
    const range = req.headers.range;
    assert.match(range, /^bytes=\d+-\d+$/);
    const index = valid.get(name + ":" + range.slice(6));
    assert.notEqual(index, undefined, range);
    assert.equal(req.url, "/search/" + gv.search.h + "/" + name + ".bin?" + index);
    let [start, end] = range.slice(6).split("-").map(Number);
    log.push({ name, url: req.url, range, bytes: mode === "full" ? bytes.length : end + 1 - start });
    const fault = faults[0]?.name === name && faults.shift().type;
    if (fault === "404") return res.writeHead(404, { "Cache-Control": "public, max-age=31536000, immutable" }).end();
    if (mode === "full") return res.writeHead(200).end(bytes);
    if (fault === "500") return res.writeHead(500).end();
    if (fault === "reset") return req.socket.destroy();
    if (fault === "hang") return;
    if (fault === "extra") { start = Math.max(start - 2, 0); end = Math.min(end + 2, bytes.length - 1); }
    if (fault !== "missing") res.setHeader("Content-Range", "bytes " + (fault === "bounds" ? start + 1 : start) + "-" + end + "/" + bytes.length);
    const body = bytes.subarray(start, end + (fault === "short" ? 0 : 1));
    res.writeHead(206).end(fault === "corrupt" ? Buffer.alloc(body.length, 255) : body);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  globalThis.fetch = (url, options) => nativeFetch(base + url, options);
  t.after(() => {
    globalThis.fetch = nativeFetch;
    server.closeAllConnections();
    server.close();
  });
  return { log, fail: (name, type) => faults.push({ name, type }) };
}

function dom() {
  const node = () => ({
    children: [], events: {}, text: "",
    appendChild(child) { this.children.push(child); },
    getAttribute(name) { return this[name]; },
    setAttribute(name, value) { this[name] = value; },
    addEventListener(name, fn) { this.events[name] = fn; },
    set textContent(value) { this.text = value; this.children = []; },
    get textContent() { return this.text + this.children.map(c => c.textContent).join(""); },
  });
  const nodes = {}, pick = node(), buttons = chips.map(q => Object.assign(node(), { "data-q": q }));
  pick["data-panel"] = "example";
  const document = {
    createElement: node, createTextNode: text => ({ textContent: text }),
    querySelector: s => nodes[s] ??= node(),
    querySelectorAll: s => s.startsWith(".picker") ? [pick] : s.startsWith(".chips") ? buttons : [],
  };
  document.querySelector("#panels").textContent = "{}";
  let idle;
  const window = { GV: gv, GurusRoom: { mount() {} }, requestIdleCallback(fn) { idle = fn; } };
  const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  Function("window", "document", script.replace(/^export /gm, ""))(window, document);
  function submit(q) {
    if (chips.includes(q)) buttons[chips.indexOf(q)].events.click();
    else { nodes["#q"].value = q; nodes["#ask"].events.submit({ preventDefault() {} }); }
  }
  async function check(q) {
    const { rows, total } = expected(q);
    for (let i = 0; i < 400 && nodes["#status"].textContent === "Searching…"; i++) await delay(5);
    assert.ok(nodes["#status"].textContent.includes(total.toLocaleString("en-US")), nodes["#status"].textContent);
    const results = nodes["#results"].children;
    assert.deepEqual(results.map(li => li.children[1].textContent), rows.map(({ d }) => d[2]));
    assert.deepEqual(results.map(li => li.children[0].text), rows.map(({ v }) => gv.search.ex[v[0]]));
  }
  function edit(value) {
    nodes["#q"].value = value;
    nodes["#q"].events.input?.();
  }
  return { submit, check, idle, edit, status: () => nodes["#status"].textContent };
}

for (const mode of ["range", "full"]) test(mode + " server, idle presets and rendered rows", async t => {
  const { log } = await serve(t, mode);
  const page = dom();
  await page.idle();
  for (const q of [...chips, ...queries]) {
    page.submit(q);
    await page.check(q);
    if (chips.includes(q)) assert.equal(log.length, 1);
  }
  if (mode === "full") assert.deepEqual(log.map(r => r.name), ["aux", "postings", "docs"]);
  else assert.ok(log.reduce((n, r) => n + r.bytes, 0) < 300000);
});

test("parallel ranges use a distinct cache key for every block", async t => {
  const { log } = await serve(t);
  const q = queries[2];
  await engine(gv).search(q, termsFor(q));
  for (const file of ["postings", "docs"]) {
    const urls = log.filter(r => r.name === file).map(r => r.url);
    assert.ok(urls.length > 1);
    assert.equal(new Set(urls).size, urls.length);
  }
});

for (const mode of ["range", "full"]) test("cached 404 retries once with reload on " + mode, async t => {
  const { log, fail } = await serve(t, mode);
  const fetchRange = globalThis.fetch, modes = [];
  globalThis.fetch = (url, options) => {
    modes.push(options.cache);
    return fetchRange(url, options);
  };
  fail("aux", "404");
  const client = engine(gv);
  await client.warm();
  await client.warm();
  assert.deepEqual(modes, [undefined, "reload"]);
  assert.equal(log[0].url, log[1].url);
});

for (const file of ["aux", "postings", "docs"]) test("persistent " + file + " 404 prompts a page reload", async t => {
  const { log, fail } = await serve(t);
  fail(file, "404");
  fail(file, "404");
  const page = dom();
  page.submit("price");
  for (let i = 0; i < 400 && page.status() === "Searching…"; i++) await delay(5);
  assert.equal(page.status(), "The notes were updated. Reload the page to search.");
  assert.equal(log.filter(r => r.name === file).length, 2);
  page.submit("price");
  await page.check("price");
});

test("normalized inputs use the same preset rows as chips and live ranking", async t => {
  const { log } = await serve(t);
  const page = dom();
  await page.idle();
  for (const q of chips) {
    page.submit(" " + q.toUpperCase().replaceAll(" ", "  ") + " ");
    await page.check(q);
    assert.equal(log.length, 1);
  }
  // Punctuation bypasses the preset lookup but produces identical tokens.
  for (const q of chips) {
    page.submit(q + "!");
    await page.check(q);
  }
  assert.ok(log.length > 1);
});

test("editing a submitted query keeps its status and results until the next submission", async t => {
  await serve(t);
  const page = dom();
  page.submit("price");
  page.edit("pricing");
  assert.equal(page.status(), "Searching…");
  await page.check("price");
});

test("corrupt, truncated and misaddressed blocks are evicted, covering spans are sliced", async t => {
  const { fail, log } = await serve(t);
  const client = engine(gv);
  fail("aux", "corrupt");
  await assert.rejects(client.warm());
  for (const type of ["bounds", "missing", "short", "corrupt"]) {
    fail("postings", type);
    await assert.rejects(client.search("price", ["price"]));
  }
  fail("postings", "extra");
  assert.deepEqual(await client.search("price", termsFor("price")), expected("price"));
  assert.ok(log.filter(r => r.name === "postings").length >= 5);
});

for (const type of ["500", "reset", "hang"]) test("survive and retry one docs " + type, async t => {
  const { log, fail } = await serve(t);
  const timeoutMs = 150;
  const client = engine(gv, { timeoutMs }), q = "content";
  const start = performance.now();
  fail("docs", "pass"); // Establish Range support before one concurrent chunk fails.
  fail("docs", type);
  const result = await client.search(q, termsFor(q));
  assert.ok(result.rows.length > 0);
  if (type === "hang") assert.ok(performance.now() - start >= timeoutMs - 20);
  const failed = log.filter(r => r.name === "docs")[1];
  assert.deepEqual(await client.search(q, termsFor(q)), expected(q));
  assert.equal(log.filter(r => r.range === failed.range && r.name === "docs").length, 2);
});

for (const type of ["500", "reset", "hang"]) test("initial docs " + type + " fails all waiters together", { timeout: 5000 }, async t => {
  const { log, fail } = await serve(t);
  const timeoutMs = 150;
  const client = engine(gv, { timeoutMs }), q = "content";
  fail("docs", type);
  const start = performance.now();
  await assert.rejects(client.search(q, termsFor(q)), /No chunks loaded/);
  if (type === "hang") assert.ok(performance.now() - start >= timeoutMs - 20);
  assert.equal(log.filter(r => r.name === "docs").length, 1);
  assert.deepEqual(await client.search(q, termsFor(q)), expected(q));
});

test("five rapid searches cancel stale fetches and render only the last one", async t => {
  const { log, fail } = await serve(t);
  const page = dom();
  await page.idle();
  const signals = [], fetchRange = globalThis.fetch;
  globalThis.fetch = (url, options) => { signals.push(options.signal); return fetchRange(url, options); };
  for (let i = 0; i < 4; i++) {
    fail("postings", "hang");
    page.submit(["price", "content", "design", "email"][i]);
    for (let j = 0; j < 100 && log.length < i + 2; j++) await delay(5);
  }
  page.submit("refactoring");
  await page.check("refactoring");
  assert.equal(signals.filter(s => s.aborted).length, 4);
});

test("no AbortController or DecompressionStream, bounded LRU", async t => {
  const { log } = await serve(t);
  const client = engine(gv);
  const fetchRange = globalThis.fetch, { AbortController, DecompressionStream } = globalThis;
  // Node fetch itself requires AbortController. Hide it from just the client.
  globalThis.fetch = (url, options) => {
    assert.equal(options.signal, undefined);
    globalThis.AbortController = AbortController;
    try { return fetchRange(url, options); } finally { globalThis.AbortController = undefined; }
  };
  globalThis.DecompressionStream = globalThis.AbortController = undefined;
  try {
    assert.deepEqual(await client.search("co", ["co"]), expected("co"));
    const get = blocks("/search/" + gv.search.h + "/docs.bin", aux.offsets, 2, b => JSON.parse(new TextDecoder().decode(b)));
    const start = log.length;
    for (const i of [0,1,0,2,0,1]) await get(i);
    assert.equal(log.length - start, 4);
  } finally { Object.assign(globalThis, { AbortController, DecompressionStream }); }
});

test("tiny single-thread build and failure cleanup stay inside the chosen output", t => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), "gurus-fixture-"));
  t.after(() => fs.rmSync(repo, { recursive: true, force: true }));
  const out = path.join(repo, "output"), site = path.join(repo, "site");
  for (const file of ["README.md", "gurus.mjs", "examples", "skills/panel/room.html", "site/build.mjs", "site/src", "site/package.json"]) {
    fs.cpSync(path.join(here, "..", file), path.join(repo, file), { recursive: true });
  }
  fs.mkdirSync(path.join(site, "public"));
  const folder = path.join(repo, "vault", "videos", "sample");
  fs.mkdirSync(folder, { recursive: true });
  const experts = path.join(repo, "vault", "experts.json");
  fs.writeFileSync(experts, JSON.stringify({ experts: [{ slug: "sample", name: "Sample", team: "business" }] }));
  fs.writeFileSync(path.join(folder, "video.md"), [
    "---", "title: Example", "date: 20261228", "url: https://example.com", "---",
    ...["alpha", "beta", "gamma", "delta", "epsilon"].map(w => "- [0:00](https://example.com) " + w),
  ].join("\n"));
  const run = (output = out) => execFileSync(process.execPath, [path.join(site, "build.mjs")], {
    cwd: site, env: { ...process.env, GURUS_SITE_DIST: output }, stdio: "pipe",
  });
  const asset = path.join(site, "public", "index.html");
  fs.writeFileSync(asset, "keep");
  const source = path.join(site, "src", "index.html"), template = fs.readFileSync(source);
  fs.symlinkSync(path.join(site, "public"), path.join(site, "alias"), "junction");
  for (const output of ["public", "src", "public/nested", "src/nested", ".", "..", "alias/nested"]) {
    assert.throws(() => run(output), /Unsafe site output directory/);
    assert.equal(fs.readFileSync(asset, "utf8"), "keep");
    assert.deepEqual(fs.readFileSync(source), template);
    if (output.endsWith("/nested")) assert.ok(!fs.existsSync(path.join(site, output)));
  }
  fs.unlinkSync(asset);
  run();
  const index = path.join(out, "index.html");
  assert.match(fs.readFileSync(index, "utf8"), /"n":5,"ex":\["Sample"\]/);
  fs.writeFileSync(experts, "{");
  assert.throws(run);
  assert.ok(!fs.existsSync(index));
  assert.ok(!fs.existsSync(path.join(site, "dist")));
});
