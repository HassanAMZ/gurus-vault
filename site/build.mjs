#!/usr/bin/env node
// Builds the landing page into site/dist. Plain Node 18+, nothing to install.
// Counts, names, skills, the panel replay and the search index all come from
// the repo above this folder, so the page stays true as the vault grows.
import { linkText } from "../gurus.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import os from "node:os";
import { createHash } from "node:crypto";
import { deflateRawSync } from "node:zlib";
import { isMainThread, parentPort, Worker } from "node:worker_threads";
import { STOP, stem, scorer, matching, termsFor, chunksFor, selectRows } from "./src/site.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(here, "..");
const dist = path.resolve(process.env.GURUS_SITE_DIST || path.join(here, "dist"));
function contains(parent, child) {
  const rel = path.relative(parent, child);
  return !path.isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + path.sep);
}

// Resolve symlinked ancestors even when the output directory doesn't exist yet.
function canonical(dir) {
  if (fs.existsSync(dir)) return fs.realpathSync(dir);
  return path.join(canonical(path.dirname(dir)), path.basename(dir));
}

if (isMainThread) {
  const target = canonical(dist);
  const sources = ["public", "src"].map(dir => canonical(path.join(here, dir)));
  if (contains(target, here) || contains(target, repo) ||
      sources.some(src => contains(target, src) || contains(src, target))) {
    throw new Error("Unsafe site output directory: " + dist);
  }
  // Never recursively wipe an unrelated directory on a mistyped override.
  if (process.env.GURUS_SITE_DIST && fs.existsSync(dist)) {
    const outputs = new Set(["index.html", "robots.txt", "sitemap.xml", "llms.txt", "search", ...fs.readdirSync(path.join(here, "public"))]);
    if (fs.readdirSync(dist).some(name => !outputs.has(name))) throw new Error("Unexpected files in " + dist);
  }
  fs.rmSync(dist, { recursive: true, force: true });
}
const read = (...p) => fs.readFileSync(path.join(...p), "utf8");

const SITE = "https://gurus-vault.crisper.io";
const POST = "https://crisper.io/blog/mcp/marketing-advice-claude-code";
const REPO = "https://github.com/HassanAMZ/gurus-vault";
const SETUP = `Set up ${REPO} for me, then show me what it can do for my business.`;
const EXAMPLES = [
  ["raise-prices", "Raise the price?"],
  ["first-sales-hire", "Hire a salesperson?"],
  ["niche-down", "Pick one niche?"],
];
const FIELDS = [
  ["business", "Business and sales"], ["copy", "Copy and email"], ["paid", "Ads"], ["social", "Content"],
  ["design", "Design"], ["search", "Search"], ["ai", "AI engineering"],
];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".md") ? [path.join(dir, e.name)] : []);
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const num = (n) => n.toLocaleString("en-US");
// JSON that is safe inside a <script> block.
const safeJson = (v) => JSON.stringify(v).replace(/[<>&\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);

// ------------------------------------------------------------ the vault

const experts = JSON.parse(read(repo, "vault", "experts.json")).experts;
const skills = [...read(repo, "README.md").matchAll(/^\| `([a-z-]+)` \| (.+?) \|$/gm)].map(([, name, use]) => ({ name, use }));
if (!skills.length) throw new Error("no skills table found in README.md");

// Same cleaning as gurus.mjs, with all emphasis and trailing tags hidden.
// Each tag consumes exactly one separator. Two spaces stop the suffix.
function tagStart(text, end, boundary = 0) {
  let start = end;
  while (start > boundary) {
    let i = start;
    while (i && /[a-z0-9-]/i.test(text[i - 1])) i--;
    if (i === start || i < 2 || text[i - 1] !== "#" || !/\s/.test(text[i - 2])) break;
    start = i - 2;
  }
  return start;
}

function lessonTags(text) {
  if (!text.includes("#")) return "";
  const end = text.trimEnd().length;
  return text.slice(tagStart(text, end), end).replace(/#/g, "");
}

function clean(line) {
  const text = linkText(line);
  // Skip ordinary single spaces. Stars between spaces disappear before
  // tag removal, so " #a * #b" has two separators and keeps #a.
  const token = /\\([\[\]])|\*+| [\s*]+|[^\S ][\s*]*/g;
  let out = "", from = 0, boundary = 0, match;
  while ((match = token.exec(text))) {
    out += text.slice(from, match.index);
    from = token.lastIndex;
    if (match[1]) out += match[1];
    else if (match[0][0] !== "*") {
      if (from < text.length && /\s/.test(match[0].slice(1))) boundary = out.length;
      out += " ";
    }
  }
  out = (out + text.slice(from)).trimEnd();
  if (out.includes("#")) out = out.slice(0, tagStart(out, out.length, boundary));
  return out.trim();
}

function expertName(name) {
  const start = name.indexOf("(@");
  if (start < 0) return name;
  const end = name.indexOf(")", start + 2);
  return end < 0 ? name : name.slice(0, start).trimEnd() + name.slice(end + 1);
}

function stripHtml(html) {
  let out = "", from = 0, pos = 0;
  while ((pos = html.indexOf("<", pos)) >= 0) {
    const end = html.indexOf(">", pos + 1);
    if (end < 0) break;
    if (end > pos + 1) {
      out += html.slice(from, pos);
      from = end + 1;
    }
    pos = end + 1;
  }
  return out + html.slice(from);
}

function roomBlock(html, id) {
  let first = Infinity, body;
  for (const tag of ["script", "style"]) {
    const open = `<${tag} id="${id}">`;
    const start = html.indexOf(open);
    if (start < 0 || start > first) continue;
    const end = html.indexOf(`</${tag}>`, start + open.length);
    if (end >= 0) {
      first = start;
      body = html.slice(start + open.length, end);
    }
  }
  return body;
}

const field = (text, key) => new RegExp(`^${key}: (.*)$`, "m").exec(text)?.[1]?.trim() || "";
const unquote = (s) => { try { return s.startsWith('"') ? JSON.parse(s) : s; } catch { return s.replace(/^"|"$/g, ""); } };

const CHUNK = 12;

const slugIndex = new Map(experts.map((e, i) => [e.slug, i]));

// Send a local vocabulary and a flat stream of term numbers back to the
// parent. Cloning a million strings between isolates costs more than parsing.
function parse({ videos, cases }) {
  const notes = [], metadata = [], vocab = new Map(), tokens = new Map(STOP.map(w => [w, -1])), terms = [];
  const seen = [];
  function note(video, t, x, tags, k) {
    for (const w of (x + " " + tags).toLowerCase().match(/[a-z0-9]+/g) || []) {
      if (w.length < 2 || w.length > 24) continue;
      let index = tokens.get(w);
      if (index === undefined) {
        const s = stem(w);
        if (!vocab.has(s)) vocab.set(s, vocab.size);
        index = vocab.get(s);
        tokens.set(w, index);
      }
      if (index < 0 || seen[index] === notes.length) continue;
      seen[index] = notes.length;
      terms.push(index);
    }
    notes.push({ video, t, x, k, end: terms.length });
  }
  for (const file of videos) {
    const text = read(file), id = path.basename(file, ".md");
    const head = text.slice(0, text.indexOf("\n---\n", 4) + 1);
    const e = slugIndex.get(path.basename(path.dirname(file)));
    if (e == null || e > 255) throw new Error("Invalid expert for " + file);
    metadata.push({ id, e, title: unquote(field(head, "title")), date: field(head, "date"), url: field(head, "url"), high: field(head, "value") === "high" });
    for (const line of text.split("\n")) {
      const m = /^- \[[\d:]+\]\((https?:\/\/[^)\s]+)\) (.+)$/.exec(line);
      if (m) note(id, Number(/[?&]t=(\d+)/.exec(m[1])?.[1] || 0), clean(m[2]),
        lessonTags(m[2]), 0);
    }
  }
  for (const file of cases) {
    const text = read(file);
    const problem = /^\*\*Problem:\*\* (.+)$/m.exec(text)?.[1], advice = /^\*\*Advice[^*]*\*\* (.+)$/m.exec(text)?.[1];
    const title = /^# (.+)$/m.exec(text)?.[1];
    if (problem && advice) note(field(text, "video"), Number(/[?&]t=(\d+)s\)\s*$/m.exec(text)?.[1] || 0),
      clean(`${title}. ${problem} Advice: ${advice}`), field(text, "tags").replace(/[\[\],]/g, " "), 1);
  }
  return { metadata, notes, vocab: [...vocab.keys()], terms: Uint32Array.from(terms) };
}

const row = d => [d.video.id, d.t, d.x.length > 420 ? d.x.slice(0, 420) + "…" : d.x, d.k];
const info = v => [v.e, v.title, v.date, ...(/youtube\.com\/watch/.test(v.url) ? [] : [v.url])];

function compressDocs(docs) {
  const chunks = [];
  for (let i = 0; i < docs.length; i += CHUNK) {
    const part = docs.slice(i, i + CHUNK), v = Object.create(null);
    for (const d of part) v[d.video.id] ??= info(d.video);
    chunks.push(deflateRawSync(JSON.stringify({ v, d: part.map(row) }), { level: 6, memLevel: 6 }));
  }
  return chunks;
}

function compressWords(blocks) {
  return blocks.map(b => deflateRawSync(b, { level: 9, windowBits: 10 }));
}

function put(bytes, n) {
  while (n >= 128) { bytes.push((n & 127) | 128); n >>>= 7; }
  bytes.push(n);
}

// Each block is a sequence of [ASCII length, word, original order, count,
// delta IDs]. The uncompressed threshold targets about 12 KiB on disk.
function encode(words) {
  const blocks = [], first = [];
  let bytes = [];
  for (const [word, ids, order] of words) {
    if (bytes.length >= 15200) { blocks.push(Buffer.from(bytes)); bytes = []; }
    if (!bytes.length) first.push(word);
    bytes.push(word.length);
    for (let i = 0; i < word.length; i++) bytes.push(word.charCodeAt(i));
    put(bytes, order);
    put(bytes, ids.length);
    let last = 0;
    for (const id of ids) { put(bytes, id - last); last = id; }
  }
  if (bytes.length) blocks.push(Buffer.from(bytes));
  return { first, blocks };
}

function auxiliary(docs, chunks, words) {
  const bytes = [];
  const ex = Uint8Array.from(docs, d => d.video.e);
  for (let i = 0, end; i < docs.length; i = end) {
    const e = ex[i];
    for (end = i + 1; end < docs.length && ex[end] === e; end++);
    bytes.push(e);
    put(bytes, end - i);
  }
  for (const chunk of chunks) put(bytes, chunk.length);
  const rank = scorer(docs.length), presets = {};
  for (const [, q] of read(here, "src", "index.html").matchAll(/data-q="([^"]+)"/g)) {
    const terms = termsFor(q);
    const { ids, total, need } = rank(terms, terms.map(t => matching(words, t)));
    const selected = chunksFor(ids, ex, CHUNK);
    const rows = selectRows(q, ids, id => selected.includes(Math.floor(id / CHUNK)) && [row(docs[id]), info(docs[id].video)]);
    presets[q] = { total, need, rows };
  }
  return deflateRawSync(Buffer.concat([Buffer.from(bytes), Buffer.from(JSON.stringify(presets))]), { level: 9 });
}

function split(items, i, count, unit = 1) {
  const at = j => Math.ceil(items.length / unit * j / count) * unit;
  return items.slice(at(i), at(i + 1));
}

async function buildSearch(videoFiles, caseFiles) {
  const defaultWorkers = Math.min(4, Math.max(1, (os.availableParallelism?.() ?? os.cpus().length) - 1));
  const requestedWorkers = Number(process.env.GURUS_BUILD_WORKERS);
  const workers = Number.isInteger(requestedWorkers) && requestedWorkers > 0
    ? Math.min(requestedWorkers, defaultWorkers)
    : defaultWorkers;
  const pool = [];
  function run(fn, data) {
    if (!pool.length) return [fn(data(0, 1))];
    return Promise.all(pool.map((worker, i) => new Promise((resolve, reject) => {
      worker.once("error", reject);
      worker.once("message", value => { worker.off("error", reject); resolve(value); });
      worker.postMessage({ job: fn.name, data: data(i, pool.length) });
    })));
  }
  try {
    if (videoFiles.length + caseFiles.length >= 200 && workers > 1) {
      for (let i = 0; i < workers; i++) pool.push(new Worker(new URL(import.meta.url)));
    }
    const parts = await run(parse, (i, n) => ({ videos: split(videoFiles, i, n), cases: split(caseFiles, i, n) }));
    const videos = new Map(), posting = new Map(), docs = [];
    for (const part of parts) for (const v of part.metadata) videos.set(v.id, v);
    let lessons = 0;
    for (const part of parts) {
      const lists = part.vocab.map(word => {
        if (!posting.has(word)) posting.set(word, [word, [], -1]);
        return posting.get(word);
      });
      let start = 0;
      for (const d of part.notes) {
        d.video = videos.get(d.video);
        if (d.video) {
          docs.push({ video: d.video, t: d.t, x: d.x, k: d.k, lists, terms: part.terms, start, end: d.end });
          if (!d.k) lessons++;
        }
        start = d.end;
      }
    }
    docs.sort((a, b) => Number(b.video.high) - Number(a.video.high) || b.video.date.localeCompare(a.video.date)
      || a.video.id.localeCompare(b.video.id) || a.t - b.t || a.k - b.k);
    // Start deflating rows while the parent assembles the inverted index.
    const compressed = run(compressDocs, (i, n) => split(docs, i, n, CHUNK).map(({ video, t, x, k }) => ({ video, t, x, k })));
    const byOrder = Object.create(null);
    for (let id = 0; id < docs.length; id++) {
      const d = docs[id];
      for (let j = d.start; j < d.end; j++) {
        const entry = d.lists[d.terms[j]];
        if (!entry[1].length) byOrder[entry[0]] = entry;
        entry[1].push(id);
      }
    }
    // As in the old JSON shards, Object.values puts integer keys first.
    const words = Object.values(byOrder).filter(([, ids]) => ids.length <= docs.length / 5);
    words.forEach((entry, i) => { entry[2] = i; });
    words.sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    const { first, blocks } = encode(words);
    const chunks = (await compressed).flat();
    const spans = (await run(compressWords, (i, n) => split(blocks, i, n))).flat();
    const aux = auxiliary(docs, chunks, words);
    const files = { postings: Buffer.concat(spans), docs: Buffer.concat(chunks), aux };
    const hash = createHash("sha256").update(String(CHUNK));
    for (const bytes of Object.values(files)) hash.update(bytes);
    const h = hash.digest("hex").slice(0, 12), dir = path.join(dist, "search", h);
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, bytes] of Object.entries(files)) fs.writeFileSync(path.join(dir, name + ".bin"), bytes);
    const pb = first.map((word, i) => [word, spans[i].length]);
    const ex = experts.map(e => expertName(e.name));
    return { lessons, search: { h, n: docs.length, ex, pb, aux: aux.length } };
  } finally {
    await Promise.all(pool.map(worker => worker.terminate()));
  }
}

if (!isMainThread) {
  const jobs = { parse, compressDocs, compressWords };
  parentPort.on("message", ({ job, data }) => {
    const result = jobs[job](data);
    parentPort.postMessage(result, result.terms ? [result.terms.buffer] : []);
  });
} else {
  await main();
}

async function main() {
  const videoFiles = walk(path.join(repo, "vault", "videos"));
  const caseFiles = walk(path.join(repo, "vault", "cases"));
  const topicCount = walk(path.join(repo, "vault", "topics")).length;
  const perExpert = new Map();
  for (const file of videoFiles) {
    const slug = path.basename(path.dirname(file));
    perExpert.set(slug, (perExpert.get(slug) || 0) + 1);
  }
  const { lessons, search } = await buildSearch(videoFiles, caseFiles);
  const counts = { videos: videoFiles.length, experts: experts.length, withVideos: perExpert.size, topics: topicCount, cases: caseFiles.length, skills: skills.length, lessons };

  // ------------------------------------------------------------ the page

  const roomFile = read(repo, "skills", "panel", "room.html");
  const block = (id) => roomBlock(roomFile, id) ?? (() => { throw new Error(`room.html has no #${id}`); })();
  const panels = Object.fromEntries(EXAMPLES.map(([slug]) => [slug, JSON.parse(read(repo, "examples", `${slug}.json`))]));

  const expertsHtml = FIELDS.map(([team, label]) => {
    const people = experts.filter((e) => e.team === team);
    if (!people.length) return "";
    return `<div class="field"><h3>${esc(label)}</h3><ul>${people.map((e) =>
      `<li><span>${esc(expertName(e.name))}</span><span class="n">${perExpert.get(e.slug) ? num(perExpert.get(e.slug)) : "profile only"}</span></li>`).join("")}</ul></div>`;
  }).join("");
  const unlisted = experts.filter((e) => !FIELDS.some(([t]) => t === e.team));
  if (unlisted.length) throw new Error(`no field heading for team "${unlisted[0].team}": add it to FIELDS in site/build.mjs`);

  const skillsHtml = skills.map((s) => `<li><code>/gurus:${esc(s.name)}</code><span>${esc(s.use)}</span></li>`).join("");
  const pickerHtml = EXAMPLES.map(([slug, label], i) =>
    `<button type="button" role="radio" aria-checked="${i === 0}" data-panel="${slug}">${esc(label)}</button>`).join("");
  const first = panels[EXAMPLES[0][0]];
  const transcript = `<p><strong>${esc(first.question)}</strong></p><ol>${first.opening.map((o) =>
    `<li>${esc(first.seats.find((s) => s.slug === o.seat)?.name || o.seat)}: ${esc(o.says)}</li>`).join("")}</ol><p>Verdict: ${esc(first.options.find((o) => o.id === first.verdict.pick)?.label || "")}. ${esc(first.verdict.why)}</p>`;

  const faq = JSON.parse(read(here, "src", "faq.json"));
  const fill = (s, extra = {}) => s.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    const v = { ...vars, ...extra }[k];
    if (v === undefined) throw new Error(`unknown {{${k}}}`);
    return v;
  });
  const vars = {
    videos: num(counts.videos), experts: num(counts.experts), withVideos: num(counts.withVideos), topics: num(counts.topics), cases: num(counts.cases),
    skills: num(counts.skills), lessons: num(counts.lessons), others: num(counts.experts - 3),
    site: SITE, repo: REPO, setup: esc(SETUP), year: String(new Date().getFullYear()),
  };
  const faqHtml = faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><h3>${esc(fill(f.q))}</h3></summary><p>${fill(f.a)}</p></details>`).join("");
  const strip = (html) => stripHtml(html).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const description = `Notes on ${vars.videos} public videos by ${vars.withVideos} marketing, sales, design, search and AI experts, inside Claude Code or Codex. Every answer links to the exact second it was said. Free and open source.`;
  const ld = [
    { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Gurus Vault", url: SITE, applicationCategory: "BusinessApplication", operatingSystem: "macOS, Windows, Linux", description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, license: "https://opensource.org/license/mit", codeRepository: REPO,
      publisher: { "@type": "Organization", name: "Crisper", url: "https://crisper.io" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: fill(f.q), acceptedAnswer: { "@type": "Answer", text: strip(fill(f.a)) } })) },
  ];
  // Phones get the upright cut. The film loads only when someone presses play, and
  // its one poster and its captions only when it is near the screen.
  // AV1 comes first, at under a third of the size. The codecs text lets a browser
  // that cannot play it skip to the H.264 file, and must match the file, which
  // media.test.mjs checks. /film is cached for good: a new cut needs a new name.
  // Encoded with ffmpeg -c:v libsvtav1 -preset 4 -crf 58 (54 for the phone) -g 120
  // -pix_fmt yuv420p -c:a aac -b:a 56k -ac 1 -movflags +faststart, then the sdtp
  // box renamed to "free" (the test says why).
  const filmSources = [
    `<source media="(max-width: 640px)" src="/film/gurus-vault-phone.v2.av1.mp4" type='video/mp4; codecs="av01.0.05M.08, mp4a.40.2"'>`,
    `<source media="(max-width: 640px)" src="/film/gurus-vault-phone.mp4" type="video/mp4">`,
    `<source src="/film/gurus-vault.v2.av1.mp4" type='video/mp4; codecs="av01.0.08M.08, mp4a.40.2"'>`,
    `<source src="/film/gurus-vault.mp4" type="video/mp4">`,
  ].join("");
  const videoHtml = `<section class="wrap" id="film" aria-labelledby="video-h"><div class="board tone-mesh video-board"><h2 id="video-h" class="h2">See it work in 48 seconds</h2><div class="window film"><video controls playsinline preload="none" data-poster="/film/gurus-vault-poster.v2.webp" data-poster-phone="/film/gurus-vault-poster-phone.v2.webp" data-track="/film/gurus-vault.vtt" aria-label="Gurus Vault explainer, 48 seconds, with captions">${filmSources}</video><script>(function (v) {
  var io;
  function load() {
    if (!v.dataset.track) return;
    if (io) io.disconnect();
    var t = document.createElement("track");
    t.kind = "captions"; t.src = v.dataset.track; t.srclang = "en"; t.label = "English"; t.default = true;
    // The browser may have picked the cut before a resize, so the poster follows its pick.
    var phone = v.currentSrc ? v.currentSrc.includes("/gurus-vault-phone.") : matchMedia("(max-width: 640px)").matches;
    v.poster = phone ? v.dataset.posterPhone : v.dataset.poster;
    v.appendChild(t);
    v.removeAttribute("data-track");
  }
  ["play", "focus", "pointerenter"].forEach(function (e) { v.addEventListener(e, load, { once: true }); });
  if (!("IntersectionObserver" in window)) return load();
  io = new IntersectionObserver(function (seen) { if (seen.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "400px 0px" });
  io.observe(v);
})(document.currentScript.previousElementSibling);</script><noscript><style>.film video[data-poster] { display: none; }</style><video controls playsinline preload="none" poster="/film/gurus-vault-poster.v2.webp" aria-label="Gurus Vault explainer, 48 seconds, with captions">${filmSources}<track kind="captions" src="/film/gurus-vault.vtt" srclang="en" label="English" default></video></noscript></div><p class="film-more"><a href="${POST}">Read the guide: how to get marketing advice in Claude Code you can check</a></p></div></section>`;

  const html = fill(read(here, "src", "index.html"), {
    description: esc(description), css: read(here, "src", "site.css"), roomCss: block("room-css"), roomJs: block("room-js"),
    js: read(here, "src", "site.js"), panels: safeJson(panels), ld: safeJson(ld), expertsHtml, skillsHtml, pickerHtml, faqHtml,
    transcript, videoHtml, search: safeJson(search), chunk: String(CHUNK), setupJson: safeJson(SETUP),
  });

  fs.cpSync(path.join(here, "public"), dist, { recursive: true });
  // The same facts as the page, in plain text for AI assistants.
  fs.writeFileSync(path.join(dist, "llms.txt"), [
    "# Gurus Vault", "", `> ${description}`, "",
    "A free, open-source plugin for Claude Code and Codex, made by [Crisper](https://crisper.io). The people named here have not reviewed or endorsed it and have no link to it. The notes are AI-written summaries of their public videos and can be wrong, so each point links to its moment in the video.", "",
    "## Set it up", "", "Paste this into Claude Code, Codex or another coding agent:", "", `    ${SETUP}`, "",
    "Or in a terminal, for Claude Code:", "", "    claude plugin marketplace add HassanAMZ/gurus-vault && claude plugin install gurus@gurus-vault", "",
    "For Codex:", "", "    codex plugin marketplace add HassanAMZ/gurus-vault && codex plugin add gurus@gurus-vault", "",
    "## Skills", "", ...skills.map((k) => `- \`/gurus:${k.name}\`: ${k.use}`), "",
    "## Experts", "", ...FIELDS.map(([key, label]) => [label, experts.filter((e) => e.field === key || e.team === key).map((e) => e.name)]).filter(([, names]) => names.length).map(([label, names]) => `- ${label}: ${names.join(", ")}`), "",
    "## Questions", "", ...faq.flatMap((f) => [`**${fill(f.q)}**`, strip(fill(f.a)), ""]),
    "## Links", "", `- [Page](${SITE}/)`, `- [Repo](${REPO}): every note, by expert and by subject`, `- [All experts and subjects](${REPO}/blob/main/vault/README.md)`, `- [Guide: how to get marketing advice in Claude Code you can check](${POST})`, "",
  ].join("\n"));
  fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}/</loc></url></urlset>\n`);
  fs.writeFileSync(path.join(dist, "index.html"), html);
  console.log(`built ${dist}: ${counts.videos} videos, ${counts.experts} experts, ${counts.topics} subjects, ${counts.cases} cases, ${counts.lessons} lessons, ${search.pb.length} posting blocks`);
}
