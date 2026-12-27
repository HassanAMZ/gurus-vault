#!/usr/bin/env node
// Builds the landing page into site/dist. Plain Node 18+, nothing to install.
// Counts, names, skills, the panel replay and the search index all come from
// the repo above this folder, so the page stays true as the vault grows.
import os from "node:os";
import { createHash, randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(here, "..");
const dist = path.join(here, "dist");
// Never leave a previous deployment's homepage pointing to a partial build.
fs.rmSync(path.join(dist, "index.html"), { force: true });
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

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const num = (n) => n.toLocaleString("en-US");
// JSON that is safe inside a <script> block.
const safeJson = (v) => JSON.stringify(v).replace(/[<>&\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);

// ------------------------------------------------------------ the vault

const vault = path.join(repo, "vault"), out = path.join(dist, "search");
const template = read(here, "src", "index.html"), js = read(here, "src", "site.js");
const presets = [...template.matchAll(/data-q="([^"]+)"/g)].map((m) => m[1]);
const shared = /\/\/ Begin shared search\.([\s\S]*?)\/\/ End of shared search\./.exec(js)?.[1];
if (!shared) throw new Error("Missing shared search in site.js");
// Only evaluate the local, DOM-free source, never template or vault data.
const { createSearch, stem } = Function('"use strict";\n' + shared + '\nreturn { createSearch, stem };')();
const CHUNK = 12;
const experts = JSON.parse(read(vault, "experts.json")).experts;
const skills = [...read(repo, "README.md").matchAll(/^\| `([a-z-]+)` \| (.+?) \|$/gm)].map(([, name, use]) => ({ name, use }));
if (!skills.length) throw new Error("no skills table found in README.md");

const hash = (s) => createHash("sha256").update(s).digest("hex");
const cacheFile = path.join(os.tmpdir(), `gurus-site-${hash(JSON.stringify([fs.realpathSync(repo), process.getuid?.() ?? ""]))}.json`);
const cleanBuild = process.argv.includes("--clean") || process.env.GURUS_CLEAN === "1";
const metaFile = path.join(out, "meta.json");
const stamp = (file) => {
  const st = fs.statSync(file);
  return [st.size, st.mtimeMs, st.ctimeMs];
};
const inputs = hash(JSON.stringify([shared, presets, ...["vault/experts.json", "vault/topics.json", "README.md", "site/build.mjs"].map((f) => stamp(path.join(repo, f)))]));
function readCache() {
  const { O_RDONLY, O_NOFOLLOW, O_NONBLOCK } = fs.constants;
  const fd = fs.openSync(cacheFile, O_RDONLY | O_NOFOLLOW | (O_NONBLOCK || 0));
  try {
    const st = fs.fstatSync(fd);
    if (!st.isFile() || (process.getuid && st.uid !== process.getuid())) return;
    return JSON.parse(fs.readFileSync(fd, "utf8"));
  } finally { fs.closeSync(fd); }
}
function validIndex({ counts, perExpert, search }) {
  const valid = (n) => Number.isSafeInteger(n) && n >= 0;
  return ["videos", "experts", "withVideos", "topics", "cases", "skills", "lessons"].every((k) => valid(counts[k]))
    && perExpert.every(([slug, n]) => typeof slug === "string" && valid(n))
    && [search.shards, search.chunks, search.bytes, search.biggest, search.meta.n].every(valid)
    && /^\/search\/[0-9a-f]{12}$/.test(search.meta.base);
}
function cachedIndex() {
  if (cleanBuild) return;
  try {
    const cache = readCache();
    if (cache?.inputs !== inputs || cache.fingerprint !== hash(read(metaFile)) || !validIndex(cache.index)) return;
    // Directory stamps catch adds/removals. In-place edits only change the
    // file stamp. Check those too, without reading or tokenizing any notes.
    for (const [file, size, mtime, ctime] of cache.stamps) {
      const st = fs.statSync(repo + file);
      if (st.size !== size || st.mtimeMs !== mtime || st.ctimeMs !== ctime) return;
    }
    return cache.index;
  } catch { /* Missing or incomplete cache/output: rebuild. */ }
}

const tagTail = /((?:\s#[a-z0-9-]+)+)\s*$/i;
function clean(line) {
  if (line.includes("](")) line = line.replace(/\[▶\]\([^)]*\)/g, "").replace(/\[((?:\\.|[^\]\\])*)\]\([^)]*\)/g, "$1");
  if (line.includes("\\")) line = line.replace(/\\([\[\]])/g, "$1");
  if (line.includes("*")) line = line.replace(/\*\*?/g, "");
  return /\s\s|[^\S ]/.test(line) ? line.replace(/\s+/g, " ").trim() : line.trim();
}
function frontmatter(text) {
  const fields = Object.create(null);
  const end = text.indexOf("\n---\n", 4);
  for (let i = 4; i < end;) {
    const next = text.indexOf("\n", i), line = text.slice(i, next), colon = line.indexOf(": ");
    if (colon > 0) fields[line.slice(0, colon)] = line.slice(colon + 2).trim();
    i = next + 1;
  }
  return fields;
}
const unquote = (s) => { try { return s.startsWith('"') ? JSON.parse(s) : s; } catch { return s.replace(/^"|"$/g, ""); } };
const lesson = /^- \[[\d:]+\]\((https?:\/\/[^)\s]+)\) (.+)$/;
const problemRe = /^\*\*Problem:\*\* (.+)$/m, adviceRe = /^\*\*Advice[^*]*\*\* (.+)$/m;
const titleRe = /^# (.+)$/m, timeRe = /[?&]t=(\d+)s\)\s*$/m;
function record(stamps, file) {
  stamps.push([file.slice(repo.length), ...stamp(file)]);
}
function parseVault(stamps) {
  function walk(dir) {
    record(stamps, dir);
    const files = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) files.push(...walk(file));
      else if (entry.name.endsWith(".md")) files.push(file);
    }
    return files;
  }
  function note(file) {
    record(stamps, file);
    return fs.readFileSync(file, "utf8");
  }
  const videoFiles = walk(path.join(vault, "videos")), caseFiles = walk(path.join(vault, "cases"));
  const topics = walk(path.join(vault, "topics")).length;
  const slugIndex = new Map(experts.map((e, i) => [e.slug, i]));
  const perExpert = new Map(), videos = new Map(), docs = [];
  for (const file of videoFiles) {
    const text = note(file), head = frontmatter(text), slug = path.basename(path.dirname(file));
    perExpert.set(slug, (perExpert.get(slug) || 0) + 1);
    const id = path.basename(file, ".md");
    const video = { id, e: slugIndex.get(slug), title: unquote(head.title || ""), date: head.date || "", url: head.url || "", high: head.value === "high" };
    videos.set(id, video);
    for (let i = 0; i < text.length;) {
      let end = text.indexOf("\n", i);
      if (end < 0) end = text.length;
      const m = text.startsWith("- [", i) && lesson.exec(text.slice(i, end));
      i = end + 1;
      if (!m) continue;
      const tail = m[2].includes("#") && tagTail.exec(m[2]);
      const x = clean(tail ? m[2].slice(0, tail.index) : m[2]);
      docs.push({ video, t: Number(/[?&]t=(\d+)/.exec(m[1])?.[1] || 0), x, tags: tail ? tail[1].replace(/#/g, "") : "", k: 0 });
    }
  }
  const lessons = docs.length;
  for (const file of caseFiles) {
    const text = note(file), head = frontmatter(text), video = videos.get(head.video);
    const problem = problemRe.exec(text)?.[1], advice = adviceRe.exec(text)?.[1];
    if (!video || !problem || !advice) continue;
    const x = clean(`${titleRe.exec(text)?.[1]}. ${problem} Advice: ${advice}`).replace(tagTail, "").trim();
    docs.push({ video, t: Number(timeRe.exec(text)?.[1] || 0), x, tags: (head.tags || "").replace(/[\[\],]/g, " "), k: 1 });
  }
  docs.sort((a, b) => Number(b.video.high) - Number(a.video.high) || b.video.date.localeCompare(a.video.date) || a.video.id.localeCompare(b.video.id) || a.t - b.t);
  const counts = { videos: videoFiles.length, experts: experts.length, withVideos: perExpert.size, topics, cases: caseFiles.length, skills: skills.length, lessons };
  return { docs, counts, perExpert: [...perExpert] };
}

// ------------------------------------------------------------ search index
function postings(docs) {
  const posting = new Map(), raw = new Map();
  for (let i = 0; i < docs.length; i++) {
    const d = docs[i], text = (d.x + " " + d.tags).toLowerCase();
    let start = 0;
    for (let j = 0; j <= text.length; j++) {
      const c = text.charCodeAt(j);
      if ((c >= 97 && c <= 122) || (c >= 48 && c <= 57)) continue;
      const len = j - start;
      if (len >= 2 && len <= 24) {
        const word = text.slice(start, j);
        let ids = raw.get(word);
        if (ids === undefined) {
          const key = stem(word);
          ids = key ? posting.get(key) || [] : null;
          if (ids) posting.set(key, ids);
          raw.set(word, ids);
        }
        if (ids && ids[ids.length - 1] !== i) ids.push(i);
      }
      start = j + 1;
    }
  }
  return posting;
}

function group(map, key, value) {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(value);
}
function write(bytes, n) {
  while (n >= 128) { bytes.push((n & 127) | 128); n >>>= 7; }
  bytes.push(n);
}
function encode(entries) {
  const bytes = [];
  write(bytes, entries.length);
  for (const [word, ids] of entries) {
    write(bytes, word.length);
    for (let i = 0; i < word.length; i++) bytes.push(word.charCodeAt(i));
    write(bytes, ids.length);
    let last = 0;
    for (const id of ids) { write(bytes, id - last); last = id; }
  }
  return Buffer.from(bytes);
}

function encodeExperts(ex) {
  const bytes = [];
  for (let i = 0; i < ex.length;) {
    const start = i, who = ex[i++];
    while (i < ex.length && ex[i] === who) i++;
    bytes.push(who);
    write(bytes, i - start);
  }
  return Buffer.from(bytes);
}

// Two flags per alphanumeric pair (has its own shard, has sub-shards).
// Only split pairs need 36 more flags, one per possible third character.
function routes(keys, split) {
  const words = new Set(keys), prefixes = new Set(split);
  const bytes = Buffer.alloc(Math.ceil((36 * 36 * 2 + 36 * split.length) / 8));
  let bit = 0;
  function flag(on) {
    if (on) bytes[bit >> 3] |= 1 << (bit & 7);
    bit++;
  }
  for (let i = 0; i < 36 * 36; i++) {
    const pair = i.toString(36).padStart(2, "0");
    flag(words.has(pair));
    flag(prefixes.has(pair));
    if (prefixes.has(pair)) {
      for (let j = 0; j < 36; j++) flag(words.has(pair + j.toString(36)));
    }
  }
  return bytes.toString("base64");
}

function prune(dir, keep) {
  for (const file of fs.readdirSync(dir)) {
    if (!keep.has(file)) fs.rmSync(path.join(dir, file), { recursive: true, force: true });
  }
}
function buildSearch(docs, stamps) {
  const buckets = new Map(), shards = new Map(), split = [];
  for (const entry of postings(docs)) {
    if (entry[1].length <= docs.length / 5) group(buckets, entry[0].slice(0, 2), entry);
  }
  for (const [prefix, entries] of buckets) {
    // Preserve the old JSON object's enumeration order for numeric stems.
    const ordered = Object.entries(Object.fromEntries(entries));
    const bin = ordered.reduce((n, [, ids]) => n + ids.length, 0) <= 1200 && encode(ordered);
    if (bin && bin.length <= 4096) shards.set(prefix, bin);
    else {
      split.push(prefix);
      const sub = new Map();
      for (const entry of ordered) group(sub, entry[0].slice(0, 3), entry);
      for (const [key, list] of sub) shards.set(key, encode(list));
    }
  }
  const keys = [...shards.keys()].sort();
  split.sort();
  const meta = {
    n: docs.length, experts: experts.map((e) => e.name.replace(/\s*\(@[^)]*\)/, "")),
    routes: routes(keys, split),
  };
  const assets = new Map();
  let biggest = 0;
  for (const key of keys) {
    const body = shards.get(key);
    biggest = Math.max(biggest, body.length);
    assets.set("w/_" + key + ".bin", body);
  }
  const ex = Uint8Array.from(docs, (d) => {
    if (d.video.e == null || d.video.e > 255) throw new Error("Invalid expert index for " + d.video.id);
    return d.video.e;
  });
  assets.set("ex.bin", encodeExperts(ex));
  const chunks = Math.ceil(docs.length / CHUNK);
  for (let i = 0; i < chunks; i++) {
    const part = docs.slice(i * CHUNK, (i + 1) * CHUNK), v = {};
    for (const d of part) v[d.video.id] ??= [d.video.e, d.video.title, d.video.date, ...(/youtube\.com\/watch/.test(d.video.url) ? [] : [d.video.url])];
    const body = JSON.stringify({ v, d: part.map((d) => [d.video.id, d.t, d.x.length > 420 ? `${d.x.slice(0, 420)}…` : d.x, d.k]) });
    assets.set("c/" + i + ".json", body);
  }
  const engine = createSearch(meta, CHUNK), chips = {};
  for (const query of presets) {
    const terms = engine.terms(query);
    const ranked = engine.rank(terms, terms.map((t) => shards.get(engine.key(t))));
    const parts = new Map(engine.chunks(ranked.ids, ex).map((i) => [i, JSON.parse(assets.get("c/" + i + ".json"))]));
    chips[query] = engine.select(query, ranked, parts);
  }
  assets.set("chips.json", JSON.stringify(chips));

  // Include the format and every payload in the URL so even cached responses
  // from an older deployment cannot be interpreted with the new document IDs.
  const digest = createHash("sha256").update(JSON.stringify({ format: 2, chunk: CHUNK, meta }));
  let bytes = 0;
  for (const [name, body] of assets) {
    const size = Buffer.byteLength(body);
    digest.update(JSON.stringify([name, size])).update(body);
    bytes += size;
  }
  const version = digest.digest("hex").slice(0, 12), dir = path.join(out, version);
  meta.base = "/search/" + version;
  const w = path.join(dir, "w"), c = path.join(dir, "c");
  fs.mkdirSync(w, { recursive: true });
  fs.mkdirSync(c, { recursive: true });
  for (const [name, body] of assets) {
    const file = path.join(dir, name);
    fs.writeFileSync(file, body);
    record(stamps, file);
  }
  prune(c, new Set(Array.from({ length: chunks }, (_, i) => i + ".json")));
  prune(w, new Set(keys.map((k) => "_" + k + ".bin")));
  prune(dir, new Set(["c", "w", "ex.bin", "chips.json"]));
  fs.writeFileSync(metaFile, JSON.stringify({ ...meta, words: keys.join(" "), split: split.join(" ") }));
  prune(out, new Set([version, "meta.json"]));
  for (const file of [out, dir, w, c, metaFile]) record(stamps, file);
  return { meta, shards: shards.size, chunks, bytes, biggest };
}

function buildIndex() {
  const stamps = [], { docs, counts, perExpert } = parseVault(stamps);
  const index = { counts, perExpert, search: buildSearch(docs, stamps) };
  const tmp = cacheFile + "." + randomUUID();
  let created = false;
  try {
    const fd = fs.openSync(tmp, "wx", 0o600);
    created = true;
    try {
      fs.writeFileSync(fd, JSON.stringify({ inputs, fingerprint: hash(read(metaFile)), stamps, index }));
    } finally { fs.closeSync(fd); }
    fs.renameSync(tmp, cacheFile);
  } catch (e) {
    if (created) fs.rmSync(tmp, { force: true });
    console.warn("Skipping site cache:", e.message);
  }
  return index;
}

function syncPublic(src, dest, keep = new Set()) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name), to = path.join(dest, entry.name);
    keep.add(entry.name);
    const prev = fs.lstatSync(to, { throwIfNoEntry: false });
    if (prev && (prev.isSymbolicLink() || prev.isDirectory() !== entry.isDirectory())) fs.rmSync(to, { recursive: true });
    if (entry.isDirectory()) syncPublic(from, to);
    else {
      const st = fs.statSync(from);
      if (!cleanBuild && prev?.isFile() && prev.size === st.size && Math.abs(prev.mtimeMs - st.mtimeMs) < 0.001) continue;
      fs.copyFileSync(from, to);
      fs.utimesSync(to, st.atimeMs / 1000, st.mtimeMs / 1000);
    }
  }
  prune(dest, keep);
}
syncPublic(path.join(here, "public"), dist, new Set(["search", "index.html", "llms.txt", "robots.txt", "sitemap.xml"]));
const cached = cachedIndex();
const index = cached || buildIndex();
const { counts, search } = index;
const perExpert = new Map(index.perExpert);

// ------------------------------------------------------------ the page

const roomFile = read(repo, "skills", "panel", "room.html");
const block = (id) => new RegExp(`<(style|script) id="${id}">([\\s\\S]*?)</\\1>`).exec(roomFile)?.[2] ?? (() => { throw new Error(`room.html has no #${id}`); })();
const panels = Object.fromEntries(EXAMPLES.map(([slug]) => [slug, JSON.parse(read(repo, "examples", `${slug}.json`))]));

const expertsHtml = FIELDS.map(([team, label]) => {
  const people = experts.filter((e) => e.team === team);
  if (!people.length) return "";
  return `<div class="field"><h3>${esc(label)}</h3><ul>${people.map((e) =>
    `<li><span>${esc(e.name.replace(/\s*\(@[^)]*\)/, ""))}</span><span class="n">${perExpert.get(e.slug) ? num(perExpert.get(e.slug)) : "profile only"}</span></li>`).join("")}</ul></div>`;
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
const strip = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const description = `Notes on ${vars.videos} public videos by ${vars.withVideos} marketing, sales, design, search and AI experts, inside Claude Code or Codex. Every answer links to the exact second it was said. Free and open source.`;
const ld = [
  { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Gurus Vault", url: SITE, applicationCategory: "BusinessApplication", operatingSystem: "macOS, Windows, Linux", description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, license: "https://opensource.org/license/mit", codeRepository: REPO,
    publisher: { "@type": "Organization", name: "Crisper", url: "https://crisper.io" } },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: fill(f.q), acceptedAnswer: { "@type": "Answer", text: strip(fill(f.a)) } })) },
];
// Phones get the upright cut. The film loads only when someone presses play.
const videoHtml = `<section class="wrap" id="film" aria-labelledby="video-h"><div class="board tone-mesh video-board"><h2 id="video-h" class="h2">See it work in 48 seconds</h2><div class="window film"><video controls playsinline preload="none" poster="/film/gurus-vault-poster.jpg" aria-label="Gurus Vault explainer, 48 seconds, with captions"><source media="(max-width: 640px)" src="/film/gurus-vault-phone.mp4" type="video/mp4"><source src="/film/gurus-vault.mp4" type="video/mp4"><track kind="captions" src="/film/gurus-vault.vtt" srclang="en" label="English" default></video><script>if (matchMedia("(max-width: 640px)").matches) document.currentScript.previousElementSibling.poster = "/film/gurus-vault-poster-phone.jpg";</script></div><p class="film-more"><a href="${POST}">Read the guide: how to get marketing advice in Claude Code you can check</a></p></div></section>`;

const html = fill(template, {
  description: esc(description), css: read(here, "src", "site.css"), roomCss: block("room-css"), roomJs: block("room-js"),
  js, searchMeta: safeJson(search.meta), panels: safeJson(panels), ld: safeJson(ld), expertsHtml, skillsHtml, pickerHtml, faqHtml,
  transcript, videoHtml, chunk: String(CHUNK), setupJson: safeJson(SETUP),
});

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
if (cached) console.log("reused search index");
console.log(`built site/dist: ${counts.videos} videos, ${counts.experts} experts, ${counts.topics} subjects, ${counts.cases} cases, ${counts.lessons} lessons`);
console.log(`index.html ${(html.length / 1024).toFixed(0)} KB; search: ${search.chunks} note files, ${search.shards} word files, ${(search.bytes / 1e6).toFixed(1)} MB in all, biggest word file ${(search.biggest / 1024).toFixed(0)} KB`);
