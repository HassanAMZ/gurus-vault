import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFile, spawnSync } from "node:child_process";
import { promisify } from "node:util";

const root = path.dirname(fileURLToPath(import.meta.url));
const baseline = "f28fcf8d1ee151cd18fe33f68cd1eb042ec0dbb1"; // origin/main before indexing

function sandbox(t, real = false) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "gurus-cli-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const file = (...parts) => path.join(cwd, ...parts);
  const write = (name, text) => {
    fs.mkdirSync(path.dirname(file(name)), { recursive: true });
    fs.writeFileSync(file(name), text);
  };
  const tmp = file("cache");
  fs.mkdirSync(tmp);
  // Keep the install and cache separate, just as in a read-only plugin installation.
  const install = file("install");
  fs.mkdirSync(install);
  fs.copyFileSync(path.join(root, "gurus.mjs"), file("install/gurus.mjs"));
  if (real) {
    for (const dir of ["vault", "skills", "examples"])
      fs.symlinkSync(path.join(root, dir), file("install", dir), "junction");
  } else {
    write("install/vault/experts.json", JSON.stringify({ experts: [
      { slug: "sam", name: "Sam", role: "pricing" }, { slug: "lee", name: "Lee", role: "sales" },
    ] }));
    write("install/vault/topics.json", "{}");
    write("install/vault/cards/sam.md", "# Sam\nblueberry pricing\n");
    write("install/vault/topics/team/test.md", "---\ngurus: [lee]\n---\n# Fruit\n- apple **pri**cing [here](../../videos/sam/abcdefghijk.md)\n");
    write("install/vault/videos/sam/abcdefghijk.md", `---
title: "First"
date: 20260101
---
# First
## Lessons
- [1:00](https://www.youtube.com/watch?v=abcdefghijk&t=60s) Café pricing
## Quotes
- [2:00](https://www.youtube.com/watch?v=abcdefghijk&t=120s) Pricing sales
## Cases
- [3:00](https://www.youtube.com/watch?v=abcdefghijk&t=180s) Pricing sales
`);
  }
  const env = { ...process.env, TMPDIR: tmp, TEMP: tmp, TMP: tmp, GURUS_NO_INDEX: "0" };
  const options = { cwd: install, env, encoding: "utf8", maxBuffer: 4 * 1024 ** 2 };
  function run(args, script = "gurus.mjs", extra = {}) {
    const p = spawnSync(process.execPath, [script, ...args], { ...options, env: { ...env, ...extra } });
    assert.equal(p.status, 0, p.error?.message || p.stderr || p.stdout);
    assert.equal(p.stderr, "");
    return p.stdout;
  }
  function cache() {
    const names = fs.readdirSync(tmp);
    assert.equal(names.length, 1);
    assert.match(names[0], /^gurus-vault-idx-[a-f0-9]+\.bin$/);
    return path.join(tmp, names[0]);
  }
  return { run, options, tmp, file, write, cache };
}

test("real vault stdout matches pre-index CLI, scan and warm index", t => {
  const { run, file, write, cache } = sandbox(t, true);
  // Source archives and shallow CI clones may lack the parent commit.
  const original = spawnSync("git", ["show", baseline + ":gurus.mjs"], { cwd: root });
  if (!original.status && original.stdout) write("install/original.mjs", original.stdout);
  else t.diagnostic("Pre-index commit unavailable. Comparing scan and index on the real vault.");
  run(["list"]);
  const index = cache(), built = fs.statSync(index).mtimeMs;
  const cases = [
    ...["raise prices", "video", "dental clinic", "raise prices subscription churn", "zzzznotfound",
      "$10k", "don't", "cold-email", "100%", "café"].map(q => ["search", q]),
    ["search", "pricing", "--type", "topic"],
    ["search", "subject line", "--expert", "josh-braun"],
    ["seats", "pricing"],
    ["seats", "raise prices or add a cheaper plan for a subscription business with high churn"],
    ["list"], ["list", "topics"], ["list", "alex-hormozi"],
    ["check", "vault/videos/alex-hormozi/Gy-RmpRif-I.md"],
    ["room", "examples/raise-prices.json", "--out", file("panel.html")],
  ];
  for (const args of cases) {
    const scan = run([...args, "--no-index"]);
    if (fs.existsSync(file("install/original.mjs"))) assert.equal(scan, run(args, "original.mjs"), args.join(" "));
    assert.equal(run(args), scan, args.join(" "));
  }
  assert.equal(fs.statSync(index).mtimeMs, built, "warm commands must reuse the index");
});

test("batch output labels each query and rejects malformed flags", t => {
  const { run, options, tmp } = sandbox(t);
  const flags = ["--expert", "sam", "--limit", "1"];
  const queries = ["pricing", "missing", "apple", "pricing"];
  const expected = queries.map(q => `=== ${q} ===\n${run(["search", q, ...flags, "--no-index"])}`).join("\n");
  const batch = ["search", "-q", "pricing", "--query", "missing", "-q", "apple", "-q", "pricing", ...flags];
  assert.equal(run(batch, "gurus.mjs", { GURUS_NO_INDEX: "1" }), expected);
  assert.deepEqual(fs.readdirSync(tmp), []);
  assert.equal(run(batch), expected);
  assert.equal(run(batch), expected);
  // Single -q keeps exact non-batch formatting and unknown options cannot overwrite internal state.
  assert.equal(run(["search", "-q", "pricing", "--no-index"]), run(["search", "pricing", "--no-index"]));
  for (const bad of [["search", "-q", "pricing", "--queries", "ignored"], ["search", "-q=pricing"], ["search", "-q", "raise", "prices"]]) {
    const p = spawnSync(process.execPath, ["gurus.mjs", ...bad], options);
    assert.equal(p.status, 1);
  }
});

test("warm seats, list and ordinary searches never open Markdown", t => {
  const { run, write, file, cache } = sandbox(t);
  run(["list"]);
  cache();
  write("guard.cjs", `
    const fs = require("node:fs");
    for (const method of ["openSync", "readFileSync"]) {
      const original = fs[method];
      fs[method] = function (path, ...args) {
        if (String(path).endsWith(".md")) process.exit(91);
        return original.call(this, path, ...args);
      };
    }
  `);
  for (const args of [["seats", "pricing"], ["search", "pricing"], ["list", "topics"], ["list", "topics", "--paths"], ["list", "sam", "--limit", "1"], ["list", "sam"]]) {
    const expected = run([...args, "--no-index"]);
    assert.equal(run(args, "gurus.mjs", { NODE_OPTIONS: `--require="${file("guard.cjs")}"` }), expected);
  }
});

test("seats breaks ties in expert order even when directory order is reversed", t => {
  const { run, write } = sandbox(t);
  for (const slug of ["lee", "sam"])
    write(`install/vault/videos/${slug}/abcdefghijk.md`, "# Notes\n- [0:05](url) Retention\n");
  const args = ["seats", "retention"];
  const scan = run(args);
  assert.match(scan, /^sam .*\nlee /);
  assert.equal(run(args), scan);
});

test("heading-only hits, real citations, hidden URLs, split words, Unicode and ties", t => {
  const { run, write, cache } = sandbox(t);
  write("install/vault/topics/team/test.md", "---\ngurus: [lee]\ntags: pricing\n---\n# Fruit\n- apple **pri**cing [here](../../videos/sam/abcdefghijk.md)\n");
  write("install/vault/cards/lee.md", "# Dental clinic\nNothing here\n");
  write("install/vault/cases/lee/a.md", "# A\ndental clinic case\n[link](https://hiddenword.test)\n");
  write("install/vault/cases/lee/b.md", "# B\ndental clinic quote\n");
  write("install/vault/cases/lee/c.md", "# Dental clinic\ndental alone\n");
  write("install/vault/cases/lee/d.md", "# Cold-email\ncold-call sales\nsales sales sales\n");
  write("install/vault/frameworks.md", "# Frames\n- Price [here](videos/sam/abcdefghijk.md)\n");
  run(["list"]);
  cache();
  const expect = (...args) => {
    const out = run(args);
    assert.equal(out, run([...args, "--no-index"]));
    return out;
  };
  const dental = expect("search", "dental clinic");
  assert.match(dental, /\[card\] Lee · Dental clinic/);
  assert.doesNotMatch(dental, /cases\/lee\/c.md/);
  assert.ok(dental.indexOf("a.md") < dental.indexOf("b.md"));
  assert.match(expect("search", "pricing", "--type", "topic", "--expert", "sam"), /apple pricing/);
  assert.match(expect("search", "price", "--expert", "sam", "--type", "framework"), /Frames/);
  assert.equal(expect("search", "hiddenword"), "no matches\n");
  const loose = expect("search", "cold-email sales");
  assert.match(loose, /sales sales sales/);
  assert.doesNotMatch(loose, /cold-call/);
  assert.match(expect("search", "CAFÉ"), /Café/);
  assert.match(expect("seats", "pricing"), /3 matching lessons/);
  assert.match(expect("seats", "café"), /1 matching lessons/);
  const long = ["pricing", ...Array.from({ length: 40 }, (_, i) => "absent" + i), "sales"];
  assert.match(expect("seats", long.join(" ")), /2 matching lessons/);
});

test("mutable files, structural edits and add commands invalidate the cache", t => {
  const { run, cache, write, file, tmp } = sandbox(t);
  run(["list"]);
  const edit = (name, text) => {
    write("install/vault/" + name, text);
    fs.utimesSync(file("install/vault", name), new Date(1), new Date(1));
  };
  edit("cards/sam.md", "# Sam\nraspberry pricing\n");
  assert.match(run(["search", "raspberry"]), /raspberry/);
  edit("topics/team/test.md", "# New topic\n");
  assert.match(run(["list", "topics"]), /New topic/);
  write("install/vault/videos/lee/new.md", "# New video\nmandarin\n");
  assert.match(run(["search", "mandarin"]), /New video/);
  fs.unlinkSync(file("install/vault/videos/lee/new.md"));
  assert.equal(run(["search", "mandarin"]), "no matches\n");
  cache();
  run(["add", "expert", "kim", "--name", "Kim"]);
  assert.deepEqual(fs.readdirSync(tmp), []);
  assert.match(run(["list"]), /Kim/);
  run(["add", "video", "kim", "https://youtu.be/01234567890", "--title", "Example"]);
  assert.deepEqual(fs.readdirSync(tmp), []);
  assert.match(run(["list", "kim"]), /Example/);
  // In-place edits to existing video notes also invalidate the cache automatically (CONTRIBUTING.md flow).
  fs.appendFileSync(file("install/vault/videos/kim/01234567890.md"), "- [0:10](https://youtu.be/01234567890&t=10s) Dragonfruit strategy.\n");
  assert.match(run(["search", "dragonfruit"]), /Dragonfruit/);
  assert.match(run(["seats", "dragonfruit"]), /kim/);
});

test("named pipe at cache path does not hang and stale lock files are recovered", t => {
  const { run, tmp, cache, options } = sandbox(t);
  const expected = run(["search", "pricing", "--no-index"]);
  // Warm once to learn the exact cache path, then replace it with a FIFO (POSIX).
  run(["list"]);
  const index = cache();
  fs.unlinkSync(index);
  const mk = spawnSync("mkfifo", [index]);
  if (!mk.status) {
    const p = spawnSync(process.execPath, ["gurus.mjs", "search", "pricing"], { ...options, timeout: 4000 });
    assert.equal(p.status, 0, p.stderr);
    assert.equal(p.stdout, expected);
    fs.unlinkSync(index);
  }
  // A stale lock file (>10 min old) is cleaned up and replaced cleanly.
  const lock = index + ".building.tmp";
  fs.writeFileSync(lock, "stale");
  const old = new Date(Date.now() - 20 * 60 * 1000);
  fs.utimesSync(lock, old, old);
  assert.equal(run(["search", "pricing"]), expected);
  assert.ok(fs.existsSync(index));
  assert.ok(!fs.existsSync(lock));
});

test("bad cache pages, truncated headers and unusable temporary directories fall back", t => {
  const { run, cache, tmp, file, write } = sandbox(t);
  const args = ["search", "pricing"], expected = run([...args, "--no-index"]);
  write("blocked", "not a directory");
  const blocked = file("blocked");
  assert.equal(run(args, "gurus.mjs", { TMPDIR: blocked, TEMP: blocked, TMP: blocked }), expected);
  assert.deepEqual(fs.readdirSync(tmp), []);
  assert.equal(run(args), expected);
  const index = cache(), data = fs.readFileSync(index);
  data[64] ^= 1;
  fs.writeFileSync(index, data);
  assert.equal(run(args), expected);
  assert.notDeepEqual(fs.readFileSync(index), data);
  fs.writeFileSync(index, "invalid");
  assert.equal(run(args), expected);
  assert.ok(fs.statSync(cache()).size > 64);
});

test("five simultaneous cold processes leave one usable index and no scratch files", async t => {
  const { options, run, cache } = sandbox(t);
  const args = ["search", "pricing"];
  const expected = run([...args, "--no-index"]);
  const processes = Array.from({ length: 5 }, () => promisify(execFile)(process.execPath, ["gurus.mjs", ...args], options));
  for (const { stdout, stderr } of await Promise.all(processes)) {
    assert.equal(stdout, expected);
    assert.equal(stderr, "");
  }
  const index = cache(), before = fs.statSync(index).mtimeMs;
  assert.equal(run(args), expected);
  assert.equal(fs.statSync(index).mtimeMs, before);
});

test("check reuses a video, skips empty input, and list handles long headers", t => {
  const { run, tmp, write } = sandbox(t);
  write("install/empty.md", "no citations");
  assert.equal(run(["check", "empty.md"]), "\n0 cited, 0 not in the vault\n");
  assert.deepEqual(fs.readdirSync(tmp), []);
  write("install/cites.md", [60, 60, 120, 180].map(t => `https://youtu.be/abcdefghijk?t=${t}`).join("\n"));
  write("install/vault/topics/team/long.md", "x".repeat(1020) + "\n# A title cut in half\n");
  write("install/vault/videos/lee/long.md", "---\ntags: " + "x".repeat(2050) + "\ntitle: Late title\n---\n");
  for (const flags of [["--no-index"], [], []]) {
    assert.match(run(["check", "cites.md", ...flags]), /3 cited, 0 not in the vault/);
    assert.match(run(["list", "topics", ...flags]), /A title cut in half/);
    assert.match(run(["list", "lee", ...flags]), /Late title/);
  }
});
