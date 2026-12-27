import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { clean, linkText, searchUrl } from "./gurus.mjs";
import { hrefs, stripCode, missingTab, stripReviewed, refreshCounts, latest } from "./tools/update.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const read = (file) => fs.readFileSync(root + file, "utf8");
const files = (dir) => fs.readdirSync(root + dir, { withFileTypes: true }).flatMap((entry) => {
  const file = dir + "/" + entry.name;
  return entry.isDirectory() ? files(file) : [file];
});

// Load the real helpers without invoking the build (which replaces site/dist).
const build = read("site/build.mjs");
const site = Function("linkText",
  build.slice(build.indexOf("function tagStart"), build.indexOf("const field =")) +
  build.slice(build.indexOf("const strip ="), build.indexOf("const description =")) +
  "return { clean, lessonTags, expertName, strip, roomBlock };"
)(linkText);

// Frozen f28fcf8 reference implementations. CI uses a shallow checkout.
// These only run on the finite corpus and small edge cases.
const oldSite = (line) => line
  .replace(/\[▶\]\([^)]*\)/g, "")
  .replace(/\[((?:\\.|[^\]\\])*)\]\([^)]*\)/g, "$1")
  .replace(/\\([\[\]])/g, "$1")
  .replace(/\*\*?/g, "")
  .replace(/(\s#[a-z0-9-]+)+\s*$/i, "")
  .replace(/\s+/g, " ")
  .trim();
const oldCli = (line) => line
  .replace(/\[case\]\([^)]*\),?\s*/g, "")
  .replace(/\s*\(?\[[\d:]+\]\([^)]*\.md\) \[▶\]\([^)]*\)\)?/g, "")
  .replace(/\[▶\]\([^)]*\)/g, "")
  .replace(/\[((?:\\.|[^\]\\])*)\]\([^)]*\)/g, "$1")
  .replace(/\\([\[\]])/g, "$1")
  .replace(/\(\s*\)/g, "")
  .replace(/^\s*(?:[-#>]+|\d+\.)\s*/, "")
  .replace(/\*\*/g, "")
  .replace(/\s+/g, " ")
  .trim();
const oldStrip = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function oldInitials(name) {
  var w = String(name).replace(/\(.*?\)/g, "").trim().split(/[\s-]+/).filter(function (x) { return /^[A-Za-z]/.test(x) && !/^(and|van|der|de|von)$/i.test(x); });
  return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length > 2 && w[1].length < 3 ? 2 : 1][0] : "")).toUpperCase();
}
const oldTags = (s) => (/((?:\s#[a-z0-9-]+)+)\s*$/i.exec(s)?.[1] || "").replace(/#/g, "");

function compareLine(s) {
  assert.equal(clean(s), oldCli(s));
  assert.equal(site.clean(s), oldSite(s));
  assert.equal(site.lessonTags(s), oldTags(s));
  assert.equal(site.strip(s), oldStrip(s));
  assert.equal(searchUrl(s), /\((https?:\/\/[^)\s]+)\)/.exec(s)?.[1]);
  assert.equal(searchUrl(s, true), /\((https?:\/\/[^)\s]+)\)\s*$/.exec(s)?.[1]);
}

function compareMarkdown(text) {
  const prose = text.replace(/^```[^]*?^```/gm, "").replace(/`[^`\n]*`/g, "");
  assert.equal(stripCode(text), prose);
  assert.deepEqual([...hrefs(prose)], Array.from(prose.matchAll(/(?:\]\(|^\[[^\]]+\]:\s*)<?([^\s)>]+)/gm), (m) => m[1]));
  assert.equal(stripReviewed(text), text.replace(/<!-- reviewed: [^>]*-->/g, ""));
}

test("all vault lines, search documents and doctor inputs match f28fcf8", (t) => {
  let lines = 0, docs = 0, checked = 0;
  for (const file of [...files("vault"), ...files("skills"), ...files("docs"), "README.md"]) {
    if (!file.startsWith("vault/") && !file.endsWith(".md")) continue;
    const text = read(file);
    if (file.endsWith(".md")) {
      compareMarkdown(text);
      checked++;
    }
    if (!file.startsWith("vault/")) continue;
    for (const line of text.split("\n")) {
      compareLine(line);
      lines++;
      if (!file.startsWith("vault/videos/")) continue;
      const lesson = /^- \[[\d:]+\]\((https?:\/\/[^)\s]+)\) (.+)$/.exec(line);
      if (lesson) {
        compareLine(lesson[2]);
        docs++;
      }
    }
    if (file.startsWith("vault/cases/")) {
      const title = /^# (.+)$/m.exec(text)?.[1];
      const problem = /^\*\*Problem:\*\* (.+)$/m.exec(text)?.[1];
      const advice = /^\*\*Advice[^*]*\*\* (.+)$/m.exec(text)?.[1];
      if (problem && advice) {
        compareLine(`${title}. ${problem} Advice: ${advice}`);
        docs++;
      }
    }
  }
  t.diagnostic(`${lines} lines, ${docs} search documents, ${checked} Markdown files`);
  assert.ok(lines > 1000 && docs > 1000 && checked > 100);
});

test("escape order, unmatched delimiters, suffix boundaries and updater markers", () => {
  for (const s of [
    "[[nested](a)](b)[next](c)", "[a\\]b\\xc](url)", "\\[txt\\] \\\\] \\[x](a)", "[abc\\\n[x](a)",
    "**x* *(  ) ()", "(())", "[unclosed", "[no](", "[]()()  #foo #bar", "\u00a0-#> **Hi**",
    "1. [case](x), \t(a)", "  42. \u00a0word", " x ([12:01](x.md) [▶](u)) y", "([1](x.md) [▶](",
    "x [1]([2](x.md) [▶](a) y", "[a[▶](x)b](c)", "x #a  #b #c   ", "x #a * #b*\t", "a\u00a0#Tag-1",
    "(https://(http://example) (http://b)\n", "(http://) (https://x y)", "<><<span>Q</span>&amp;lt;<",
  ]) compareLine(s);
  for (const s of [
    "```js\nx\n```tail\n```", "`abc`[x](a)\n`def", "```a\r```b\u2028```c", "[a\n[b]: <x>\n[](<) [x](>)",
    "[x\n[y](z) [x](a](b)", "<!-- reviewed: abc > <!-- reviewed: x --> <!-- reviewed: ",
  ]) compareMarkdown(s);
  for (const s of ["does not have a  tab", "DOES NOT HAVE A videos TAB", "does not have a tab", "does not have a \n tab"])
    assert.equal(missingTab(s), /does not have a .* tab/i.test(s));
  assert.equal(refreshCounts("1,2 public videos, 3 of their public videos, 4 real business cases, 5 subjects, 1,6 other experts",
    "10", "20", "30", "40"), "10 public videos, 10 of their public videos, 20 real business cases, 30 subjects, 1,40 other experts");
});

// Only the DOM operations used by mount. JSON.stringify captures text,
// structure, styles and attributes but omits event handler functions.
class Element {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.attrs = {};
    this.style = {};
    this.on = {};
  }
  set textContent(value) { this.children = value ? [value] : []; }
  get firstChild() { return this.children[0]; }
  setAttribute(key, value) { this.attrs[key] = String(value); }
  removeAttribute(key) { delete this.attrs[key]; }
  appendChild(node) {
    if (node == null) throw new TypeError("Missing child");
    this.children.push(node);
  }
  addEventListener(name, fn) { this.on[name] = fn; }
}
const document = {
  createElement: (tag) => new Element(tag),
  createElementNS: (_, tag) => new Element(tag),
  createTextNode: (s) => s,
};
const script = site.roomBlock(read("skills/panel/room.html"), "room-js");
function loadRoom(js) {
  const window = {};
  Function("window", "document", js
    .replace("mount: mount", "mount: mount, initials: initials")
    .replace("stop: stop, go: go", "stop: stop, go: go, picksAt, steps, chap, seatEls, card, table, index: () => at")
  )(window, document);
  return window.GurusRoom;
}
const room = loadRoom(script);

function meeting(n) {
  const seats = Array.from({ length: 8 }, (_, i) => ({ slug: "s" + i, name: "Seat " + i }));
  const options = [..."abcd"].map((id) => ({ id, label: id }));
  const opening = Array.from({ length: n }, (_, i) => ({
    seat: seats[i % 8].slug, pick: "abcdA?c"[i % 7], says: "One short turn.",
  }));
  return { seats, options, opening };
}

test("expert names, initials and unmatched parentheses", () => {
  const names = JSON.parse(read("vault/experts.json")).experts.map((e) => e.name);
  for (const name of [...names, "((a))", "(a)", "A ((b) C) D", "A (x\nB (c) D", "A (@x (@y) B", "A (B C"]) {
    assert.equal(room.initials(name), oldInitials(name));
    assert.equal(site.expertName(name), name.replace(/\s*\(@[^)]*\)/, ""));
  }
});

test("example cards, tables, picks and all chapter and seat jumps match the old walk", () => {
  // Use the same renderer with the pre-indexing algorithm as the oracle.
  assert.ok(script.includes("return picksByStep[n];"));
  const reference = loadRoom(script.replace("return picksByStep[n];", `
    var p = {};
    for (var i = 1; i <= n; i++) {
      var t = steps[i].turn;
      if (t && optId(t.pick)) p[str(t.seat)] = optId(t.pick);
    }
    return p;
  `));
  for (const file of files("examples").filter((name) => name.endsWith(".json"))) {
    const panel = JSON.parse(read(file));
    const actual = room.mount(new Element("root"), panel);
    const expected = reference.mount(new Element("root"), panel);
    for (let i = 0; i < actual.steps.length; i++) {
      actual.go(i);
      expected.go(i);
      assert.deepEqual(actual.picksAt(i), expected.picksAt(i));
      assert.equal(JSON.stringify(actual.card), JSON.stringify(expected.card));
      assert.equal(JSON.stringify(actual.table), JSON.stringify(expected.table));
      if (i && !actual.steps[i].turn) assert.equal(actual.picksAt(i), actual.picksAt(i - 1));
    }
    const chapters = [...new Set(actual.steps.map((s) => s.chap))];
    assert.equal(actual.chap.children.length, chapters.length);
    actual.chap.children.forEach((button, i) => {
      button.on.click();
      assert.equal(actual.index(), actual.steps.findIndex((s) => s.chap === chapters[i]));
    });
    for (const { slug } of panel.seats) {
      const first = actual.steps.findIndex((s) => s.turn?.seat === slug);
      const before = actual.index();
      actual.seatEls[slug].on.click();
      assert.equal(actual.index(), first < 0 ? before : first);
    }
  }
});

// Use medians of warmed batches to reduce interference from scheduling and GC.
function medianMs(fn, repeats = 1) {
  fn();
  const samples = [];
  for (let i = 0; i < 7; i++) {
    const start = performance.now();
    for (let j = 0; j < repeats; j++) fn();
    samples.push((performance.now() - start) / repeats);
  }
  return samples.sort((a, b) => a - b)[3];
}

test("500 turns use constant-time snapshots and a linear walkthrough", () => {
  const panel = meeting(500), api = room.mount(new Element("root"), panel);
  const picks = {};
  panel.opening.forEach(({ seat, pick }, i) => {
    if (/^[a-d]$/i.test(pick)) picks[seat] = pick.toLowerCase();
    else assert.equal(api.picksAt(i + 1), api.picksAt(i));
    api.go(i + 1);
    assert.deepEqual(api.picksAt(i + 1), picks);
    for (const s of panel.seats) assert.equal(api.seatEls[s.slug].firstChild.attrs["data-o"], picks[s.slug] || "");
  });
  function walk(n) {
    const data = meeting(n);
    return medianMs(() => {
      const mounted = room.mount(new Element("root"), data);
      for (let i = 1; i <= n; i++) mounted.go(i);
    });
  }
  walk(100);
  const large = walk(500);
  assert.ok(large < 50, `500 turns ${large}ms`);
});

test("adversarial 32k inputs stay below 25ms and scale by less than 10x from 8k", () => {
  // Exercise the actual domain/phone matcher without the 800-character guard.
  const update = read("tools/update.mjs");
  const plain = Function(update.slice(update.indexOf("const plain ="), update.indexOf("const tags ="))
    .replace("s.length < 800 &&", "") + "return plain;")();
  const cases = [
    [plain, ["a", "1 - 2 - 3 - x"]],
    [site.clean, ["[", "[▶](", " #a", " ", "\\[", "*"]],
    [site.lessonTags, [" #a", "#a "]], [site.expertName, [" ", "(@"]], [site.strip, ["<"]],
    [(s) => site.roomBlock(s, "room-js"), ['<script id="room-js">']],
    [clean, ["[", "[case](", "[▶](", "[1](", " ", "(", "( ", "1", "*", "\\["]],
    [searchUrl, ["(https://"]], [(s) => searchUrl(s, true), ["(https://"]],
    [stripCode, ["\n```", "`a\n", "`", "x"]], [(s) => [...hrefs(s)], ["[\n", "](", "["]],
    [stripReviewed, ["<!-- reviewed: "]], [missingTab, ["does not have a "]],
    [(s) => refreshCounts(s, "1", "2", "3", "4"), ["1", "1,"]], [room.initials, ["("]],
    [(s) => latest(s, "- new"), ["## heading\n", "## Latest\n"]],
  ];
  for (const [fn, units] of cases) for (const unit of units) {
    const run = (n) => {
      const input = unit.repeat(Math.ceil(n / unit.length)).slice(0, n) + (unit === "[1](" ? ".md) [▶](" : "!");
      return medianMs(() => fn(input), 10);
    };
    run(2000);
    const small = run(8000), large = run(32000);
    assert.ok(large < 25 && (large < 2 || large / small < 10),
      `${fn.name || fn} on ${JSON.stringify(unit)}: 8k ${small}ms, 32k ${large}ms`);
  }
});

test("CLI search and doctor wire the linear link helpers end to end", () => {
  const out = execFileSync(process.execPath, ["gurus.mjs", "search", "raise prices", "--limit", "3"], { cwd: root, encoding: "utf8" });
  assert.match(out, /https:\/\/www\.youtube\.com\/watch\?v=/);
  const caseOut = execFileSync(process.execPath, ["gurus.mjs", "search", "prices", "--type", "case", "--limit", "2"], { cwd: root, encoding: "utf8" });
  assert.match(caseOut, /https:\/\/www\.youtube\.com\/watch\?v=/);
});
