#!/usr/bin/env node
// Builds the landing page into site/dist. Plain Node 18+, nothing to install.
// Counts, names, skills, the panel replay and the search index all come from
// the repo above this folder, so the page stays true as the vault grows.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(here, "..");
const dist = path.join(here, "dist");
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
const videoFiles = walk(path.join(repo, "vault", "videos"));
const caseFiles = walk(path.join(repo, "vault", "cases"));
const topicCount = walk(path.join(repo, "vault", "topics")).length;
const skills = [...read(repo, "README.md").matchAll(/^\| `([a-z-]+)` \| (.+?) \|$/gm)].map(([, name, use]) => ({ name, use }));
if (!skills.length) throw new Error("no skills table found in README.md");

// Same cleaning as gurus.mjs: links become their text.
const clean = (line) => line
  .replace(/\[▶\]\([^)]*\)/g, "")
  .replace(/\[((?:\\.|[^\]\\])*)\]\([^)]*\)/g, "$1")
  .replace(/\\([\[\]])/g, "$1")
  .replace(/\*\*?/g, "")
  .replace(/(\s#[a-z0-9-]+)+\s*$/i, "")
  .replace(/\s+/g, " ")
  .trim();
const field = (text, key) => new RegExp(`^${key}: (.*)$`, "m").exec(text)?.[1]?.trim() || "";
const unquote = (s) => { try { return s.startsWith('"') ? JSON.parse(s) : s; } catch { return s.replace(/^"|"$/g, ""); } };

const slugIndex = new Map(experts.map((e, i) => [e.slug, i]));
const perExpert = new Map();
const videos = new Map();
const docs = [];
for (const file of videoFiles) {
  const text = fs.readFileSync(file, "utf8");
  const slug = path.basename(path.dirname(file));
  perExpert.set(slug, (perExpert.get(slug) || 0) + 1);
  const id = path.basename(file, ".md");
  const head = text.slice(0, text.indexOf("\n---\n", 4) + 1);
  const video = { id, e: slugIndex.get(slug), title: unquote(field(head, "title")), date: field(head, "date"), url: field(head, "url"), high: field(head, "value") === "high" };
  videos.set(id, video);
  for (const line of text.split("\n")) {
    const m = /^- \[[\d:]+\]\((https?:\/\/[^)\s]+)\) (.+)$/.exec(line);
    if (!m) continue;
    docs.push({ video, t: Number(/[?&]t=(\d+)/.exec(m[1])?.[1] || 0), x: clean(m[2]), tags: (/((?:\s#[a-z0-9-]+)+)\s*$/i.exec(m[2])?.[1] || "").replace(/#/g, ""), k: 0 });
  }
}
const lessonCount = docs.length;
for (const file of caseFiles) {
  const text = fs.readFileSync(file, "utf8");
  const video = videos.get(field(text, "video"));
  const problem = /^\*\*Problem:\*\* (.+)$/m.exec(text)?.[1], advice = /^\*\*Advice[^*]*\*\* (.+)$/m.exec(text)?.[1];
  const title = /^# (.+)$/m.exec(text)?.[1];
  if (!video || !problem || !advice) continue;
  docs.push({ video, t: Number(/[?&]t=(\d+)s\)\s*$/m.exec(text)?.[1] || 0), x: clean(`${title}. ${problem} Advice: ${advice}`), tags: field(text, "tags").replace(/[\[\],]/g, " "), k: 1 });
}
// Best first: notes marked high value, then the newest. Search keeps this order.
docs.sort((a, b) => Number(b.video.high) - Number(a.video.high) || b.video.date.localeCompare(a.video.date) || a.video.id.localeCompare(b.video.id) || a.t - b.t);

// Some experts only have a card built from written work, so "videos by N experts" counts the rest.
const withVideos = new Set(videoFiles.map((file) => path.basename(path.dirname(file)))).size;
const counts = { videos: videoFiles.length, experts: experts.length, withVideos, topics: topicCount, cases: caseFiles.length, skills: skills.length, lessons: lessonCount };

// ------------------------------------------------------------ search index
// Static files only, so a search costs nothing to serve: the browser fetches a
// small word list per search word, then the few chunks of notes that hold the
// best matches. Same word rules as `gurus.mjs search`.

const STOP = new Set("a an the and or of to in on for with my our your is are be do does should would could can i we it this that how what when which who why if at by from as not no vs so than then them they you me us about into more less have has had will was were yes its their there his her he she but all one out up get got just also only because any each".split(" "));
const stem = (w) => (w.length > 4 ? w.replace(/(ing|es|ed|s|e)$/, "") : w);
const CHUNK = 40;

function buildSearch(out) {
  fs.mkdirSync(path.join(out, "c"), { recursive: true });
  fs.mkdirSync(path.join(out, "w"), { recursive: true });
  const posting = new Map();
  docs.forEach((d, i) => {
    const seen = new Set();
    // The tags are searched too, as in gurus.mjs, but not shown.
    for (const w of `${d.x} ${d.tags}`.toLowerCase().match(/[a-z0-9]+/g) || []) {
      if (w.length < 2 || w.length > 24 || STOP.has(w)) continue;
      const s = stem(w);
      if (seen.has(s)) continue;
      seen.add(s);
      if (!posting.has(s)) posting.set(s, []);
      posting.get(s).push(i);
    }
  });
  const shards = new Map();
  for (const [s, ids] of posting) {
    if (ids.length > docs.length / 5) continue; // in a fifth of all notes: says nothing
    const key = s.slice(0, 2);
    if (!shards.has(key)) shards.set(key, {});
    let last = 0;
    shards.get(key)[s] = ids.map((id) => { const d = id - last; last = id; return d; });
  }
  let bytes = 0, biggest = 0;
  for (const [key, words] of shards) {
    const body = JSON.stringify(words);
    bytes += body.length; biggest = Math.max(biggest, body.length);
    fs.writeFileSync(path.join(out, "w", `${key}.json`), body);
  }
  for (let c = 0; c * CHUNK < docs.length; c++) {
    const part = docs.slice(c * CHUNK, (c + 1) * CHUNK), v = {};
    for (const d of part) v[d.video.id] ??= [d.video.e, d.video.title, d.video.date, ...(/youtube\.com\/watch/.test(d.video.url) ? [] : [d.video.url])];
    const body = JSON.stringify({ v, d: part.map((d) => [d.video.id, d.t, d.x.length > 420 ? `${d.x.slice(0, 420)}…` : d.x, d.k]) });
    bytes += body.length;
    fs.writeFileSync(path.join(out, "c", `${c}.json`), body);
  }
  fs.writeFileSync(path.join(out, "meta.json"), JSON.stringify({ n: docs.length, experts: experts.map((e) => e.name.replace(/\s*\(@[^)]*\)/, "")), words: [...shards.keys()].sort().join(" ") }));
  return { shards: shards.size, chunks: Math.ceil(docs.length / CHUNK), bytes, biggest };
}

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

const html = fill(read(here, "src", "index.html"), {
  description: esc(description), css: read(here, "src", "site.css"), roomCss: block("room-css"), roomJs: block("room-js"),
  js: read(here, "src", "site.js"), panels: safeJson(panels), ld: safeJson(ld), expertsHtml, skillsHtml, pickerHtml, faqHtml,
  transcript, videoHtml, chunk: String(CHUNK), setupJson: safeJson(SETUP),
});

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(here, "public"), dist, { recursive: true });
fs.writeFileSync(path.join(dist, "index.html"), html);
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
const search = buildSearch(path.join(dist, "search"));
console.log(`built site/dist: ${counts.videos} videos, ${counts.experts} experts, ${counts.topics} subjects, ${counts.cases} cases, ${counts.lessons} lessons`);
console.log(`index.html ${(html.length / 1024).toFixed(0)} KB; search: ${search.chunks} note files, ${search.shards} word files, ${(search.bytes / 1e6).toFixed(1)} MB in all, biggest word file ${(search.biggest / 1024).toFixed(0)} KB`);
