import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const file = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");
const call = (args, cwd = root) => spawnSync(process.execPath, [path.join(cwd, "gurus.mjs"), ...args], { cwd, encoding: "utf8", maxBuffer: 1 << 28 });
const run = (...args) => {
  const r = call(args);
  assert.equal(r.status, 0, `${args.slice(0, 6).join(" ")}: ${r.stderr}`);
  return r.stdout.trimEnd();
};
const refuses = (args, message) => {
  const r = call(args);
  assert.equal(r.status, 1, args.join(" "));
  assert.match(r.stderr, message);
};
const topics = JSON.parse(file("vault/topics.json")).topics;
const page = (t) => file("vault/topics", t.folder, `${t.slug}.md`);
const topic = (slug) => page(topics.find((t) => t.slug === slug));
const headings = (text) => [...text.matchAll(/^## (.*)$/gm)].map((m) => m[1]);
const section = (text, name) => text.split(/^(?=## )/m).find((s) => s.startsWith(`## ${name}\n`)).trim();
const urls = (text) => [...text.matchAll(/https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(?:&t=\d+s)?/g)].map((m) => m[0]);
const count = (text, part) => text.split(part).length - 1;
// Splits the output of read into { spec: text }.
const parts = (out) => Object.fromEntries(out.split(/^(?==== .* ===$)/m).filter((p) => p.startsWith("===")).map((p) => [/^=== (.*) ===/.exec(p)[1], p.slice(p.indexOf("\n")).trim()]));

// Who said it, which video, which second. The same list must come out of every link style.
const moments = {
  full: (t) => [...t.matchAll(/videos\/([\w-]+)\/[\w-]+\.md\) \[▶\]\([^)]*v=([\w-]{11})(?:&t=(\d+)s)?\)/g)],
  watch: (t) => [...t.matchAll(/[( ]\[([\w-]+), [\d:]+\]\([^)]*v=([\w-]{11})(?:&t=(\d+)s)?\)/g)],
  compact: (t) => [...t.matchAll(/\[([\w-]+):([\w-]{11})(?:@(\d+))?\]/g)],
};
const caseLinks = (text) => text.match(/\[case\]\([^)]*\)/g) || [];
const said = (style, text) => moments[style](text).map((m) => `${m[1]} ${m[2]} ${m[3] || 0}`);

test("framework: exact name, loose name, --all, no match, last entry", () => {
  for (const [name, id] of [["Value Equation", 1], ["CLOSER", 7], ["Grand Slam Offer", 17], ["Worst-case scenario decision", 1092]]) {
    const entry = file("vault/frameworks.md").split(`<a id="framework-${id}"></a>\n`)[1].split("<a id=")[0].trim();
    assert.equal(run("framework", name), entry);
    assert.equal(run("framework", ...name.toLowerCase().split(" ")), entry);
  }
  const all = run("framework", "closer", "--all").match(/^### .*/gm);
  assert.equal(all[0], "### CLOSER");
  assert.ok(all.includes("### CLOSER framework") && all.length > 2);
  const loose = run("framework", "grand slam");
  assert.match(loose, /^### Grand Slam Offer\n/);
  assert.match(loose, /more match \(--all prints them\): .*Grand Slam Offer \(\$100M Offers\)/);
  assert.match(run("framework", "offer slam"), /^### Grand Slam Offer\n/, "words in any order");
  refuses(["framework", "zzz nothing"], /no matching framework "zzz nothing"/);
  refuses(["framework"], /give a name/);
});

test("topic: the short names the skills used, full names and paths all open the right page", () => {
  const short = {
    business: ["unit-economics", "metrics-analytics", "retention-churn"],
    copywriting: ["headlines-and-hooks", "specific-credible-claims", "website-and-homepage-copy", "opening-lines", "email-subject-lines", "outreach-beyond-email"],
    design: ["conversion-psychology", "buttons-and-calls-to-action"],
    content: ["hooks-scripting-storytelling", "content-ideas", "youtube-growth", "short-form-social"],
    "marketing-and-sales": ["objections-persuasion", "upsells-ascension", "positioning-niche"],
  };
  // sales-call used objections-persuasion too, which makes 19 mentions of 18 pages.
  assert.equal(Object.values(short).flat().length, 18);
  const wanted = Object.entries(short).flatMap(([folder, slugs]) => slugs.map((slug) => ({ folder, slug })));
  const got = parts(run("read", ...wanted.map((t) => `topic:${t.slug}`)));
  for (const t of wanted) assert.ok(got[`topic:${t.slug}`].startsWith(/^# .*/m.exec(page(t))[0]), t.slug);
  const one = run("topic", "pricing");
  for (const ref of ["marketing-and-sales/pricing", "topics/marketing-and-sales/pricing", "vault/topics/marketing-and-sales/pricing.md"]) assert.equal(run("topic", ref), one);
  refuses(["topic", "business/pricing"], /no topic .*marketing-and-sales\/pricing/);
  refuses(["topic", "ai-engineering"], /is a folder; its topics are agent-harnesses/);
  refuses(["topic", "../../README"], /no topic/);
  refuses(["topic"], /give a topic/);
});

test("topic: every page gives its short parts whole, and names what it left out", () => {
  const got = parts(run("read", ...topics.map((t) => `topic:${t.folder}/${t.slug}`), "--links", "full"));
  let without = 0;
  for (const t of topics) {
    const raw = page(t), brief = got[`topic:${t.folder}/${t.slug}`];
    const want = headings(raw).filter((h) => h === "In short" || h === "Where they disagree");
    assert.deepEqual(headings(brief), want, t.slug);
    for (const h of want) assert.ok(brief.includes(section(raw, h)), `${t.slug}: ${h}`);
    const left = headings(raw).filter((h) => !want.includes(h));
    assert.ok(brief.includes(`Not shown: ${left.join(", ")}.`), t.slug);
    assert.doesNotMatch(brief.split("\n## ")[0], /\.\.\/cards\//, "slugs instead of card links");
    if (want.length === 1) without++;
  }
  assert.ok(without > 0, "some pages have no disagreements");
  assert.match(got["topic:ai-engineering/selling-to-enterprise"], /not a complete enterprise SaaS buying checklist/, "a caveat above the sections stays");
});

test("topic --latest, --section and --full", () => {
  const raw = topic("metrics-analytics");
  assert.deepEqual(headings(run("topic", "metrics-analytics", "--latest")), ["Latest", "December 2026 update", "In short", "Where they disagree"]);
  assert.deepEqual(headings(run("topic", "metrics-analytics", "--section", "cases")), ["Cases"]);
  assert.deepEqual(headings(run("topic", "metrics-analytics", "--section", "DISAGREE")), ["Where they disagree"]);
  assert.equal(run("topic", "metrics-analytics", "--full", "--links", "full"), raw.trimEnd());
  assert.deepEqual(headings(run("topic", "metrics-analytics", "--full")), headings(raw));
  refuses(["topic", "metrics-analytics", "--section", "nope"], /it has Latest, December 2026 update, In short/);
  refuses(["topic", "metrics-analytics", "--links", "short"], /--links is watch, compact or full/);
});

test("topic --guru gives one expert's view, and the header names only experts who have one", () => {
  const ava = run("topic", "metrics-analytics", "--guru", "ava");
  assert.deepEqual(ava.match(/^#+ .*/gm), ["# Metrics and analytics", "### Ava (Personal Brand Launch)"]);
  assert.ok(said("watch", ava).length && said("watch", ava).every((m) => m.startsWith("ava ")));
  const hormozi = run("topic", "metrics-analytics", "--guru", "Alex Hormozi", "--latest");
  assert.match(hormozi, /### Alex Hormozi\n[^]*### Latest from Alex Hormozi\n[^]*from raw attention to cash/);
  assert.doesNotMatch(hormozi, /leila-hormozi|ed-lawrence/);
  refuses(["topic", "pricing", "--guru", "nobody"], /unknown expert/);
  refuses(["topic", "pricing", "--guru", "josh-braun"], /pricing has nothing from josh-braun/);

  // Everyone cited is in the header, everyone in the header can be fetched, and --latest repeats nothing.
  const registered = JSON.parse(file("vault/experts.json")).experts.map((e) => e.slug);
  const briefs = parts(run("read", ...topics.map((t) => `topic:${t.slug}`)));
  const specs = Object.entries(briefs).flatMap(([spec, text]) => (/ experts?: (.*)$/m.exec(text)?.[1].split(", ") || []).map((g) => `${spec}@${g}`));
  assert.ok(specs.length > 1700);
  for (const t of topics) for (const slug of registered)
    if (page(t).includes(`/videos/${slug}/`)) assert.ok(specs.includes(`topic:${t.slug}@${slug}`), `${t.slug} cites ${slug}`);
  const plain = parts(run("read", ...specs)), latest = parts(run("read", ...specs, "--latest"));
  const lines = (text) => text.split("\n").filter((l) => l.includes("youtube.com"));
  for (const spec of specs) {
    const got = lines(latest[spec]);
    assert.equal(new Set(got).size, got.length, `${spec} repeats a line`);
    for (const l of lines(plain[spec])) assert.ok(got.includes(l), `${spec} lost a line`);
  }
});

test("short links keep the speaker, the second and the case link on every topic page", () => {
  const specs = topics.map((t) => `topic:${t.slug}#full`);
  const watch = parts(run("read", ...specs)), compact = parts(run("read", ...specs, "--links", "compact"));
  let cases = 0;
  for (const t of topics) {
    const raw = page(t), want = said("full", raw), w = watch[`topic:${t.slug}#full`], c = compact[`topic:${t.slug}#full`];
    assert.deepEqual(said("watch", w), want, t.slug);
    assert.deepEqual(said("compact", c), want, t.slug);
    assert.deepEqual(urls(w), urls(raw), `${t.slug}: same moments, so check gives the same answer`);
    assert.deepEqual(caseLinks(w), caseLinks(raw), t.slug);
    assert.deepEqual(caseLinks(c), caseLinks(raw), t.slug);
    assert.doesNotMatch(w + c, /videos\/[\w-]+\/[\w-]+\.md\) \[▶\]/);
    cases += caseLinks(raw).length;
  }
  assert.ok(cases > 1000);
  assert.match(run("topic", "pricing", "--links", "compact"), /^Links: \[slug:ID@S\], or \[ID@S\] on a card, = https:\/\/www\.youtube\.com\/watch\?v=ID&t=Ss\. With no @S, leave off &t=Ss\./);
  assert.doesNotMatch(run("read", "fw:CLOSER", "--links", "compact"), /^Links:/m, "framework links are whole already");
});

// Some pages cite a second their video note has no lesson for, so check already flags those in the files.
test("check says the same about short links as about the page itself", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vault-read-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const verdict = (name, text) => {
    fs.writeFileSync(path.join(dir, name), text);
    return call(["check", path.join(dir, name)]).stdout;
  };
  const specs = ["topic:pricing#full", "topic:metrics-analytics#latest", "card:alex-hormozi", "fw:Value Equation"];
  const short = verdict("short.md", run("read", ...specs));
  assert.equal(short, verdict("page.md", run("read", ...specs, "--links", "full")));
  assert.ok(count(short, "\nok ") > 300);
  assert.match(verdict("clean.md", run("read", "topic:cold-email", "fw:CLOSER")), /\n\d{2,} cited, 0 not in the vault\n$/);
});

test("card: whole by default, --brief and --section", () => {
  const raw = file("vault/cards/alex-hormozi.md");
  assert.equal(run("card", "alex-hormozi", "--links", "full"), raw.trimEnd());
  const whole = run("card", "alex-hormozi");
  assert.deepEqual(headings(whole), headings(raw));
  assert.deepEqual(urls(whole), urls(raw));
  assert.match(whole, /\(\[[\d:]+\]\(https:\/\/www\.youtube\.com\/watch\?v=/, "a card is one speaker, so no slug");
  assert.match(run("card", "alex-hormozi", "--links", "compact"), /(?<!\w)\[[\w-]{11}@\d+\]/);
  const brief = run("card", "Alex Hormozi", "--brief");
  assert.deepEqual(headings(brief), headings(raw).filter((h) => ["Latest", "Who they are", "How they decide", "How they talk", "They would never say"].includes(h)));
  assert.match(brief, /Not shown: .*Core beliefs.*Frameworks.*Look deeper/);
  assert.ok(brief.length * 3 < raw.length);
  assert.deepEqual(headings(run("card", "alex-hormozi", "--section", "beliefs")), ["Core beliefs"]);
  assert.match(run("card", "elena-verna", "--brief"), /Evidence boundary/, "the limits of a thin card stay in the short version");
  refuses(["card", "nobody"], /no card for "nobody"/);
  refuses(["card", "../README"], /no card/);
  refuses(["card", "alex-hormozi", "--section", "nope"], /it has/);
});

test("cards built from other sources come through untouched", () => {
  for (const slug of ["kyley-cheever", "lauren-tan"]) {
    const raw = file("vault/cards", `${slug}.md`).trimEnd();
    const other = (text) => [...text.matchAll(/\]\((https?:\/\/(?!www\.youtube)[^)]*)\)/g)].map((m) => m[1]);
    assert.ok(other(raw).length > 5);
    for (const links of ["watch", "compact"]) assert.deepEqual(other(run("card", slug, "--links", links)), other(raw));
  }
  assert.equal(run("card", "kyley-cheever"), file("vault/cards/kyley-cheever.md").trimEnd());
});

test("read: several specs in one call, and a bad one doesn't lose the rest", () => {
  const got = parts(run("read", "topic:pricing", "topic:pricing@alex-hormozi", "topic:metrics-analytics#latest", "card:ava#brief", "card:ava", "fw:Value Equation"));
  assert.equal(got["topic:pricing"], run("topic", "pricing"));
  assert.equal(got["topic:pricing@alex-hormozi"], run("topic", "pricing", "--guru", "alex-hormozi"));
  assert.equal(got["topic:metrics-analytics#latest"], run("topic", "metrics-analytics", "--latest"));
  assert.equal(got["card:ava#brief"], run("card", "ava", "--brief"));
  assert.equal(got["card:ava"], run("card", "ava"));
  assert.equal(got["fw:Value Equation"], run("framework", "Value Equation"));
  assert.equal(count(run("read", "topic:pricing", "card:ava", "--links", "compact"), "Links: [slug"), 1);

  const bad = ["pricing", "topic:nope", "card:ava#full", "topic:pricing#brief", "fw:zzz nothing"];
  const r = call(["read", bad[0], "fw:CLOSER", ...bad.slice(1)]);
  assert.equal(r.status, 1);
  assert.match(parts(r.stdout)["fw:CLOSER"], /^### CLOSER/);
  for (const spec of bad) {
    assert.match(parts(r.stdout)[spec], /^NOT FOUND: /);
    assert.ok(r.stderr.includes(`gurus: ${spec}: `));
  }
  refuses(["read"], /give one or more/);
});

test("every read command in the skills and docs gives all it asks for and fits in one tool result", () => {
  let found = 0;
  const pages = [...fs.readdirSync(path.join(root, "skills")).map((s) => `skills/${s}/SKILL.md`), "docs/using-the-vault.md"];
  for (const p of pages) for (const [, args] of file(p).matchAll(/gurus\.mjs" read ([^`\n]*?)(?:  #.*)?[`\n]/g)) {
    found++;
    const words = args.match(/"[^"]*"|\S+/g).map((a) => a.replace(/"/g, ""));
    const specs = words.slice(0, words.includes("--links") ? words.indexOf("--links") : undefined);
    const out = run("read", ...words), got = parts(out);
    assert.deepEqual(Object.keys(got), specs, p);
    for (const spec of specs) assert.ok(got[spec].length > 100 && !got[spec].startsWith("NOT FOUND"), `${p}: ${spec}`);
    assert.ok(out.length < 30000, `${p}: ${out.length} characters`);
  }
  assert.equal(found, 13);
});

test("an option a command doesn't take is refused, and so is --key=value", () => {
  refuses(["read", "topic:pricing", "--links=compact", "card:ava"], /write --links compact, with a space/);
  refuses(["search", "price", "--limit=3"], /write --limit 3, with a space/);
  refuses(["search", "price", "--colour", "red"], /unknown option --colour/);
  for (const args of [["read", "topic:pricing", "--full"], ["read", "fw:CLOSER", "--all"], ["topic", "pricing", "--brief"], ["card", "ava", "--full"], ["framework", "CLOSER", "--links", "full"], ["list", "--paths"], ["list", "topics", "--limit", "3"], ["list", "ava", "--paths"], ["seats", "raise prices", "--expert", "ava"], ["add", "video", "ava", "https://example.com", "--name", "x"]])
    refuses(args, /doesn't take --\w+/);
  // What worked before still works, options first or last.
  assert.match(run("search", "raise prices", "--expert", "alex-hormozi", "--type", "video", "--limit", "1"), /^\[video\] Alex Hormozi/);
  assert.equal(run("--limit", "1", "search", "raise prices"), run("search", "raise prices", "--limit", "1"));
  assert.equal(run("seats", "raise prices", "--limit", "2").split("\n").length, 2);
  refuses(["search", "price", "--limit"], /--limit needs a value/);
});

// A small vault of its own: { path: text }, plus the real expert list.
function vault(t, files) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "vault-small-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const write = (f, text) => {
    fs.mkdirSync(path.dirname(path.join(cwd, f)), { recursive: true });
    fs.writeFileSync(path.join(cwd, f), text);
  };
  for (const f of ["gurus.mjs", "vault/experts.json"]) write(f, file(f));
  for (const [f, text] of Object.entries(files)) write(f, text);
  return { cwd, write };
}

test("pages with Windows line ends read the same", (t) => {
  const pages = ["vault/topics/business/metrics-analytics.md", "vault/topics/marketing-and-sales/pricing.md", "vault/cards/alex-hormozi.md", "vault/frameworks.md", "vault/topics.json"];
  const { cwd } = vault(t, Object.fromEntries(pages.map((p) => [p, file(p).replace(/\n/g, "\r\n")])));
  for (const args of [
    ["read", "topic:pricing", "topic:metrics-analytics#latest", "topic:metrics-analytics@ava", "card:alex-hormozi#brief", "fw:CLOSER", "fw:opportunity"],
    ["topic", "pricing", "--section", "cases", "--links", "compact"],
    ["card", "alex-hormozi", "--section", "beliefs"],
  ]) assert.equal(call(args, cwd).stdout, call(args).stdout);
  assert.equal(call(["topic", "pricing", "--full", "--links", "full"], cwd).stdout.trimEnd(), topic("pricing").trimEnd().replace(/\n/g, "\r\n"), "the whole file is left as it is");
  assert.equal(call(["topic", "pricing", "--full"], cwd).stdout.replace(/\r/g, ""), call(["topic", "pricing", "--full"]).stdout);
});

test("list topics prints what it always did, from topics.json alone", (t) => {
  const old = topics.map((x) => ({ f: path.join(root, "vault/topics", x.folder, `${x.slug}.md`), slug: x.slug, text: page(x) })).sort((a, b) => (a.f < b.f ? -1 : 1))
    .map((x) => `${x.slug.padEnd(52)} ${/^# (.*)$/m.exec(x.text)[1]}\n`).join("") + `\n${topics.length} topics\n`;
  assert.equal(call(["list", "topics"]).stdout, old);
  assert.match(run("list", "topics", "--paths"), /^marketing-and-sales\/pricing +\S/m);

  // Empty pages: every title has to come from topics.json.
  const { cwd } = vault(t, { "vault/topics.json": file("vault/topics.json"), ...Object.fromEntries(topics.map((x) => [`vault/topics/${x.folder}/${x.slug}.md`, ""])) });
  assert.equal(call(["list", "topics"], cwd).stdout, old, "no topic page was read");
});

test("when topics.json is out of date, or gone, the pages decide", (t) => {
  const { cwd } = vault(t, {
    "vault/topics.json": JSON.stringify({ topics: [
      { slug: "kept", folder: "ads", title: "Kept" },
      { slug: "moved", folder: "ads", title: "Moved" },
      { slug: "deleted", folder: "ads", title: "Deleted" },
    ] }),
    "vault/topics/ads/kept.md": "# Kept\n\n## In short\n\n- Yes.\n",
    "vault/topics/sales/moved.md": "# Moved here\n\n## In short\n\n- Yes.\n",
    "vault/topics/sales/added.md": "# Added\n\n## In short\n\n- Yes.\n",
  });
  const row = (slug, title) => `${slug.padEnd(52)} ${title}\n`;
  assert.equal(call(["list", "topics"], cwd).stdout, `${row("kept", "Kept")}${row("added", "Added")}${row("moved", "Moved here")}\n3 topics\n`);
  assert.match(call(["topic", "moved"], cwd).stdout, /^# Moved here\n/);
  assert.match(call(["topic", "added"], cwd).stdout, /^# Added\n/);
  for (const ref of ["deleted", "ads/moved"]) assert.match(call(["topic", ref], cwd).stderr, /^gurus: no topic /);
  fs.rmSync(path.join(cwd, "vault/topics.json"));
  assert.match(call(["list", "topics"], cwd).stdout, /^kept +Kept\nadded +Added\nmoved +Moved here\n\n3 topics\n$/);
  assert.equal(call(["topic", "kept"], cwd).stdout, "# Kept\n\n## In short\n\n- Yes.\n");
});

test("list <expert> --limit cuts the list and says so", () => {
  const all = run("list", "alex-beck"), few = run("list", "alex-beck", "--limit", "3");
  assert.ok(all.startsWith(few.split("\n\n")[0]));
  assert.match(few, /\n\n3 of \d+ video notes; card: /);
  refuses(["list", "alex-beck", "--limit", "0"], /whole number/);
});
