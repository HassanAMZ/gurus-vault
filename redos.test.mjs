import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { clean, linkText, searchUrl } from "./gurus.mjs";
import { hrefs, stripCode, missingTab, stripReviewed, refreshCounts, latest, plainPattern } from "./tools/update.mjs";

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

// Only the DOM operations used by mount.
class Element {
  constructor(tag) {
    this.tag = tag;
    this.className = "";
    this.children = [];
    this.attrs = {};
    this.style = {};
    this.on = {};
  }
  set textContent(value) { this.children = value ? [String(value)] : []; }
  get textContent() {
    return this.children.map((c) => (typeof c === "string" ? c : c.textContent)).join("");
  }
  get firstChild() { return this.children[0]; }
  setAttribute(key, value) {
    this.attrs[key] = String(value);
    if (key === "class") this.className = String(value);
  }
  removeAttribute(key) { delete this.attrs[key]; }
  appendChild(node) {
    if (node == null) throw new TypeError("Missing child");
    this.children.push(node);
  }
  addEventListener(name, fn) { this.on[name] = fn; }
  find(pred) {
    const out = [];
    for (const child of this.children) {
      if (typeof child === "string") continue;
      if (pred(child)) out.push(child);
      out.push(...child.find(pred));
    }
    return out;
  }
}
const byClass = (el, name) => el.find((n) => n.className.split(" ").includes(name));
const document = {
  createElement: (tag) => new Element(tag),
  createElementNS: (_, tag) => new Element(tag),
  createTextNode: (s) => String(s),
};
const script = site.roomBlock(read("skills/panel/room.html"), "room-js");
const roomWindow = {};
Function("window", "document", script)(roomWindow, document);
const room = roomWindow.GurusRoom;

function mountRoom(panel) {
  const rootEl = new Element("root");
  const api = room.mount(rootEl, panel);
  const seats = (panel.seats || []).slice(0, 8);
  const seatButtons = byClass(rootEl, "gv-seat");
  const seatEls = Object.fromEntries(seats.map((s, i) => [String(s.slug), seatButtons[i]]));
  const chap = byClass(rootEl, "gv-chap")[0];
  const card = byClass(rootEl, "gv-card")[0];
  const mid = byClass(rootEl, "gv-mid")[0];
  const arc = byClass(rootEl, "gv-arc")[0];
  const picks = () => {
    const out = {};
    for (const s of seats) {
      const slug = String(s.slug);
      const pick = seatEls[slug].firstChild.attrs["data-o"];
      if (pick) out[slug] = pick;
    }
    return out;
  };
  const activeChap = () => chap.children.findIndex((b) => b.attrs["aria-current"] === "step");
  const speaking = () => seats.map((s) => String(s.slug)).find((slug) => seatEls[slug].className.split(" ").includes("is-on")) || null;
  const addressed = () => seats.map((s) => String(s.slug)).find((slug) => seatEls[slug].className.split(" ").includes("is-to")) || null;
  return { rootEl, api, seats, seatEls, chap, card, mid, arc, picks, activeChap, speaking, addressed };
}

function renderInitials(name) {
  const { seatEls } = mountRoom({ seats: [{ slug: "s", name }], options: [], opening: [] });
  return seatEls.s.firstChild.firstChild.textContent;
}

const CHAP_NAMES = ["Facts", "Round 1", "Round 2", "Scores", "Verdict"];
const MOVE_LABELS = { hold: "Holds", bend: "Bends", switch: "Switches" };
const normalizeOpt = (v) => {
  const s = typeof v === "string" ? v.toLowerCase() : v == null ? "" : String(v).toLowerCase();
  return /^[a-d]$/.test(s) ? s : "";
};

function expectedSteps(panel) {
  const seats = (panel.seats || []).slice(0, 8);
  const seatSet = new Set(seats.map((s) => String(s.slug)));
  const steps = [{ kind: "facts", chap: 0 }];
  for (const o of panel.opening || []) if (seatSet.has(String(o.seat))) steps.push({ kind: "open", chap: 1, turn: o });
  for (const r of panel.replies || []) if (seatSet.has(String(r.seat))) steps.push({ kind: "reply", chap: 2, turn: r });
  if ((panel.scores || []).length) steps.push({ kind: "scores", chap: 3 });
  if (panel.verdict && typeof panel.verdict === "object") steps.push({ kind: "verdict", chap: 4 });
  return steps;
}

function expectedPicksAt(steps, n) {
  const out = {};
  for (let i = 1; i <= n; i++) {
    const t = steps[i].turn;
    const pick = t ? normalizeOpt(t.pick) : "";
    if (pick) out[String(t.seat)] = pick;
  }
  return out;
}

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
    assert.equal(renderInitials(name), oldInitials(name));
    assert.equal(site.expertName(name), name.replace(/\s*\(@[^)]*\)/, ""));
  }
});

test("example cards, tables, picks and all chapter and seat jumps render expected meeting state", () => {
  for (const file of files("examples").filter((name) => name.endsWith(".json"))) {
    const panel = JSON.parse(read(file));
    const steps = expectedSteps(panel);
    const chapters = [...new Set(steps.map((s) => s.chap))];
    const seatNames = Object.fromEntries(panel.seats.slice(0, 8).map((s) => [String(s.slug), String(s.name || s.slug)]));
    const optionLabels = Object.fromEntries((panel.options || []).slice(0, 4).map((o) => [normalizeOpt(o.id), String(o.label || "")]));
    const mounted = mountRoom(panel);

    const assertStep = (i) => {
      const step = steps[i];
      const expected = expectedPicksAt(steps, i);
      assert.deepEqual(mounted.picks(), expected, `${file} step ${i} picks`);
      assert.equal(mounted.activeChap(), chapters.indexOf(step.chap), `${file} step ${i} chapter`);

      const expectedSpeaker = step.turn ? String(step.turn.seat) : null;
      const expectedTo = step.kind === "reply" && step.turn?.to && seatNames[String(step.turn.to)] ? String(step.turn.to) : null;
      assert.equal(mounted.speaking(), expectedSpeaker, `${file} step ${i} speaker`);
      assert.equal(mounted.addressed(), expectedTo, `${file} step ${i} addressed`);
      assert.equal(mounted.arc.children.length, expectedSpeaker && expectedTo ? 1 : 0, `${file} step ${i} arc`);

      const verdictPick = panel.verdict ? normalizeOpt(panel.verdict.pick) : "";
      assert.equal(
        mounted.mid.children[0].textContent,
        step.kind === "verdict" && verdictPick ? "Verdict: " + verdictPick.toUpperCase() : CHAP_NAMES[step.chap],
        `${file} step ${i} center heading`,
      );
      const tallyCounts = {};
      for (const pick of Object.values(expected)) tallyCounts[pick] = (tallyCounts[pick] || 0) + 1;
      const tallyEl = byClass(mounted.mid, "gv-tally")[0];
      const renderedCounts = {};
      for (const span of tallyEl.children) {
        const dot = byClass(span, "gv-dot")[0];
        if (dot) renderedCounts[dot.attrs["data-o"]] = Number(span.textContent.split("×")[1].trim());
      }
      assert.deepEqual(renderedCounts, tallyCounts, `${file} step ${i} tally`);

      if (step.kind === "facts") {
        assert.equal(mounted.card.firstChild.textContent, "What the panel was told");
      } else if (step.kind === "open" || step.kind === "reply") {
        const whoPiece = byClass(mounted.card, "gv-piece")[0];
        assert.equal(whoPiece.attrs["data-o"], expected[expectedSpeaker] || "");
        assert.equal(byClass(mounted.card, "gv-who-name")[0].textContent, seatNames[expectedSpeaker]);
        assert.equal(byClass(mounted.card, "gv-says")[0].textContent, String(step.turn.says || ""));
        const expectedMove = step.kind === "open" ? "Opens" : MOVE_LABELS[String(step.turn.move)] || "Replies";
        assert.equal(byClass(mounted.card, "gv-move")[0].textContent, expectedMove);
        const turnPick = normalizeOpt(step.turn.pick);
        assert.equal(byClass(mounted.card, "gv-pick").length, turnPick ? 1 : 0);
      } else if (step.kind === "scores") {
        const tbody = mounted.card.find((n) => n.tag === "tbody")[0];
        assert.equal(tbody.children.length, panel.scores.length);
      } else if (step.kind === "verdict") {
        assert.equal(byClass(mounted.card, "gv-big")[0].textContent, `Verdict: ${optionLabels[verdictPick] || String(panel.verdict.pick)}`);
        assert.equal(byClass(mounted.card, "gv-says")[0].textContent, String(panel.verdict.why || ""));
      }
    };

    for (let i = 0; i < steps.length; i++) {
      mounted.api.go(i);
      assertStep(i);
      if (i && !steps[i].turn) assert.deepEqual(mounted.picks(), expectedPicksAt(steps, i - 1));
    }
    // Non-linear backward jumps must restore exact earlier snapshots.
    for (const jump of [Math.floor(steps.length / 2), 1, 0]) {
      mounted.api.go(jump);
      assertStep(jump);
    }

    assert.equal(mounted.chap.children.length, chapters.length);
    mounted.chap.children.forEach((button, c) => {
      button.on.click();
      assertStep(steps.findIndex((s) => s.chap === chapters[c]));
    });
    let current = steps.findIndex((s) => s.chap === chapters[chapters.length - 1]);
    for (const { slug } of panel.seats.slice(0, 8)) {
      const first = steps.findIndex((s) => s.turn?.seat === slug);
      mounted.seatEls[slug].on.click();
      current = first < 0 ? current : first;
      assertStep(current);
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
  const panel = meeting(500);
  const mounted = mountRoom(panel);
  const picks = {};
  const history = [{}];
  panel.opening.forEach(({ seat, pick }, i) => {
    if (/^[a-d]$/i.test(pick)) picks[seat] = pick.toLowerCase();
    history.push({ ...picks });
    mounted.api.go(i + 1);
    assert.deepEqual(mounted.picks(), picks);
    for (const s of panel.seats) assert.equal(mounted.seatEls[s.slug].firstChild.attrs["data-o"], picks[s.slug] || "");
  });
  for (const step of [1, 250, 0, 500]) {
    mounted.api.go(step);
    assert.deepEqual(mounted.picks(), history[step]);
  }
  function walk(n) {
    const data = meeting(n);
    return medianMs(() => {
      const api = room.mount(new Element("root"), data);
      for (let i = 1; i <= n; i++) api.go(i);
    });
  }
  walk(100);
  const large = walk(500);
  assert.ok(large < 50, `500 turns ${large}ms`);
});

test("adversarial 32k inputs stay below 25ms and scale by less than 10x from 8k", () => {
  // Exercise the actual domain/phone matcher from tools/update.mjs directly without the 800-char guard.
  const plainMatcher = (s) => !plainPattern.test(s);
  const cases = [
    [plainMatcher, ["a", "1 - 2 - 3 - x"]],
    [site.clean, ["[", "[▶](", " #a", " ", "\\[", "*"]],
    [site.lessonTags, [" #a", "#a "]], [site.expertName, [" ", "(@"]], [site.strip, ["<"]],
    [(s) => site.roomBlock(s, "room-js"), ['<script id="room-js">']],
    [clean, ["[", "[case](", "[▶](", "[1](", " ", "(", "( ", "1", "*", "\\["]],
    [searchUrl, ["(https://"]], [(s) => searchUrl(s, true), ["(https://"]],
    [stripCode, ["\n```", "`a\n", "`", "x"]], [(s) => [...hrefs(s)], ["[\n", "](", "["]],
    [stripReviewed, ["<!-- reviewed: "]], [missingTab, ["does not have a "]],
    [(s) => refreshCounts(s, "1", "2", "3", "4"), ["1", "1,"]], [renderInitials, ["("]],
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
