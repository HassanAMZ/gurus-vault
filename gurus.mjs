#!/usr/bin/env node
// Search, list and add to the vault. Plain Node 18+, no install.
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
  node gurus.mjs search "<words>" [--expert <slug>] [--type topic|card|video|case] [--limit 10]
  node gurus.mjs seats "<question>" [--limit 7]   experts who talk most about a subject
  node gurus.mjs check <file.md>           are the cited video moments in the vault?
  node gurus.mjs room <panel.json> [--out panel.html]   a page that replays a panel meeting
  node gurus.mjs list                      experts
  node gurus.mjs list topics               topics
  node gurus.mjs list <slug>               one expert's video notes
  node gurus.mjs add expert <slug> --name "Full Name" [--role "What they teach"] [--team business] [--channel @handle]
  node gurus.mjs add video <slug> <url> --title "Video title" [--date YYYY-MM-DD]`;

const fail = (msg) => { throw new Error(msg); };
const loadExperts = () => JSON.parse(fs.readFileSync(at("experts.json"), "utf8")).experts;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".md") ? [path.join(dir, e.name)] : []);
}

function parseArgs(argv) {
  const pos = [], opts = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith("--")) { pos.push(argv[i]); continue; }
    const key = argv[i].slice(2);
    if (argv[i + 1] === undefined || argv[i + 1].startsWith("--")) fail(`--${key} needs a value`);
    opts[key] = argv[++i];
  }
  return { pos, opts };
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

function fileInfo(file) {
  const [top, expert] = path.relative(vault, file).split(path.sep);
  if (top === "videos") return { type: "video", expert };
  if (top === "cases") return { type: "case", expert };
  if (top === "cards") return { type: "card", expert: expert.replace(/(-sources)?\.md$/, "") };
  if (top === "topics") return { type: "topic", expert: null };
  return { type: "framework", expert: null };
}

const clean = (line) => line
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

function search(words, opts) {
  const terms = words.toLowerCase().split(/\s+/).map((w) => w.replace(/[^\p{L}\p{N}'$%-]/gu, "")).filter(Boolean);
  if (!terms.length) fail("nothing to search for");
  const res = terms.map((t) => new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(stem(t))}`, "iu"));
  const phrase = terms.join(" ");
  const experts = loadExperts();
  const names = new Map(experts.map((e) => [e.slug, e.name]));
  if (opts.expert && !names.has(opts.expert)) fail(`unknown expert "${opts.expert}" (see: node gurus.mjs list)`);
  if (opts.type && !TYPE_WEIGHT[opts.type]) fail("--type is topic, card, video, case or framework");

  const files = [...walk(at("topics")), ...walk(at("cards")), ...walk(at("videos")), ...walk(at("cases")), at("frameworks.md")];
  const hits = [], loose = [];
  for (const file of files) {
    if (!fs.existsSync(file)) continue;
    const info = fileInfo(file);
    if (opts.type && info.type !== opts.type) continue;
    // --expert keeps that expert's own notes, plus lines in shared topic pages that cite them.
    if (opts.expert && info.expert && info.expert !== opts.expert) continue;
    const text = fs.readFileSync(file, "utf8");
    if (!res.every((r) => r.test(text))) continue;
    const { fields, lines: skip } = frontmatter(text);
    const lines = text.split("\n");
    const heading = lines.find((l) => l.startsWith("# "))?.slice(2) || path.basename(file, ".md");
    // A case links to its moment only on the last line.
    const link = fields.url || (info.type === "case" && /\((https?:\/\/[^)\s]+)\)\s*$/.exec(text)?.[1]);
    let best = null;
    for (let i = skip; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("# ") || line.startsWith("<!--") || line.startsWith("Source: [") || /^\[[^\]]*\]\(\.\.\/\.\.\/cards\//.test(line) || line.startsWith("tags:")) continue;
      if (opts.expert && !info.expert && !line.includes(`videos/${opts.expert}/`)) continue;
      const shown = clean(line);
      const found = res.filter((r) => r.test(shown)).length;
      if (!found) continue;
      const score = TYPE_WEIGHT[info.type]
        + (shown.toLowerCase().includes(phrase) ? 6 : 0)
        + res.filter((r) => r.test(heading)).length * 2
        + Math.min(3, res.reduce((n, r) => n + (shown.match(new RegExp(r.source, "giu"))?.length || 0), 0) - found)
        - (shown.length > 600 ? 2 : 0);
      const hit = { file, info, line: i + 1, raw: line, shown, heading, score, found, date: fields.date || fields.built || "", url: link };
      if (found === res.length) hits.push(hit);
      if (!best || hit.found > best.found || (hit.found === best.found && hit.score > best.score)) best = hit;
    }
    if (best && best.found < res.length) loose.push(best);
    // A note whose title matches but whose lines do not (yet) still counts.
    if (!best && (!opts.expert || info.expert) && res.every((r) => r.test(heading))) {
      hits.push({ file, info, line: skip + 1, raw: "", shown: heading, heading, score: TYPE_WEIGHT[info.type], found: res.length, date: fields.date || "", url: link });
    }
  }
  // Fall back to "all words somewhere in the note" when no single line has them all.
  const pool = hits.length ? hits : loose;
  pool.sort((a, b) => b.found - a.found || b.score - a.score || b.date.localeCompare(a.date));
  const perFile = new Map(), seen = new Set(), out = [];
  const limit = Number(opts.limit || 10);
  if (!Number.isInteger(limit) || limit < 1) fail("--limit is a whole number");
  for (const h of pool) {
    const n = perFile.get(h.file) || 0;
    if (n >= 2 || seen.has(h.shown)) continue;
    perFile.set(h.file, n + 1);
    seen.add(h.shown);
    out.push(h);
    if (out.length >= limit) break;
  }
  if (!out.length) return console.log("no matches");
  for (const h of out) {
    const rel = show(h.file);
    const who = names.get(h.info.expert);
    const url = /\((https?:\/\/[^)\s]+)\)/.exec(h.raw)?.[1] || h.url;
    console.log(`[${h.info.type}] ${[who, h.heading].filter(Boolean).join(" · ")}`);
    console.log(`  ${h.shown.length > 320 ? `${h.shown.slice(0, 320)}…` : h.shown}`);
    if (url) console.log(`  ${url}`);
    console.log(`  ${rel}:${h.line}\n`);
  }
}

// ---------------------------------------------------------------- seats, check

const STOP = new Set("a an the and or of to in on for with my our your is are be do does should would could can i we it this that how what when which who why if at by from as not no vs so than then them they you me us about into more less have has had will was were or yes".split(" "));

// Who has the most to say about a question: counts each expert's lesson lines that share its words.
function seats(question, opts) {
  const terms = [...new Set(question.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])].filter((w) => w.length > 2 && !STOP.has(w));
  if (!terms.length) fail("ask with a few real words, e.g. seats \"raise prices or add a cheaper plan\"");
  const res = terms.map((t) => new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(stem(t))}`, "iu"));
  const need = Math.min(2, res.length);
  const lines = [];
  for (const e of loadExperts()) for (const f of walk(at("videos", e.slug))) for (const l of fs.readFileSync(f, "utf8").split("\n")) if (l.startsWith("- [")) lines.push([e, clean(l)]);
  // A word every expert uses says little about who knows the subject, so rare words count more.
  const found = lines.map(([e, l]) => [e, l, res.map((r) => r.test(l))]);
  const weight = res.map((_, i) => Math.log(1 + lines.length / (1 + found.filter((x) => x[2][i]).length)));
  const score = new Map();
  for (const [e, , hit] of found) {
    if (hit.filter(Boolean).length < need) continue;
    const s = score.get(e.slug) || { e, points: 0, n: 0 };
    s.points += hit.reduce((sum, h, i) => sum + (h ? weight[i] : 0), 0); s.n++;
    score.set(e.slug, s);
  }
  // Someone with 500 videos matches everything a little. Divide by how much they say, and add weight when it is their field.
  const total = new Map();
  for (const [e] of lines) total.set(e.slug, (total.get(e.slug) || 0) + 1);
  for (const s of score.values()) s.points = s.points / Math.sqrt(total.get(s.e.slug)) * (1 + res.filter((r) => r.test(s.e.role)).length);
  const top = [...score.values()].sort((a, b) => b.points - a.points).slice(0, Number(opts.limit || 7));
  if (!top.length) return console.log("no expert talks about this; try other words");
  for (const { e, n } of top) console.log(`${e.slug.padEnd(24)} ${String(n).padStart(4)} matching lessons  ${e.name}: ${e.role}`);
}

// Every YouTube moment cited in a text must be a moment the vault has a note on.
function check(file) {
  if (!file || !fs.existsSync(file)) fail("give a file to check");
  const notes = new Map(walk(at("videos")).map((f) => [path.basename(f, ".md"), f]));
  const seen = new Set();
  let bad = 0;
  for (const [, id, rest] of fs.readFileSync(file, "utf8").matchAll(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})([^\s)"'<\]]*)/g)) {
    const t = Number(/[?&]t=(\d+)/.exec(rest)?.[1] || 0), key = `${id}@${t}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const note = notes.get(id);
    const line = note && fs.readFileSync(note, "utf8").split("\n").find((l) => l.startsWith("- [") && l.includes(t ? `v=${id}&t=${t}s)` : `v=${id})`));
    if (note && (line || !t)) console.log(`ok       ${key}  ${line ? clean(line).slice(0, 160) : "(whole video)"}`);
    else { bad++; console.log(`NOT IN VAULT  ${key}  ${note ? "the video has a note, but not at this moment" : "no note on this video"}`); }
  }
  console.log(`\n${seen.size} cited, ${bad} not in the vault`);
  if (bad) process.exitCode = 1;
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

// ---------------------------------------------------------------- list

const count = (dir) => walk(dir).length;

function list(what) {
  const experts = loadExperts();
  if (!what || what === "experts") {
    for (const e of experts) console.log(`${e.slug.padEnd(24)} ${String(count(at("videos", e.slug))).padStart(4)} videos ${String(count(at("cases", e.slug))).padStart(5)} cases  ${e.name}`);
    console.log(`\n${experts.length} experts`);
  } else if (what === "topics") {
    const files = walk(at("topics")).sort();
    for (const f of files) console.log(`${path.basename(f, ".md").padEnd(52)} ${/^# (.*)$/m.exec(fs.readFileSync(f, "utf8"))?.[1] || ""}`);
    console.log(`\n${files.length} topics`);
  } else {
    if (!experts.some((e) => e.slug === what)) fail(`unknown expert "${what}" (see: node gurus.mjs list)`);
    const notes = walk(at("videos", what))
      .map((f) => ({ f, ...frontmatter(fs.readFileSync(f, "utf8")).fields }))
      .sort((a, b) => String(b.date).localeCompare(String(a.date)));
    for (const n of notes) console.log(`${/^\d{8}$/.test(n.date) ? n.date : "undated "}  ${n.title}\n          ${show(n.f)}  ${n.url}`);
    console.log(`\n${notes.length} video note${notes.length === 1 ? "" : "s"}; card: ${show(at("cards", `${what}.md`))}`);
  }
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
  console.log(`added ${show(file)}: fill in the summary and lessons (see CONTRIBUTING.md)`);
}

try {
  const args = process.argv.slice(2);
  const maintenance = ["update", "doctor"].includes(args[0]);
  const { pos, opts } = parseArgs(maintenance ? args.slice(0, 1) : args);
  const [cmd, ...rest] = pos;
  if (maintenance) await (await import("./tools/update.mjs"))[cmd](args.slice(1));
  else if (cmd === "search") search(rest.join(" "), opts);
  else if (cmd === "seats") seats(rest.join(" "), opts);
  else if (cmd === "check") check(rest[0]);
  else if (cmd === "room") room(rest[0], opts);
  else if (cmd === "list") list(rest[0]);
  else if (cmd === "add" && rest[0] === "expert") addExpert(rest[1], opts);
  else if (cmd === "add" && rest[0] === "video") addVideo(rest[1], rest[2], opts);
  else { console.error(USAGE); process.exit(2); }
} catch (e) {
  console.error(`gurus: ${e.message}`);
  process.exit(1);
}
