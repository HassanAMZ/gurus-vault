#!/usr/bin/env node
// Search, list and add to the vault. Plain Node 18+, no install.
import os from "node:os";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const vault = path.join(root, "vault");
const at = (...p) => path.join(vault, ...p);
// Short paths inside the repo, full paths when a skill runs this from someone's own project.
const show = (file) => { const rel = path.relative(process.cwd(), file); return rel.startsWith("..") ? file : rel; };

const USAGE = `usage:
  node gurus.mjs update [--expert slug] [--limit N] [--since YYYY-MM-DD | --backfill N] [--pause SECONDS] [--dry-run]
  node gurus.mjs doctor
  node gurus.mjs search "<words>" [--expert <slug>] [--type topic|card|video|case] [--limit 10] [--no-index]
  node gurus.mjs search -q "<words>" -q "<more words>" [--expert <slug>] [--type ...] [--limit 10] [--no-index]
  node gurus.mjs seats "<question>" [--limit 7] [--no-index]   experts who talk most about a subject
  node gurus.mjs topic <slug> [--guru <slug> | --section <name> | --full] [--latest]   one subject, short version first
  node gurus.mjs card <slug> [--brief | --section <name>]   one expert
  node gurus.mjs framework "<name>" [--all]   one named framework
  node gurus.mjs read <spec>...            several at once: topic:<slug>[#full|#latest|@<guru>] card:<slug>[#brief] "fw:<name>"
      topic, card and read take --links watch (default), compact (shortest) or full (as in the file)
  node gurus.mjs check <file.md> [--no-index]   are the cited video moments in the vault?
  node gurus.mjs room <panel.json> [--out panel.html]   a page that replays a panel meeting
  node gurus.mjs list [--no-index]         experts
  node gurus.mjs list topics [--paths] [--no-index]  topics
  node gurus.mjs list <slug> [--limit N] [--no-index]  one expert's video notes
  node gurus.mjs add expert <slug> --name "Full Name" [--role "What they teach"] [--team business] [--channel @handle]
  node gurus.mjs add video <slug> <url> --title "Video title" [--date YYYY-MM-DD]`;

const fail = (msg) => { throw new Error(msg); };
const loadExperts = () => JSON.parse(fs.readFileSync(at("experts.json"), "utf8")).experts;

function entries(dir) {
  try { return fs.readdirSync(dir, { withFileTypes: true }); }
  catch (e) { if (e.code === "ENOENT") return []; throw e; }
}

function* walk(dir, type, expert = null) {
  for (const e of entries(at(dir))) {
    const rel = path.join(dir, e.name);
    const owner = type === "card" ? expert ?? e.name.replace(/(-sources)?\.md$/, "")
      : type === "video" || type === "case" ? expert ?? e.name : null;
    if (e.isDirectory()) yield* walk(rel, type, owner);
    else if (e.name.endsWith(".md")) yield { rel, type, expert: owner };
  }
}

function* notes({ type, expert } = {}) {
  for (const kind of ["topic", "card", "video", "case"]) {
    if (type && type !== kind) continue;
    if (expert && (kind === "video" || kind === "case")) {
      yield* walk(path.join(kind + "s", expert), kind, expert);
    } else {
      for (const note of walk(kind + "s", kind))
        if (!expert || !note.expert || expert === note.expert) yield note;
    }
  }
  if ((!type || type === "framework") && fs.existsSync(at("frameworks.md")))
    yield { rel: "frameworks.md", type: "framework", expert: null };
}

const FLAGS = new Set(["all", "brief", "full", "latest", "paths", "no-index"]);
const OPTIONS = {
  search: ["no-index", "expert", "type", "limit"],
  seats: ["no-index", "limit"],
  check: ["no-index"],
  room: ["no-index", "out"],
  topic: ["guru", "section", "full", "latest", "links"],
  card: ["brief", "section", "links"],
  framework: ["all"],
  read: ["latest", "links"],
  list: ["no-index"],
  "list topics": ["no-index", "paths"],
  "list <slug>": ["no-index", "limit"],
  "add expert": ["name", "role", "team", "channel"],
  "add video": ["title", "date"],
};
const KNOWN = new Set(Object.values(OPTIONS).flat());

// An option a command doesn't take is an error. Ignoring it would hide a typo or eat the next word.
function checkOptions([cmd, what], opts) {
  const name = cmd === "add" ? `add ${what}` : cmd !== "list" || !what || what === "experts" ? cmd : what === "topics" ? "list topics" : "list <slug>";
  const takes = Object.hasOwn(OPTIONS, name) ? OPTIONS[name] : null;
  for (const key of Object.keys(opts)) {
    if (takes && !takes.includes(key)) fail(`${name} doesn't take --${key}${takes.length ? ` (it takes ${takes.map((o) => `--${o}`).join(", ")})` : ""}`);
  }
}

function parseArgs(argv) {
  const pos = [], opts = {}, queries = [];
  for (let i = 0; i < argv.length; i++) {
    if (pos[0] === "search" && (/^-q=|^--query=/.test(argv[i]))) fail(`use -q "<words>", not ${argv[i]}`);
    if (pos[0] === "search" && (argv[i] === "-q" || argv[i] === "--query")) {
      if (!argv[i + 1] || /^(--|-q(?:=|$))/.test(argv[i + 1])) fail(`${argv[i]} needs a value`);
      queries.push(argv[++i]);
      continue;
    }
    if (!argv[i].startsWith("--")) { pos.push(argv[i]); continue; }
    const key = argv[i].slice(2);
    if (key.includes("=")) fail(`write --${key.replace("=", " ")}, with a space instead of "="`);
    if (!KNOWN.has(key)) fail(`unknown option --${key}`);
    if (FLAGS.has(key)) { opts[key] = true; continue; }
    if (argv[i + 1] === undefined || argv[i + 1].startsWith("--")) fail(`--${key} needs a value`);
    opts[key] = argv[++i];
  }
  return { pos, opts, queries };
}

const frontmatter = (text) => {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text);
  const out = {};
  for (const line of block ? block[1].split("\n") : []) {
    const m = /^([a-z]+): (.*)$/.exec(line);
    if (!m) continue;
    try { out[m[1]] = m[2].startsWith('"') ? JSON.parse(m[2]) : m[2]; }
    catch { out[m[1]] = m[2].replace(/^"(.*)"$/, "$1"); }
  }
  return { fields: out, lines: block ? block[0].split("\n").length - 1 : 0 };
};

// ---------------------------------------------------------------- search

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// "pricing", "prices" and "price" all match each other.
const stem = (w) => (w.length > 4 ? w.replace(/(ing|es|ed|s|e)$/, "") : w);
const TYPE_WEIGHT = { topic: 4, card: 3, video: 2, case: 1, framework: 1 };

// Markdown removals are ordered: deleting a citation can join two halves
// of a link. Never retry an unterminated destination at its inner openers.
function removeLinks(text, prefix, isCase = false) {
  let out = "", from = 0;
  for (;;) {
    const start = text.indexOf(prefix, from);
    if (start < 0) break;
    const end = text.indexOf(")", start + prefix.length);
    if (end < 0) break;
    out += text.slice(from, start);
    from = end + 1;
    if (isCase) {
      if (text[from] === ",") from++;
      while (from < text.length && /\s/.test(text[from])) from++;
    }
  }
  return out + text.slice(from);
}

function removeMoments(text) {
  const start = /\(?\[[\d:]+\]\(/g;
  let out = "", from = 0, match;
  while ((match = start.exec(text))) {
    const end = text.indexOf(")", start.lastIndex);
    if (end < 0) break;
    // All starts inside this destination share the same first ')'.
    if (end - start.lastIndex < 3 || !text.startsWith(".md) [▶](", end - 3)) {
      start.lastIndex = end + 1;
      continue;
    }
    const play = text.indexOf(")", end + ") [▶](".length);
    if (play < 0) break;
    out += text.slice(from, match.index).trimEnd();
    from = start.lastIndex = play + (text[play + 1] === ")" ? 2 : 1);
  }
  return out + text.slice(from);
}

// Also used by the site. A '[' inside a label is literal, so if the
// first unescaped ']' fails, none of the inner '[' can fare any better.
export function linkText(text) {
  if (!text.includes("[")) return text;
  if (text.includes("[▶](")) text = removeLinks(text, "[▶](");
  const label = /(?:\\.|[^\]\\])*/y;
  let out = "", from = 0, pos = 0;
  while ((pos = text.indexOf("[", pos)) >= 0) {
    label.lastIndex = pos + 1;
    label.test(text);
    const close = label.lastIndex;
    if (close === text.length) break;
    if (!text.startsWith("](", close)) {
      pos = close + 1;
      continue;
    }
    const end = text.indexOf(")", close + 2);
    if (end < 0) break;
    out += text.slice(from, pos) + text.slice(pos + 1, close);
    from = pos = end + 1;
  }
  return out + text.slice(from);
}

function normalizeSpaces(text) {
  // Most vault lines already use single ASCII spaces.
  return /[^\S ]|  /.test(text) ? text.replace(/\s+/g, " ").trim() : text.trim();
}

export function clean(line) {
  if (line.includes("[case](")) line = removeLinks(line, "[case](", true);
  if (line.includes(".md) [▶](")) line = removeMoments(line);
  line = linkText(line);
  if (line.includes("\\")) line = line.replace(/\\([\[\]])/g, "$1");
  if (line.includes("(")) line = line.replace(/\(\s*\)/g, "");
  line = line.replace(/^\s*(?:[-#>]+|\d+\.)\s*/, "");
  if (line.includes("**")) line = line.replace(/\*\*/g, "");
  return normalizeSpaces(line);
}

export function searchUrl(text, trailing = false) {
  // Consume the whole candidate before checking its terminator. Nested
  // openers share that terminator, including when it's missing.
  const url = /\(https?:\/\/[^)\s]+/g;
  const last = trailing ? text.trimEnd().length - 1 : -1;
  let match;
  while ((match = url.exec(text))) {
    if (text[url.lastIndex] === ")" && (!trailing || url.lastIndex === last)) return match[0].slice(1);
  }
}

const newest = (a, b) => a < b ? 1 : a > b ? -1 : 0;
const patterns = (terms) => terms.map((t) => new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(stem(t))}`, "iu"));
const matches = (res, text) => res.reduce((n, r) => n + Number(r.test(text)), 0);

function describe(info, text, lines) {
  const { fields, lines: skip } = frontmatter(text);
  const heading = lines.find((l) => l.startsWith("# "))?.slice(2) || path.basename(info.rel, ".md");
  // A case links to its moment only on the last line.
  const url = fields.url || (info.type === "case" && searchUrl(text, true));
  return { ...info, skip, heading, url, date: fields.date || "", built: fields.built || "" };
}

const ignored = (line) => !line || line.startsWith("# ") || line.startsWith("<!--") || line.startsWith("Source: [")
  || /^\[[^\]]*\]\(\.\.\/\.\.\/cards\//.test(line) || line.startsWith("tags:");

// Cleaning can join fragments such as **pri**cing and [pri](url)cing.
// A raw hit is only a candidate. It might be inside a URL that disappears.
const mayMatch = (line, res) => line.includes("**") || res.some(r => r.test(line))
  || /\(\s*\)|\S\[|\)\S|\[case\]|\[▶\]/.test(line);

function select(pool, limit) {
  pool.sort((a, b) => b.found - a.found || b.score - a.score || newest(a.date, b.date)
    || a.order - b.order || a.line - b.line);
  const perFile = new Map(), seen = new Set(), out = [];
  for (const h of pool) {
    const n = perFile.get(h.note) || 0;
    if (n >= 2 || seen.has(h.shown)) continue;
    perFile.set(h.note, n + 1);
    seen.add(h.shown);
    out.push(h);
    if (out.length >= limit) break;
  }
  return out;
}

function search(words, opts, index, experts) {
  const terms = words.toLowerCase().split(/\s+/).map((w) => w.replace(/[^\p{L}\p{N}'$%-]/gu, "")).filter(Boolean);
  if (!terms.length) fail("nothing to search for");
  const res = patterns(terms), resG = res.map(r => new RegExp(r.source, "giu"));
  const phrase = terms.join(" ");
  const names = new Map(experts.map((e) => [e.slug, e.name]));
  if (opts.expert && !names.has(opts.expert)) fail(`unknown expert "${opts.expert}" (see: node gurus.mjs list)`);
  if (opts.type && !TYPE_WEIGHT[opts.type]) fail("--type is topic, card, video, case or framework");
  const limit = Number(opts.limit || 10);
  if (!Number.isInteger(limit) || limit < 1) fail("--limit is a whole number");

  const hits = [], loose = [];
  function scoreNote(note, order, bonus, visit, collectLoose = true) {
    let best = null;
    visit((line, shown, url) => {
      const found = matches(res, shown);
      if (!found) return;
      const score = TYPE_WEIGHT[note.type] + bonus + (shown.toLowerCase().includes(phrase) ? 6 : 0)
        + Math.min(3, resG.reduce((n, r) => n + (shown.match(r)?.length || 0), 0) - found)
        - (shown.length > 600 ? 2 : 0);
      const hit = { note, order, line, shown, score, found, date: note.date || note.built, url: url || note.url };
      if (found === res.length) hits.push(hit);
      if (!best || found > best.found || (found === best.found && score > best.score)) best = hit;
    });
    if (collectLoose && best && best.found < res.length) loose.push(best);
    if (!best && (!opts.expert || note.expert) && bonus === res.length * 2)
      hits.push({ note, order, line: note.skip + 1, shown: note.heading, score: TYPE_WEIGHT[note.type],
        found: res.length, date: note.date, url: note.url });
  }

  const prefixes = terms.map(t => /^[\p{L}\p{N}]+/u.exec(stem(t))?.[0]);
  if (index && prefixes.every(Boolean)) {
    const punctuated = prefixes.some((p, i) => p !== stem(terms[i]));
    indexedSearch(index, prefixes, punctuated, opts, res, scoreNote, hits, limit);
  } else {
    let order = 0;
    for (const info of notes(opts)) {
      const text = fs.readFileSync(at(info.rel), "utf8");
      if (!res.every(r => r.test(text))) continue;
      const lines = text.split("\n"), note = describe(info, text, lines);
      scoreNote(note, order++, matches(res, note.heading) * 2, emit => {
        for (let i = note.skip; i < lines.length; i++) {
          const line = lines[i];
          if (ignored(line) || (opts.expert && !info.expert && !line.includes(`videos/${opts.expert}/`))) continue;
          if (!mayMatch(line, res)) continue;
          emit(i + 1, clean(line), searchUrl(line));
        }
      });
    }
  }
  const out = select(hits.length ? hits : loose, limit);
  if (!out.length) return "no matches\n";
  return out.map(({ note, shown, url, line }) => {
    const who = names.get(note.expert);
    return `[${note.type}] ${[who, note.heading].filter(Boolean).join(" · ")}\n`
      + `  ${shown.length > 320 ? shown.slice(0, 320) + "…" : shown}\n`
      + (url ? `  ${url}\n` : "") + `  ${show(at(note.rel))}:${line}\n\n`;
  }).join("");
}

// ---------------------------------------------------------------- seats, check

const STOP = new Set("a an the and or of to in on for with my our your is are be do does should would could can i we it this that how what when which who why if at by from as not no vs so than then them they you me us about into more less have has had will was were or yes".split(" "));

// Who has the most to say about a question: counts each expert's lesson lines that share its words.
function seats(question, opts, index) {
  const terms = [...new Set(question.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])].filter((w) => w.length > 2 && !STOP.has(w));
  if (!terms.length) fail("ask with a few real words, e.g. seats \"raise prices or add a cheaper plan\"");
  const res = patterns(terms), need = Math.min(2, res.length);
  const experts = loadExperts(), df = new Int32Array(terms.length);
  const totals = index ? index.array("totals") : new Int32Array(experts.length);
  // Pack only qualifying rows. Use additional words for questions longer than 32 terms.
  const width = Math.ceil(terms.length / 32), rows = [];
  let count = 0;
  if (index) {
    const owners = index.array("owners", Uint16Array);
    count = owners.length;
    const masks = new Uint32Array(count * width), counts = new Uint32Array(count);
    terms.forEach((t, i) => {
      const ids = index.lookup("lessons", stem(t));
      df[i] = ids.size;
      for (const id of ids) {
        masks[id * width + (i >>> 5)] |= 1 << i;
        counts[id]++;
      }
    });
    for (let id = 0; id < count; id++) if (counts[id] >= need) {
      rows.push(owners[id]);
      for (let j = 0; j < width; j++) rows.push(masks[id * width + j]);
    }
  } else {
    const mask = new Uint32Array(width);
    for (const [e, { slug }] of experts.entries()) for (const { rel } of notes({ type: "video", expert: slug })) {
      for (const line of fs.readFileSync(at(rel), "utf8").split("\n")) {
        if (!line.startsWith("- [")) continue;
        totals[e]++; count++;
        if (!mayMatch(line, res)) continue;
        const shown = clean(line);
        mask.fill(0);
        let n = 0;
        for (let i = 0; i < res.length; i++) if (res[i].test(shown)) {
          df[i]++; n++; mask[i >>> 5] |= 1 << i;
        }
        if (n >= need) rows.push(e, ...mask);
      }
    }
  }
  const weight = terms.map((_, i) => Math.log(1 + count / (1 + df[i])));
  const score = new Map();
  for (let j = 0; j < rows.length; j += width + 1) {
    const e = rows[j], s = score.get(e) || { e: experts[e], order: e, points: 0, n: 0 };
    let points = 0;
    for (let i = 0; i < terms.length; i++) if (rows[j + 1 + (i >>> 5)] & (1 << i)) points += weight[i];
    s.points += points; s.n++;
    score.set(e, s);
  }
  for (const [e, s] of score) s.points = s.points / Math.sqrt(totals[e]) * (1 + matches(res, s.e.role));
  // The index sees video directories alphabetically, the scan sees experts.json order.
  const top = [...score.values()].sort((a, b) => b.points - a.points || a.order - b.order).slice(0, Number(opts.limit || 7));
  if (!top.length) return "no expert talks about this; try other words\n";
  return top.map(({ e, n }) => `${e.slug.padEnd(24)} ${String(n).padStart(4)} matching lessons  ${e.name}: ${e.role}\n`).join("");
}

// Every YouTube moment cited in a text must be a moment the vault has a note on.
function check(file, opts) {
  if (!file || !fs.existsSync(file)) fail("give a file to check");
  const links = [...fs.readFileSync(file, "utf8").matchAll(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})([^\s)"'<\]]*)/g)];
  const runCheck = (paths) => {
    const lessons = new Map(), seen = new Set(), out = [];
    let bad = 0;
    for (const [, id, rest] of links) {
      const t = Number(/[?&]t=(\d+)/.exec(rest)?.[1] || 0), key = `${id}@${t}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const note = paths.get(id);
      if (note && !lessons.has(id)) lessons.set(id, fs.readFileSync(at(note), "utf8").split("\n").filter(l => l.startsWith("- [")));
      const line = lessons.get(id)?.find(l => l.includes(t ? `v=${id}&t=${t}s)` : `v=${id})`));
      if (note && (line || !t)) out.push(`ok       ${key}  ${line ? clean(line).slice(0, 160) : "(whole video)"}`);
      else { bad++; out.push(`NOT IN VAULT  ${key}  ${note ? "the video has a note, but not at this moment" : "no note on this video"}`); }
    }
    out.push(`\n${seen.size} cited, ${bad} not in the vault`);
    return { text: out.join("\n") + "\n", bad };
  };
  const emit = ({ text, bad }) => { process.stdout.write(text); if (bad) process.exitCode = 1; };
  if (!links.length) return emit(runCheck(new Map()));
  cached(opts, index => runCheck(index ? new Map(index.json("ids"))
    : new Map([...walk("videos", "video")].map(({ rel }) => [path.basename(rel, ".md"), rel]))), emit);
}

// ---------------------------------------------------------------- room

// Puts a panel meeting into skills/panel/room.html. The text comes from a model, so it goes in as
// JSON data with every character that could end the script block or start a tag escaped.
function room(file, opts) {
  if (!file || !fs.existsSync(file)) fail("give the panel.json to replay");
  let panel;
  try { panel = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { fail(`${show(file)} is not valid JSON: ${e.message}`); }
  if (!panel || typeof panel.question !== "string" || !Array.isArray(panel.seats) || !Array.isArray(panel.opening)) fail("panel.json needs a question, seats and opening (see skills/panel/panel-shape.md)");
  const page = fs.readFileSync(path.join(root, "skills", "panel", "room.html"), "utf8");
  if (page.split("__PANEL_JSON__").length !== 2) fail("skills/panel/room.html has lost its __PANEL_JSON__ marker");
  const json = JSON.stringify(panel).replace(/[<>&\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);
  const out = opts.out || path.join(path.dirname(file), "panel.html");
  fs.writeFileSync(out, page.replace("__PANEL_JSON__", () => json));
  console.log(`wrote ${show(out)}: open it in a browser`);
}

// ---------------------------------------------------------------- topic, card, framework, read

// These print the part of a page an agent needs. The files stay whole for people to read.

const LINKS = ["watch", "compact", "full"];
const LEGEND = "Links: [slug:ID@S], or [ID@S] on a card, = https://www.youtube.com/watch?v=ID&t=Ss. With no @S, leave off &t=Ss. Write the full link in an answer.";
// ([case](…), [12:40](../../videos/<slug>/<ID>.md) [▶](https://www.youtube.com/watch?v=<ID>&t=760s))
const CITE = /\((\[case\]\([^)]*\), )?\[([\d:]+)\]\((?:\.\.\/)+videos\/([\w-]+)\/([\w-]+)\.md\) \[▶\]\((https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})(?:&t=(\d+)s)?)\)\)/g;

// Says each video once instead of twice. The speaker's slug stays, except on their own card, and so does the link to a case.
function shorten(text, links, owner) {
  if (links === "full") return text;
  return text.replace(CITE, (whole, caseLink = "", time, slug, note, url, id, t) => {
    if (note !== id) return whole;
    const who = slug === owner ? "" : slug;
    if (links === "compact") return `${caseLink.replace(", ", " ")}[${who && `${who}:`}${id}${t ? `@${t}` : ""}]`;
    return `(${caseLink}[${who && `${who}, `}${time}](${url}))`;
  });
}

// A Windows checkout may have CRLF line ends.
const unix = (text) => text.replace(/\r\n?/g, "\n");
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const isUpdate = (section) => /^(latest|\w+ \d{4} update)$/i.test(section.name);

function splitPage(text) {
  const [head, ...rest] = text.replace(/^---\n[\s\S]*?\n---\n/, "").split(/^(?=## )/m);
  return {
    // Some pages repeat their title under the intro line.
    head: head.trim().split("\n").filter((l, i) => !i || !l.startsWith("# ")).join("\n").replace(/\n{3,}/g, "\n\n").trim(),
    sections: rest.map((t) => ({ name: t.split("\n", 1)[0].slice(3).trim(), text: t.trim() })),
  };
}

function pickSection(sections, name, where) {
  const want = String(name).toLowerCase();
  const exact = sections.filter((s) => s.name.toLowerCase() === want);
  const found = exact.length ? exact : sections.filter((s) => s.name.toLowerCase().includes(want));
  return found.length ? found : fail(`no "${name}" section in ${where}; it has ${sections.map((s) => s.name).join(", ")}`);
}

const topicFile = (id) => at("topics", `${id}.md`);
const topicFiles = () => [...walk("topics", "topic")].map(({ rel }) => path.relative("topics", rel).split(path.sep).join("/").replace(/\.md$/, ""));
// topics.json saves opening or walking the pages, but the pages decide what exists.
let catalog;
function topicIndex() {
  if (!catalog) {
    const rows = fs.existsSync(at("topics.json")) && JSON.parse(fs.readFileSync(at("topics.json"), "utf8"))?.topics;
    catalog = Array.isArray(rows) ? rows : [];
  }
  return catalog;
}

// Takes pricing, marketing-and-sales/pricing, or a path to the page.
function findTopic(ref) {
  const want = String(ref || "").replace(/^.*topics\//, "").replace(/\.md$/, "").toLowerCase();
  if (!want) fail("give a topic (see: node gurus.mjs list topics)");
  const fits = (id) => id === want || (!want.includes("/") && id.split("/")[1] === want);
  let id = topicIndex().map((t) => `${t.folder}/${t.slug}`).find((i) => fits(i) && fs.existsSync(topicFile(i)));
  const known = id ? [] : topicFiles();
  id ||= known.find(fits);
  if (id) return { slug: id.split("/")[1], file: topicFile(id) };
  const inside = known.filter((k) => k.startsWith(`${want}/`));
  if (inside.length) fail(`"${ref}" is a folder; its topics are ${inside.map((k) => k.split("/")[1]).join(", ")}`);
  const words = want.split("/").pop().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  const near = known.filter((k) => words.some((w) => k.split("/")[1].includes(stem(w)))).slice(0, 5);
  fail(`no topic "${ref}"${near.length ? `; close: ${near.join(", ")}` : ""} (see: node gurus.mjs list topics)`);
}

// One expert's part of a topic: their own heading, or their lines under a shared one such as "Other voices".
// Null when the page has nothing from them.
function guruPart(sections, { slug, name }) {
  const people = name.replace(/ \(.*/, "").split(" and ").map((n) => new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(n)}(?![\\p{L}\\p{N}])`, "u"));
  const views = (sections.find((s) => s.name === "By guru")?.text || "").split(/^(?=### )/m).slice(1).map((v) => v.trim());
  const own = views.filter((v) => people.some((p) => p.test(v.split("\n", 1)[0])));
  if (own.length) return own.join("\n\n");
  const lines = [];
  let parent = "";
  for (const l of sections.flatMap((s) => s.text.split("\n"))) {
    if (l.startsWith("- ")) parent = l;
    if (!l.includes(`videos/${slug}/`)) continue;
    // An indented line makes no sense without the point it sits under.
    if (/^\s/.test(l) && parent && !lines.includes(parent)) lines.push(parent);
    lines.push(l);
  }
  return lines.length ? `### ${name}\n${lines.join("\n")}` : null;
}

function topicPage(ref, opts, links) {
  const { slug, file } = findTopic(ref);
  const raw = fs.readFileSync(file, "utf8");
  if (opts.full && !opts.guru && !opts.section) return shorten(raw.trimEnd(), links);
  const text = unix(raw);
  const { head, sections } = splitPage(text);
  const title = head.split("\n", 1)[0];
  if (opts.guru) {
    const expert = loadExperts().find((e) => e.slug === slugify(opts.guru)) || fail(`unknown expert "${opts.guru}" (see: node gurus.mjs list)`);
    // With --latest the updates get their own heading below, so they don't belong in the first part too.
    const part = guruPart(opts.latest ? sections.filter((s) => !isUpdate(s)) : sections, expert);
    const lines = opts.latest ? sections.filter(isUpdate).flatMap((s) => s.text.split("\n")).filter((l) => l.includes(`videos/${expert.slug}/`)) : [];
    const news = lines.length && `### Latest from ${expert.name}\n${lines.join("\n")}`;
    if (!part && !news) fail(`${slug} has nothing from ${expert.slug}`);
    return shorten([title, part, news].filter(Boolean).join("\n\n"), links);
  }
  if (opts.section) {
    const found = pickSection(sections, opts.section, slug);
    return shorten([title, ...sections.filter((s) => found.includes(s) || (opts.latest && isUpdate(s))).map((s) => s.text)].join("\n\n"), links);
  }
  const { gurus = "", built } = frontmatter(text).fields;
  // The file's own list has people the page never cites and misses some it does. Name everyone --guru can show.
  const all = new Map(loadExperts().map((e) => [e.slug, e]));
  const cited = new Set([...text.matchAll(/\/videos\/([\w-]+)\//g)].map((m) => m[1]));
  const experts = [...new Set([...gurus.replace(/^\[|\]$/g, "").split(", "), ...cited])]
    .filter((g) => all.has(g) && (cited.has(g) || guruPart(sections, all.get(g))));
  // The intro line links every expert's card. Their slugs say the same in a fifth of the space.
  const intro = head.replace(/ · \[(?:\\.|[^\]\\])*\]\(\.\.\/\.\.\/cards\/[\w-]+\.md\)/g, "");
  const from = [built && `Built ${built}`, experts.length && `${experts.length} expert${experts.length === 1 ? "" : "s"}: ${experts.join(", ")}`].filter(Boolean).join(" · ");
  const shown = sections.filter((s) => /^(in short|where they disagree)$/i.test(s.name) || (opts.latest && isUpdate(s)));
  const left = sections.filter((s) => !shown.includes(s));
  const ways = [
    left.some((s) => s.name === "By guru") && "--guru <slug>",
    left.some((s) => s.name === "Cases") && "--section cases",
    left.some(isUpdate) && "--latest",
    "--full",
  ].filter(Boolean);
  const more = left.length && `Not shown: ${left.map((s) => s.name).join(", ")}. Get them with: topic ${slug} ${ways.join(" | ")}`;
  return shorten([intro, from, ...shown.map((s) => s.text), more].filter(Boolean).join("\n\n"), links);
}

const BRIEF = /^(who they are|how they decide|how they talk|they would never say|latest)$/i;

function cardPage(ref, opts, links) {
  const slug = slugify(String(ref || "").replace(/^.*cards\//, "").replace(/\.md$/, ""));
  if (!slug || !fs.existsSync(at("cards", `${slug}.md`))) fail(`no card for "${ref || ""}" (see: node gurus.mjs list)`);
  const raw = fs.readFileSync(at("cards", `${slug}.md`), "utf8");
  if (!opts.brief && !opts.section) return shorten(raw.trimEnd(), links, slug);
  const { head, sections } = splitPage(unix(raw));
  if (opts.section) return shorten([head.split("\n", 1)[0], ...pickSection(sections, opts.section, `the ${slug} card`).map((s) => s.text)].join("\n\n"), links, slug);
  const shown = sections.filter((s) => BRIEF.test(s.name));
  const left = sections.filter((s) => !shown.includes(s));
  const more = left.length && `Not shown: ${left.map((s) => s.name).join(", ")}. Get them with: card ${slug} [--section <name>]`;
  return shorten([head.replace(/ · \[all gurus\]\([^)]*\)/i, ""), ...shown.map((s) => s.text), more].filter(Boolean).join("\n\n"), links, slug);
}

// The exact name wins. Otherwise names that contain the words, most cited first as in the file.
function framework(name, opts) {
  const want = String(name || "").trim().toLowerCase();
  if (!want) fail('give a name, e.g. framework "Value Equation"');
  const file = at("frameworks.md");
  const entries = !fs.existsSync(file) ? [] : unix(fs.readFileSync(file, "utf8")).split(/^<a id="framework-\d+"><\/a>\n/m).slice(1)
    .map((e) => ({ name: e.split("\n", 1)[0].replace(/^#+ /, "").trim(), text: e.trim() }));
  const exact = entries.filter((e) => e.name.toLowerCase() === want);
  if (exact.length && !opts.all) return exact[0].text;
  const words = want.split(/\s+/);
  let found = entries.filter((e) => e.name.toLowerCase().includes(want));
  if (!found.length) found = entries.filter((e) => words.every((w) => e.name.toLowerCase().includes(w)));
  if (!found.length) fail(`no matching framework "${name}"; try: search "${name}"`);
  if (opts.all) return [...exact, ...found.filter((e) => !exact.includes(e))].map((e) => e.text).join("\n\n");
  const others = found.slice(1);
  if (!others.length) return found[0].text;
  return `${found[0].text}\n\n${others.length} more match (--all prints them): ${others.slice(0, 8).map((e) => e.name).join("; ")}${others.length > 8 ? "; …" : ""}`;
}

const linkStyle = (opts) => (opts.links === undefined ? "watch" : LINKS.includes(opts.links) ? opts.links : fail("--links is watch, compact or full"));
const withLegend = (text, links) => (links === "compact" && /\[(?:[\w-]+:)?[\w-]{11}(?:@\d+)?\](?!\()/.test(text) ? `${LEGEND}\n\n${text}` : text);

function readSpec(spec, opts, links) {
  const [, kind, rest] = /^(topic|card|fw|framework):(.+)$/s.exec(spec) || fail('use topic:<slug>, card:<slug> or "fw:<name>"');
  if (kind === "fw" || kind === "framework") return framework(rest, opts);
  const [, ref, mark, extra] = /^([^#@]+)(?:([#@])(.+))?$/.exec(rest) || fail(`can't read "${spec}"`);
  if (kind === "topic") {
    if (mark === "@") return topicPage(ref, { guru: extra, latest: opts.latest }, links);
    if (mark && !["full", "latest"].includes(extra)) fail(`"#${extra}" is not #full or #latest`);
    return topicPage(ref, { full: extra === "full", latest: opts.latest || extra === "latest" }, links);
  }
  if (mark && (mark === "@" || extra !== "brief")) fail(`"${mark}${extra}" is not #brief`);
  return cardPage(ref, { brief: extra === "brief" }, links);
}

// One bad name doesn't lose the rest: it is reported in its place and the command exits 1.
function readMany(specs, opts) {
  if (!specs.length) fail('give one or more of topic:<slug>, card:<slug>, "fw:<name>"');
  const links = linkStyle(opts);
  const bad = [];
  const parts = specs.map((spec) => {
    try { return `=== ${spec} ===\n\n${readSpec(spec, opts, links)}`; }
    catch (e) { bad.push(`${spec}: ${e.message}`); return `=== ${spec} ===\n\nNOT FOUND: ${e.message}`; }
  });
  console.log(withLegend(parts.join("\n\n"), links));
  for (const b of bad) console.error(`gurus: ${b}`);
  if (bad.length) process.exitCode = 1;
}

// ---------------------------------------------------------------- list

function readStart(rel, size, complete) {
  const file = at(rel), fd = fs.openSync(file, "r");
  try {
    const total = fs.fstatSync(fd).size;
    const target = Math.min(size, total);
    const bytes = Buffer.allocUnsafe(target);
    const n = fs.readSync(fd, bytes, 0, target, 0);
    const text = bytes.toString("utf8", 0, n);
    return (n >= total && target === total) || complete.test(text) ? text : fs.readFileSync(file, "utf8");
  } finally { fs.closeSync(fd); }
}

const topicTitle = text => /^# (.*)$/m.exec(text)?.[1] || "";
const videoOrder = (a, b) => newest(String(a.date), String(b.date));
// Titles come from topics.json. Only a page that isn't in it yet has to be opened.
function topicList() {
  const titles = new Map(topicIndex().map((t) => [`${t.folder}/${t.slug}`, t.title]));
  const heading = (id) => /^# (.*)$/m.exec(fs.readFileSync(topicFile(id), "utf8"))?.[1] || "";
  return topicFiles().map((id) => ({ id, title: titles.get(id) ?? heading(id) })).sort((a, b) => (topicFile(a.id) < topicFile(b.id) ? -1 : 1));
}

function list(what, opts, index) {
  const experts = loadExperts(), out = [];
  if (!what || what === "experts") {
    const counts = index?.json("counts");
    for (const e of experts) {
      const [videos, cases] = counts?.[e.slug] ?? ["video", "case"].map(type => [...notes({ type, expert: e.slug })].length);
      out.push(`${e.slug.padEnd(24)} ${String(videos).padStart(4)} videos ${String(cases).padStart(5)} cases  ${e.name}`);
    }
    out.push(`\n${experts.length} experts`);
  } else if (what === "topics") {
    const topics = index ? index.json("topics").map(([rel, title]) => ({
      id: path.relative("topics", rel).split(path.sep).join("/").replace(/\.md$/, ""), title,
    })) : topicList();
    for (const { id, title } of topics) out.push(`${(opts.paths ? id : id.split("/").pop()).padEnd(52)} ${title}`);
    out.push(`\n${topics.length} topics`);
  } else {
    if (!experts.some((e) => e.slug === what)) fail(`unknown expert "${what}" (see: node gurus.mjs list)`);
    const videos = index?.json("videos/" + what) ?? [...notes({ type: "video", expert: what })]
      .map(({ rel }) => ({ rel, ...frontmatter(readStart(rel, 2048, /\n---\n/)).fields })).sort(videoOrder);
    const limit = Number(opts.limit ?? Infinity);
    if (opts.limit !== undefined && (!Number.isInteger(limit) || limit < 1)) fail("--limit is a whole number");
    for (const n of videos.slice(0, limit)) out.push(`${/^\d{8}$/.test(n.date) ? n.date : "undated "}  ${n.title}\n          ${show(at(n.rel))}  ${n.url}`);
    out.push(`\n${limit < videos.length ? `${limit} of ` : ""}${videos.length} video note${videos.length === 1 ? "" : "s"}; card: ${show(at("cards", `${what}.md`))}`);
  }
  return out.join("\n") + "\n";
}

// ---------------------------------------------------------------- local binary index
// The fixed header points at a checksummed directory at EOF. Verify only pages we
// actually use, so a list or a rare prefix never has to read the whole index.
const VERSION = 1, PAGE = 16384, HEADER = 40, STALE_LOCK_MS = 10 * 60 * 1000;
const digest = data => createHash("sha256").update(data).digest();
function cachePath() {
  const dir = fs.realpathSync(os.tmpdir());
  if (dir === root || dir.startsWith(root + path.sep)) fail("temporary directory inside installation");
  const uid = process.getuid ? String(process.getuid()) : "";
  return path.join(dir, `gurus-vault-idx-${digest(uid + "\0" + fs.realpathSync(vault)).toString("hex")}.bin`);
}

function invalidate() {
  try { fs.unlinkSync(cachePath()); } catch { /* optional cache */ }
}

// Track every vault directory and Markdown/metadata file so both structural
// changes and in-place edits invalidate the cache automatically.
function snapshot() {
  const dirs = [""], files = ["experts.json", "topics.json", "frameworks.md"];
  function visit(dir) {
    dirs.push(dir);
    for (const e of entries(at(dir))) {
      if (e.isDirectory()) visit(path.join(dir, e.name));
      else if (e.name.endsWith(".md")) files.push(path.join(dir, e.name));
    }
  }
  for (const dir of ["topics", "cards", "videos", "cases"]) visit(dir);
  return { dirs, files };
}

function fingerprint({ dirs, files }) {
  const stat = rel => fs.statSync(at(rel), { throwIfNoEntry: false });
  return digest(JSON.stringify([VERSION, fs.realpathSync(vault), dirs.map(d => stat(d)?.mtimeMs),
    files.map(f => { const s = stat(f); return [s?.mtimeMs, s?.size]; })])).toString("hex");
}

function writer(fd) {
  const page = Buffer.allocUnsafe(PAGE), hashes = [], sections = {};
  let size = 0, used = 0;
  function write(data) {
    if (fs.writeSync(fd, data) !== data.length) fail("short cache write");
  }
  write(Buffer.alloc(HEADER));
  function flush() {
    const data = page.subarray(0, used);
    hashes.push(digest(data).toString("base64"));
    write(data);
    used = 0;
  }
  function append(data) {
    for (let i = 0; i < data.length;) {
      const n = data.copy(page, used, i);
      i += n; used += n; size += n;
      if (used === PAGE) flush();
      if (size >= 2 ** 32) fail("cache too large");
    }
  }
  function section(key, data) {
    if (size % 4) append(Buffer.alloc(4 - size % 4));
    const buf = ArrayBuffer.isView(data) ? Buffer.from(data.buffer, data.byteOffset, data.byteLength)
      : Buffer.from(JSON.stringify(data));
    sections[key] = [size, buf.length];
    append(buf);
  }
  function records(key) {
    const offsets = [];
    return {
      add(...parts) {
        const id = offsets.push(size) - 1;
        for (const part of parts) append(part);
        return id;
      },
      finish() {
        offsets.push(size);
        section(key, Uint32Array.from(offsets));
      },
    };
  }
  function finish(paths, stamp) {
    if (used) flush();
    const directory = Buffer.from(JSON.stringify({ version: VERSION, vault: fs.realpathSync(vault), paths, stamp, sections, hashes }));
    write(directory);
    const header = Buffer.alloc(HEADER);
    header.write("GURU");
    header.writeUInt32LE(size, 4);
    digest(directory).copy(header, 8);
    if (fs.writeSync(fd, header, 0, HEADER, 0) !== HEADER) fail("short cache header");
  }
  return { section, records, finish };
}

// Match Unicode /iu simple folding, without expanding one character into
// several (e.g. ß into SS), or merging Turkish dotted/dotless I with i.
function fold(text) {
  if (!/[^\x00-\x7f]/.test(text)) return text.toLowerCase();
  return text.replace(/[^\x00-\x7f]/gu, c => {
    if (c === "ı" || c === "İ") return c;
    const upper = c.toUpperCase();
    return upper.length === c.length ? upper.toLowerCase() : c.toLowerCase();
  }).replace(/[A-Z]/g, c => c.toLowerCase());
}

// IDs arrive in walk order. Delta-encode as we go, retaining just one
// growable byte string per unique token, even for very common words.
function vocabulary() {
  const words = new Map();
  function add(text, id) {
    for (const token of text.match(/[\p{L}\p{N}]+/giu) || []) {
      const word = fold(token);
      let entry = words.get(word);
      if (!entry) {
        entry = { last: -1, used: 0, bytes: Buffer.allocUnsafe(8) };
        words.set(word, entry);
      }
      if (entry.last === id) continue;
      let delta = id - Math.max(0, entry.last);
      entry.last = id;
      if (entry.used + 5 > entry.bytes.length) {
        const next = Buffer.allocUnsafe(entry.bytes.length * 2);
        entry.bytes.copy(next);
        entry.bytes = next;
      }
      while (delta >= 128) {
        entry.bytes[entry.used++] = (delta & 127) | 128;
        delta >>>= 7;
      }
      entry.bytes[entry.used++] = delta;
    }
  }
  function save(out, key) {
    const records = out.records(key);
    for (const word of [...words.keys()].sort()) {
      const { bytes, used } = words.get(word);
      records.add(Buffer.from(word + "\0"), bytes.subarray(0, used));
    }
    records.finish();
    words.clear();
  }
  return { add, save };
}

function buildIndex(fd) {
  const paths = snapshot(), stamp = fingerprint(paths), out = writer(fd);
  const experts = loadExperts(), bySlug = new Map(experts.map((e, i) => [e.slug, i]));
  const counts = Object.fromEntries(experts.map(e => [e.slug, [0, 0]]));
  const videos = experts.map(() => []), totals = new Uint32Array(experts.length), owners = [];
  const ids = [], topics = [], files = [];
  const vocabs = { raw: vocabulary(), headings: vocabulary(), lines: vocabulary(), lessons: vocabulary() };
  const store = out.records("store");
  let lineId = 0;
  for (const info of notes()) {
    const { rel, type, expert } = info, e = bySlug.get(expert);
    const text = fs.readFileSync(at(rel), "utf8"), lines = text.split("\n");
    const note = describe(info, text, lines), fileId = files.length;
    vocabs.raw.add(text, fileId);
    vocabs.headings.add(note.heading, fileId);
    if (type === "topic") topics.push([rel, topicTitle(text)]);
    if (type === "case" && e !== undefined) counts[expert][1]++;
    if (type === "video") {
      ids.push([path.basename(rel, ".md"), rel]);
      if (e !== undefined) {
        counts[expert][0]++;
        videos[e].push({ rel, ...frontmatter(text).fields });
      }
    }
    note.start = lineId;
    for (const [i, line] of lines.entries()) {
      const lesson = type === "video" && e !== undefined && line.startsWith("- [");
      const skip = i < note.skip || ignored(line);
      if (skip && !lesson) continue;
      const shown = clean(line);
      if (lesson) {
        vocabs.lessons.add(shown, owners.length);
        owners.push(e);
        totals[e]++;
      }
      if (skip || !shown) continue;
      const cites = !expert && [...line.matchAll(/videos\/([\w-]+)\//g)].map(m => m[1]);
      store.add(Buffer.from(JSON.stringify([i + 1, shown, searchUrl(line), cites])));
      vocabs.lines.add(shown, lineId++);
    }
    note.end = lineId;
    files.push(note);
  }
  store.finish();
  const fileTable = out.records("files");
  for (const note of files) fileTable.add(Buffer.from(JSON.stringify(note)));
  fileTable.finish();
  for (const [key, vocab] of Object.entries(vocabs)) vocab.save(out, key);
  out.section("owners", Uint16Array.from(owners));
  out.section("totals", totals);
  out.section("counts", counts);
  out.section("ids", ids);
  out.section("topics", topics.sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
  for (const [i, e] of experts.entries()) out.section("videos/" + e.slug, videos[i].sort(videoOrder));
  const after = snapshot();
  if (after.dirs.length !== paths.dirs.length || after.files.length !== paths.files.length || stamp !== fingerprint(after))
    fail("vault changed during build");
  out.finish(paths, stamp);
}

function readIndex(fd) {
  function read(pos, n) {
    const buf = Buffer.allocUnsafe(n);
    if (fs.readSync(fd, buf, 0, n, pos) !== n) fail("short cache read");
    return buf;
  }
  const header = read(0, HEADER), size = header.readUInt32LE(4);
  const length = fs.fstatSync(fd).size - HEADER - size;
  if (header.toString("latin1", 0, 4) !== "GURU" || length < 1 || length > 32 * 1024 ** 2) fail("bad cache header");
  const directory = read(HEADER + size, length);
  if (!digest(directory).equals(header.subarray(8))) fail("bad cache directory");
  const { version, vault: location, paths, stamp, sections, hashes } = JSON.parse(directory);
  if (version !== VERSION || location !== fs.realpathSync(vault) || stamp !== fingerprint(paths)) fail("stale cache");

  const pages = new Map();
  function page(i) {
    if (!pages.has(i)) {
      const data = read(HEADER + i * PAGE, Math.min(PAGE, size - i * PAGE));
      if (digest(data).toString("base64") !== hashes[i]) fail("bad cache page");
      pages.set(i, data);
    }
    return pages.get(i);
  }
  function slice(pos, n) {
    if (pos < 0 || n < 0 || pos + n > size) fail("bad cache range");
    if (!n) return Buffer.alloc(0);
    const first = Math.floor(pos / PAGE), last = Math.floor((pos + n - 1) / PAGE);
    if (first === last) return page(first).subarray(pos % PAGE, pos % PAGE + n);
    const data = Buffer.allocUnsafe(n);
    let offset = 0;
    for (let i = first; i <= last; i++) offset += page(i).copy(data, offset, i === first ? pos % PAGE : 0);
    return data;
  }
  function array(key, Type = Uint32Array) {
    const buf = slice(...sections[key]);
    return new Type(buf.buffer, buf.byteOffset, buf.length / Type.BYTES_PER_ELEMENT);
  }
  function record(key, i) {
    const [base, length] = sections[key];
    if (i < 0 || i * 4 + 8 > length) fail("bad record id");
    const buf = slice(base + i * 4, 8);
    const start = buf.readUInt32LE(0);
    return slice(start, buf.readUInt32LE(4) - start);
  }
  const json = (key, id) => JSON.parse(id === undefined ? slice(...sections[key]) : record(key, id));
  const count = key => sections[key][1] / 4 - 1;
  function lookup(key, term) {
    const prefix = fold(term), ids = new Set(), end = count(key);
    let lo = 0, hi = end;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1, buf = record(key, mid);
      if (buf.toString("utf8", 0, buf.indexOf(0)) < prefix) lo = mid + 1;
      else hi = mid;
    }
    for (let i = lo; i < end; i++) {
      const buf = record(key, i), split = buf.indexOf(0);
      if (!buf.toString("utf8", 0, split).startsWith(prefix)) break;
      let id = 0;
      for (let j = split + 1; j < buf.length;) {
        let delta = 0, shift = 0, b;
        do {
          b = buf[j++];
          delta |= (b & 127) << shift;
          shift += 7;
        } while (b & 128);
        ids.add(id += delta);
      }
    }
    return ids;
  }
  return { lookup, count, array, json };
}

function indexedSearch(index, prefixes, punctuated, opts, res, scoreNote, hits, limit) {
  function frequencies(key, table) {
    const counts = new Uint32Array(index.count(table));
    for (const p of prefixes) for (const id of index.lookup(key, p)) counts[id]++;
    return counts;
  }
  const raw = frequencies("raw", "files"), headings = frequencies("headings", "files");
  const lines = frequencies("lines", "store"), candidates = [];
  for (let id = 0; id < raw.length; id++) {
    if (raw[id] !== res.length) continue;
    const note = index.json("files", id);
    if ((opts.type && note.type !== opts.type) || (opts.expert && note.expert && note.expert !== opts.expert)) continue;
    if (punctuated) {
      const text = fs.readFileSync(at(note.rel), "utf8");
      if (!res.every(r => r.test(text))) continue;
    }
    const bonus = 2 * (punctuated ? matches(res, note.heading) : headings[id]);
    candidates.push({ note, id, bonus, bound: TYPE_WEIGHT[note.type] + bonus + 9 });
  }
  candidates.sort((a, b) => b.bound - a.bound);
  // First visit conjunctions and title candidates. A title qualifies only
  // when *none* of the eligible lines matches even one term.
  function visit({ note, id, bonus }, loose) {
    const min = loose || bonus === res.length * 2 ? 1 : res.length;
    scoreNote(note, id, bonus, emit => {
      for (let i = note.start; i < note.end; i++) {
        if (lines[i] < min) continue;
        const [line, shown, url, cites] = index.json("store", i);
        if (opts.expert && !note.expert && !cites.includes(opts.expert)) continue;
        emit(line, shown, url);
      }
    }, min === 1);
  }
  let previous;
  for (const candidate of candidates) {
    if (candidate.bound !== previous && hits.length >= limit) {
      const last = select(hits, limit)[limit - 1];
      if (last && last.score > candidate.bound) break;
    }
    previous = candidate.bound;
    visit(candidate, false);
  }
  if (!hits.length && res.length > 1) for (const candidate of candidates)
    if (candidate.bonus !== res.length * 2) visit(candidate, true);
}

function openBuildLock(lock) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try { return fs.openSync(lock, "wx", 0o600); }
    catch (e) {
      if (e.code !== "EEXIST" || attempt > 0) return -1;
      try {
        const st = fs.lstatSync(lock);
        const owned = !process.getuid || st.uid === process.getuid();
        if (st.isFile() && owned && Date.now() - st.mtimeMs > STALE_LOCK_MS) fs.unlinkSync(lock);
        else return -1;
      } catch { return -1; }
    }
  }
  return -1;
}

function cached(opts, run, emit) {
  if (opts["no-index"] || process.env.GURUS_NO_INDEX === "1" || os.endianness() !== "LE") {
    const out = run(null);
    if (emit) emit(out);
    return out;
  }
  let file, fd, canBuild = true;
  try {
    file = cachePath();
    const existing = fs.lstatSync(file, { throwIfNoEntry: false });
    if (existing) {
      const owned = !process.getuid || existing.uid === process.getuid();
      if (!existing.isFile() || !owned) { canBuild = false; fail("unusable cache path"); }
      fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | (fs.constants.O_NONBLOCK || 0));
      const stat = fs.fstatSync(fd);
      if (!stat.isFile() || (process.getuid && stat.uid !== process.getuid())) { canBuild = false; fail("foreign cache"); }
      const out = run(readIndex(fd));
      if (emit) emit(out);
      return out;
    }
  } catch { /* absent, stale, corrupt or inaccessible: scan the vault */ }
  finally { if (fd !== undefined) fs.closeSync(fd); }

  const result = run(null);
  if (emit) emit(result);
  if (!file || !canBuild) return result;
  const lock = file + ".building.tmp";
  const out = openBuildLock(lock);
  if (out < 0) return result;
  try {
    try { buildIndex(out); } finally { fs.closeSync(out); }
    fs.renameSync(lock, file);
  } catch {
    try { fs.unlinkSync(lock); } catch { /* cache writes are optional */ }
  }
  return result;
}

// ---------------------------------------------------------------- add

function addExpert(slug, opts) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || "")) fail("give a slug of lower-case letters, digits and hyphens, e.g. jane-doe");
  if (!opts.name) fail('--name "Full Name" is required');
  const experts = loadExperts();
  if (experts.some((e) => e.slug === slug) || fs.existsSync(at("cards", `${slug}.md`))) fail(`${slug} already exists`);
  const expert = { slug, name: opts.name, team: opts.team || "business", role: opts.role || "", channels: opts.channel ? [opts.channel] : [] };
  fs.writeFileSync(at("experts.json"), JSON.stringify({ experts: [...experts, expert] }, null, 2) + "\n");
  fs.mkdirSync(at("cards"), { recursive: true });
  fs.writeFileSync(at("cards", `${slug}.md`), `---
guru: ${slug}
channels: [${expert.channels.join(", ")}]
---

# ${expert.name}

${expert.role || "<!-- One line: what they teach. -->"}

## Who they are

<!-- Public facts only, each with a link to the source. -->

## Core beliefs

<!-- One bullet per belief, in your own words, each ending with a timestamped link. -->

## How they decide

## Frameworks

## Look deeper
`);
  const index = at("README.md");
  if (fs.existsSync(index)) {
    const row = `| [${expert.name}](cards/${slug}.md) | ${expert.team[0].toUpperCase()}${expert.team.slice(1)} | ${expert.role} |`;
    const text = fs.readFileSync(index, "utf8");
    fs.writeFileSync(index, text.replace(/\n\n## Topics/, () => `\n${row}\n\n## Topics`));
  }
  invalidate();
  console.log(`added vault/cards/${slug}.md and an entry in vault/experts.json\nnext: node gurus.mjs add video ${slug} <url> --title "..."`);
}

function addVideo(slug, url, opts) {
  const expert = loadExperts().find((e) => e.slug === slug) || fail(`unknown expert "${slug}": add them first`);
  if (!/^https?:\/\/\S+$/.test(url || "")) fail("give the link to the original video");
  if (!opts.title) fail('--title "Video title" is required');
  if (opts.date && !/^\d{4}-\d{2}-\d{2}$/.test(opts.date)) fail("--date is YYYY-MM-DD");
  const youtube = /(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:shorts|live)\/)([\w-]{11})/.exec(url)?.[1];
  const id = youtube || opts.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  if (!id) fail("could not make an id from that link or title");
  const link = youtube ? `https://www.youtube.com/watch?v=${youtube}` : url;
  const file = at("videos", slug, `${id}.md`);
  if (fs.existsSync(file)) fail(`${show(file)} already exists`);
  const date = opts.date ? opts.date.replace(/-/g, "") : "unknown";
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `---
guru: ${slug}
id: ${id}
title: ${JSON.stringify(opts.title)}
date: ${date}
url: ${link}
tags: []
---

# ${opts.title}

[${expert.name}](../../cards/${slug}.md) · video · ${date} · [watch](${link})

<!-- Summary: 2-3 sentences in your own words. -->

## Lessons

<!-- - [12:34](${link}${youtube ? "&t=754s" : ""}) The advice, in your own words. Why: the reason they give. #tag -->

## Quotes

<!-- Optional, at most 3, each under 25 words. -->
`);
  invalidate();
  console.log(`added ${show(file)}: fill in the summary and lessons (see CONTRIBUTING.md)`);
}

async function main() {
  const args = process.argv.slice(2);
  const maintenance = ["update", "doctor"].includes(args[0]);
  const { pos, opts, queries } = parseArgs(maintenance ? args.slice(0, 1) : args);
  const [cmd, ...rest] = pos;
  checkOptions(pos, opts);
  const write = (text) => process.stdout.write(text);
  if (maintenance) await (await import("./tools/update.mjs"))[cmd](args.slice(1));
  else if (cmd === "search") {
    if (queries.length && rest.length) fail("cannot mix positional search words with -q/--query");
    const list = queries.length ? queries : [rest.join(" ")];
    const experts = loadExperts();
    cached(opts, index => list.length === 1
      ? search(list[0], opts, index, experts)
      : list.map(q => `=== ${q} ===\n${search(q, opts, index, experts)}`).join("\n"), write);
  }
  else if (cmd === "seats") cached(opts, index => seats(rest.join(" "), opts, index), write);
  else if (cmd === "check") check(rest[0], opts);
  else if (cmd === "room") room(rest[0], opts);
  // The topic catalog avoids building or validating the full search index.
  else if (cmd === "list" && rest[0] === "topics" && topicIndex().length) write(list(rest[0], opts));
  else if (cmd === "list") cached(opts, index => list(rest[0], opts, index), write);
  else if (cmd === "topic") { const links = linkStyle(opts); console.log(withLegend(topicPage(rest[0], opts, links), links)); }
  else if (cmd === "card") { const links = linkStyle(opts); console.log(withLegend(cardPage(rest[0], opts, links), links)); }
  else if (cmd === "framework") console.log(framework(rest.join(" "), opts));
  else if (cmd === "read") readMany(rest, opts);
  else if (cmd === "add" && rest[0] === "expert") addExpert(rest[1], opts);
  else if (cmd === "add" && rest[0] === "video") addVideo(rest[1], rest[2], opts);
  else { console.error(USAGE); process.exit(2); }
}

// The site imports the Markdown scanner. Only run commands for direct invocations.
if (process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await main(); }
  catch (e) {
    console.error(`gurus: ${e.message}`);
    process.exit(1);
  }
}
