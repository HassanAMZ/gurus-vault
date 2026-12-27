import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { confirmsSpeaker, validate, latest, quoteError, windowStart } from "./update.mjs";

test("shared feeds need a named speaker in an actual caption fragment", () => {
  const lines = [{ text: "I am" }, { text: "Gia Laudi, welcome back." }];
  assert.equal(confirmsSpeaker(["Gia"], "I am Gia Laudi", lines), true);
  assert.equal(confirmsSpeaker(["Gia"], "Gia", lines), false);
  assert.equal(confirmsSpeaker(["Gia"], "Gia here today", lines), false);
  assert.equal(confirmsSpeaker(["Gia"], "I am Giant", [{ text: "I am Giant" }]), false);
});

test("a routine run reads a month at most, and --since or a new channel can go further", () => {
  const now = new Date("2027-01-20T12:00:00Z");
  assert.equal(windowStart("20230323", undefined, now), "20261223");
  assert.equal(windowStart("20270118", undefined, now), "20261223", "a new note must not hide older unread videos");
  assert.equal(windowStart("20270118", "20260101", now), "20260101");
  assert.equal(windowStart(undefined, undefined, now), "");
});

const lines = [{ t: 5, text: "a useful phrase " + "one two three four five six seven eight nine ten ".repeat(100) }];
const good = { t: 5, lesson: "Test the idea.", why: "It limits risk." };

test("reject copied prose, unsafe text and invented times", () => {
  for (const lesson of [
    "one two THREE four five six seven eight nine ten",
    "<script>",
    "[click](evil)",
    "https://example.com",
    "a\n## Bad",
    "test@example.com",
  ]) {
    assert.throws(() => validate({ lessons: [{ ...good, lesson }] }, lines, 60));
  }
  assert.throws(() => validate({ lessons: [{ ...good, t: 4 }] }, lines, 60));
  assert.throws(() => validate({ lessons: [good] }, lines, 5));
});

test("long notes stay selective and quotes must occur at the cited time", () => {
  const quote = { t: 5, quote: "a useful phrase" };
  const n = validate(
    {
      lessons: Array(30).fill(good),
      cases: Array(9).fill({ t: 5, business: "Gym", problem: "Loss", advice: "Raise prices" }),
      quotes: [{ ...quote, quote: "invented" }, { ...quote, quote: "one ".repeat(25) }, ...Array(4).fill(quote)],
    },
    lines,
    3600,
  );
  assert.equal(n.lessons.length, 12);
  assert.equal(n.cases.length, 5);
  assert.deepEqual(n.quotes, [quote, quote, quote]);
  const line = '- [0:05](url&t=5s) "hello"\n';
  assert.match(quoteError("## Quotes\n" + line.repeat(4)), /three/);
  assert.match(quoteError("## Quotes\n" + line.replace("hello", "word ".repeat(24) + "word")), /25/);
});

test("Latest is bounded, newest first, repeatable and preserves the body", () => {
  let page = "# Title\n\n## December 2026 update\n\n- old\n\n## In short\nbody";
  for (let i = 10; i < 20; i++) page = latest(page, "- 2027-01-" + i + " · point");
  assert.equal(page, latest(page, "- 2027-01-19 · point"));
  assert.match(page, /## Latest\n\n- 2027-01-19/);
  assert.equal(page.match(/point/g).length, 8);
  assert.ok(page.endsWith("## In short\nbody"));
});

function fixture(t) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "vault-test-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const write = (f, s) => fs.writeFileSync(path.join(cwd, f), s, { mode: 0o755 });
  const read = (f) => fs.readFileSync(path.join(cwd, f), "utf8");
  for (const d of ["tools", "vault/cards", "vault/topics/test", "vault/cases", ".claude-plugin", "skills", "docs"])
    fs.mkdirSync(path.join(cwd, d), { recursive: true });
  for (const f of ["gurus.mjs", "tools/update.mjs"]) write(f, fs.readFileSync(new URL("../" + f, import.meta.url)));
  write("vault/experts.json", JSON.stringify({ experts: [{ slug: "sam", name: "Sam", channels: ["@sam"], tabs: ["videos"] }] }));
  write("vault/topics.json", JSON.stringify({ topics: [{ slug: "sales", folder: "test", tags: [] }] }));
  write("vault/cards/sam.md", "# Sam\n## Beliefs\n");
  write("vault/topics/test/sales.md", "# Sales\n## In short\n");
  for (const f of ["README.md", "vault/README.md", ".claude-plugin/marketplace.json", ".claude-plugin/plugin.json"])
    write(f, "{}");
  const run = (...args) =>
    execFileSync(process.execPath, ["gurus.mjs", ...args], {
      cwd,
      env: { PATH: cwd + path.delimiter + path.dirname(process.execPath) },
      stdio: "pipe",
      encoding: "utf8",
    });
  return { cwd, read, write, run };
}

test("offline update skips a failure, remembers empty videos and never duplicates", (t) => {
  const { cwd, read, write, run } = fixture(t);
  write(
    "yt-dlp",
    `#!/usr/bin/env node
const fs=require("fs"),a=process.argv,id=a.at(-1).slice(-11),today=new Date().toISOString().slice(0,10).replaceAll("-","");
if(a.includes("--flat-playlist"))for(const id of ["aaaaaaaaaaa","bbbbbbbbbbb","ccccccccccc","../../escape","nnnnnnnnnnn","ooooooooooo"])console.log(JSON.stringify({id,view_count:id.charCodeAt(0),upload_date:id[0]==="o"?"20200101":id[0]==="n"?undefined:today}));
else{
 if(id.startsWith("a"))process.exit(1);
 console.log(JSON.stringify({duration:90,title:"<img>",availability:"public",upload_date:today}));
 fs.writeFileSync("track.en.json3",JSON.stringify({events:[{tStartMs:5000,segs:[{utf8:id+" text ".repeat(100)}]}]}));
}`,
  );
  write(
    "claude",
    `#!/usr/bin/env node
const fs=require("fs"),p=fs.readFileSync(0,"utf8");
fs.appendFileSync(${JSON.stringify(path.join(cwd, "calls"))},"x");
console.log(JSON.stringify(p.includes("bbbbbbbbbbb")?{skip:true}:{lessons:[{t:5,lesson:"Test.",why:"Evidence.",topics:["sales","../escape"],card:true}],cases:[{t:5,business:"Gym",problem:"Loss",advice:"Test."}]}));`,
  );
  // A new channel starts with its newest videos, whatever their age.
  assert.match(run("update", "--dry-run"), /sam 5 aaaaaaaaaaa bbbbbbbbbbb ccccccccccc nnnnnnnnnnn ooooooooooo/);
  fs.mkdirSync(path.join(cwd, "vault/videos/sam"), { recursive: true });
  write("vault/videos/sam/zzzzzzzzzzz.md", "---\ndate: 20230101\n---\n");
  assert.match(run("update", "--dry-run"), /sam 4 aaaaaaaaaaa bbbbbbbbbbb ccccccccccc nnnnnnnnnnn /);
  assert.match(run("update", "--since", "2019-12-01", "--dry-run"), /sam 5/);
  assert.match(run("update", "--backfill", "2", "--dry-run"), /sam 2 ooooooooooo .*nnnnnnnnnnn/);
  assert.ok(!fs.existsSync(path.join(cwd, "calls")));
  // The first video can't be read, so its place goes to the next one, which teaches nothing and uses it up.
  assert.match(run("update", "--limit", "1", "--pause", "1"), /aaaaaaaaaaa skipped: yt-dlp[^]*bbbbbbbbbbb skipped: no teaching[^]*sam 0 added/);
  assert.equal(read("calls"), "x");
  assert.match(run("update"), /sam 2 added/);
  assert.match(run("update"), /sam 0 added/);
  assert.equal(read("calls"), "xxx");
  assert.match(run("update", "--backfill", "3", "--dry-run"), /sam 2 ooooooooooo .*aaaaaaaaaaa/);
  const sam = { slug: "sam", name: "Sam", channels: ["@sam"], tabs: ["videos"], videos: ["ooooooooooo"] };
  write("vault/experts.json", JSON.stringify({ experts: [sam] }));
  assert.match(run("update", "--dry-run"), /sam 2 ooooooooooo aaaaaaaaaaa/);
  assert.match(run("update", "--backfill", "1", "--dry-run"), /sam 1 ooooooooooo/);
  write(
    "yt-dlp",
    `#!/usr/bin/env node
const fs=require("fs");
if(process.argv.includes("--flat-playlist"))for(const c of "defghijk")console.log(JSON.stringify({id:c.repeat(11),view_count:9}));
else {fs.appendFileSync(${JSON.stringify(path.join(cwd, "attempts"))},"x"); console.error("HTTP 429"); process.exit(1)}`,
  );
  assert.match(run("update", "--backfill", "8"), /rate limited/);
  assert.ok(read("attempts").length <= 5, "three refusals in a row stop the queue");
  // One refusal does not stop the rest, and a talk in another language is asked for only once.
  write(
    "yt-dlp",
    `#!/usr/bin/env node
const fs=require("fs"),a=process.argv,id=a.at(-1).slice(-11);
const today=new Date().toISOString().slice(0,10).replaceAll("-","");
if(a.includes("--flat-playlist"))for(const c of "pqr")console.log(JSON.stringify({id:c.repeat(11),view_count:1,upload_date:today}));
else{fs.appendFileSync(${JSON.stringify(path.join(cwd, "asked"))},id[0]);
if(id[0]==="p"){console.error("HTTP 429");process.exit(1)}
console.log(JSON.stringify({duration:90,title:"T",availability:"public",upload_date:today,language:id[0]==="q"?"ru":"en"}));}`,
  );
  assert.match(run("update", "--pause", "1"), /ppp skipped: yt-dlp: rate limited[^]*qqq skipped: no English captions[^]*rrr skipped: no English captions/);
  assert.equal(read("asked").replace(/o/g, ""), "pqrr");
  // A limit while listing one expert stops the run before anyone's videos are read.
  write("vault/cards/zoe.md", "# Zoe\n## Beliefs\n");
  write("vault/experts.json", JSON.stringify({ experts: [sam, { ...sam, slug: "zoe", channels: ["@zoe"], videos: [] }] }));
  write(
    "yt-dlp",
    `#!/usr/bin/env node
const fs=require("fs"),a=process.argv;
if(!a.includes("--flat-playlist"))fs.appendFileSync(${JSON.stringify(path.join(cwd, "reads"))},"x");
else if(a.at(-1).includes("@zoe")){console.error("HTTP 429");process.exit(1)}
else console.log('{"id":"lllllllllll","view_count":1}');`,
  );
  assert.match(run("update"), /zoe listing skipped: yt-dlp: rate limited/);
  assert.ok(!fs.existsSync(path.join(cwd, "reads")));
  assert.equal(read("vault/topics/test/sales.md").match(/Test\./g).length, 2);
  assert.ok(!read("vault/videos/sam/ccccccccccc.md").includes("<img>"));
  assert.match(read("vault/cases/sam/ccccccccccc-1.md"), /Gym/);
  assert.match(run("doctor"), /0 issues/);
});

test("speaker search stops before irrelevant captions and keeps complete words across splits", () => {
  const unreadable = { get text() { throw Error("unnecessary read"); } };
  for (const evidence of [null, "Gia speaks", "I am Giant", "I am Susan"])
    assert.equal(confirmsSpeaker(["Gia"], evidence, [unreadable]), false);
  const parts = ["Hi, I'M", "—", "Gia", "Laudi!", "Welcome"].map((text) => ({ text }));
  assert.equal(confirmsSpeaker(["Gia Laudi"], "i m Gia Laudi welcome", [...parts, unreadable]), true);
  assert.equal(confirmsSpeaker(["Gia"], "m Gia Laud", parts), false);
  assert.equal(confirmsSpeaker(["Gia"], "I am Gia Laudi", parts), false);
});

test("copied prose matches ten whole Unicode words at every alignment, from 10 minutes to 12 hours", () => {
  const phrase = "Été 三 ٧ über 𝟠 İstanbul Αθήνα déjà café 東京";
  const tokens = (s) => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const exact = tokens(phrase).join(" ");
  for (const duration of [600, 3600, 10800, 21600, 43200]) {
    const captions = Array.from({ length: duration / 4 }, (_, i) => ({
      t: 4 * i, text: "a different caption number" + i + " talks about making something useful",
    }));
    const middle = captions.length / 2;
    captions[0].text = "first second third fourth fifth sixth seventh eighth ninth tenth";
    captions[middle].text = "ÉTÉ—三,٧/über 𝟠";
    captions[middle + 1].text = "İstanbul…Αθήνα déjà café 東京";
    captions.at(-1).text = "the last ten words of this talk are very memorable";
    const source = tokens(captions.map((l) => l.text).join(" "));
    // Reference the old ten-word test independently, including caption boundaries.
    const runs = new Set();
    for (let i = 0; i + 10 <= source.length; i++) runs.add(source.slice(i, i + 10).join(" "));
    const candidates = [
      captions[0].text, captions.at(-1).text, phrase, exact.split(" ").slice(0, 9).join(" ") + " different",
      "x" + captions[0].text, captions.at(-1).text + "ly",
      ...Array.from({ length: 5 }, (_, i) => "prefix ".repeat(i) + exact + " suffix"),
    ];
    const lessons = candidates.map((lesson) => ({ ...good, t: 0, lesson }));
    const expected = lessons.filter(({ lesson }) => {
      const w = tokens(lesson);
      return !w.some((_, i) => runs.has(w.slice(i, i + 10).join(" ")));
    });
    assert.equal(expected.length, 3);
    const result = validate({
      lessons: [...lessons, { ...good, t: 0, why: phrase }],
      summary: phrase,
      cases: ["business", "problem", "advice"].map((key) => ({
        t: 0, business: "Store", problem: "Loss", advice: "Test", [key]: phrase,
      })),
    }, captions, duration);
    assert.deepEqual(result, { lessons: expected, summary: "", cases: [], quotes: [] });
  }
});

test("quote windows include duplicate start times, exclude 30 seconds and preserve unsorted input order", () => {
  const start = { t: 5, text: "start here" }, second = { t: 5, text: "and now" };
  const end = { t: 34, text: "the end" }, late = { t: 35, text: "too late " + "more ".repeat(80) };
  for (const captions of [[start, second, end, late], [late, start, second, end]]) {
    const quotes = ["too late", "start here and now", "now the end", "THE END"].map((quote) => ({ t: 5, quote }));
    quotes.push({ get t() { throw Error("read past three valid quotes"); } });
    assert.deepEqual(validate({ lessons: [good], quotes }, captions, 60).quotes, quotes.slice(1, 4));
  }
  assert.throws(() => validate({ lessons: [good] }, [start], 60), /too long/);
});

test("doctor reports cached failures per file in walk order, checks metadata and ignores code", (t) => {
  const { cwd, write, run } = fixture(t);
  fs.mkdirSync(path.join(cwd, "vault/videos/sam"), { recursive: true });
  write("docs/a b.md", "ok");
  write("docs/data.txt", "ok");
  write("docs/links.md", "[good](a%20b.md?x=1#anchor) [text](data.txt) [root](../README.md)\n" +
    "`[ignored](missing.md)`\n```md\n[ignored](also-missing.md)\n```\n");
  assert.match(run("doctor"), /0 issues/);
  write("vault/cards/other.md", "# Unexpected");
  write("vault/topics/test/other.md", "# Unexpected");
  write("vault/videos/sam/bad.md", "## Quotes\n- no timestamp\n");
  write("vault/experts.json", JSON.stringify({ experts: [{ slug: "sam" }, { slug: "BAD" }] }));
  write("docs/x.md", "[bad](missing.md) [invalid](%zz)\n");
  write("docs/y.md", "[bad](missing.md) [text](missing.txt)\n");
  assert.throws(() => run("doctor"), (err) => {
    assert.equal(err.status, 1);
    assert.match(err.stdout, /9 issues/);
    assert.match(err.stderr, /invalid slug or video ID/);
    assert.match(err.stderr, /BAD.md missing/);
    assert.match(err.stderr, /unknown expert/);
    assert.match(err.stderr, /unknown topic/);
    assert.match(err.stderr, /quote missing timestamp/);
    assert.match(err.stderr, /x.md broken link missing.md\n.*x.md invalid link %zz\n.*y.md broken link missing.md\n.*y.md broken link missing.txt/);
    return true;
  });
});

test("undated notes leave the discovery window open and long front matter still supplies a date", (t) => {
  const { cwd, write, run } = fixture(t);
  fs.mkdirSync(path.join(cwd, "vault/videos/sam"), { recursive: true });
  write("yt-dlp", '#!/usr/bin/env node\nconsole.log(\'{"id":"aaaaaaaaaaa","upload_date":"20000101","view_count":9}\');');
  write("vault/videos/sam/u.md", "---\ntitle: Undated\n---\n" + "text ".repeat(200));
  assert.match(run("update", "--since", "2020-01-01", "--dry-run"), /sam 1 aaaaaaaaaaa/);
  write("vault/videos/sam/v.md", "---\ntitle: " + "X".repeat(600) + "\ndate: 20200101\n---\n");
  assert.match(run("update", "--since", "2020-01-01", "--dry-run"), /sam 0/);
  assert.match(run("update", "--backfill", "1", "--dry-run"), /sam 1 aaaaaaaaaaa/);
});

test("tab listings overlap, preserve configured tie order and stop dispatching on 429", (t) => {
  const { cwd, read, write, run } = fixture(t);
  const sam = { slug: "sam", name: "Sam", channels: ["@a", "@b", "@c", "@d"] };
  write("vault/experts.json", JSON.stringify({ experts: [sam] }));
  write("yt-dlp", `#!/usr/bin/env node
const fs = require("fs"), url = process.argv.at(-1), c = url.split("@")[1][0];
const log = __dirname + "/tabs";
fs.appendFileSync(log, "+" + c);
setTimeout(() => {
  fs.appendFileSync(log, "-" + c);
  console.log(JSON.stringify({id:c.repeat(11),view_count:3}));
  console.log(JSON.stringify({id:"zzzzzzzzzzz",view_count:3}));
}, c === "a" ? 250 : 80);`);
  assert.match(run("update", "--dry-run"), /sam 5 aaaaaaaaaaa zzzzzzzzzzz bbbbbbbbbbb ccccccccccc ddddddddddd/);
  let active = 0, peak = 0;
  for (const event of read("tabs").match(/[+-]/g)) {
    active += event === "+" ? 1 : -1;
    peak = Math.max(peak, active);
  }
  assert.ok(peak > 1 && peak <= 5);
  write("yt-dlp", `#!/usr/bin/env node
require("fs").appendFileSync(__dirname + "/attempts", process.argv.includes("--flat-playlist") ? "t" : "v");
console.error("HTTP 429"); process.exit(1);`);
  assert.match(run("update"), /listing skipped: yt-dlp: rate limited/);
  assert.match(read("attempts"), /^t{1,5}$/);
  write("vault/experts.json", JSON.stringify({ experts: [{ ...sam, tabs: ["bad"] }] }));
  assert.match(run("update"), /invalid channel or tab/);
});

function selected(write, ids) {
  const sam = { name: "Sam", slug: "sam", channels: [], videos: [...ids].map((c) => c.repeat(11)) };
  write("vault/experts.json", JSON.stringify({ experts: [sam] }));
  write("vault/cards/sam.md", "---\nvideos: 0\n---\n# Sam\n## Beliefs\n");
}

const download = `
console.log(JSON.stringify({duration:90, title:id, availability:"public", upload_date:"20261201"}));
fs.writeFileSync("track.en.json3", JSON.stringify({events:[{tStartMs:0,segs:[{utf8:"caption ".repeat(100)}]}]}));`;

test("pause spaces caption attempts, retries once and overlaps Claude without losing shared edits", (t) => {
  const { write, read, run } = fixture(t);
  selected(write, "abc");
  write("yt-dlp", `#!/usr/bin/env node
const fs=require("fs"), args=process.argv, id=args.at(-1).slice(-11), log=__dirname+"/events";
if(args[args.indexOf("--socket-timeout")+1] !== "12" || args[args.indexOf("--sub-langs")+1] !== "en-orig") process.exit(1);
const first=!fs.existsSync(log);
fs.appendFileSync(log,"yt "+id[0]+" "+Date.now()+"\\n");
if(first){console.error("The read operation timed out");process.exit(1);}
${download}`);
  write("claude", `#!/usr/bin/env node
const fs=require("fs"), id=fs.readFileSync(0,"utf8").split("Video: ")[1][0];
const log=event=>fs.appendFileSync(__dirname+"/events",event+" "+id+" "+Date.now()+"\\n");
log("start");
setTimeout(()=>{
  log("end");
  console.log(JSON.stringify({lessons:[{t:0,lesson:"Lesson "+id,why:"Evidence",card:true,topics:["sales"]}]}));
},id==="a"?3500:100);`);
  assert.match(run("update", "--pause", "1"), /sam 3 added/);
  const events = read("events").trim().split("\n");
  const requests = events.filter((l) => l.startsWith("yt ")).map((l) => l.split(" "));
  assert.equal(requests.map(([, id]) => id).join(""), "aabc");
  for (let i = 1; i < requests.length; i++) assert.ok(requests[i][2] - requests[i - 1][2] >= 900);
  assert.match(events.join("\n"), /start a[^]*start b[^]*end a/);
  assert.match(read("vault/cards/sam.md"), /videos: 3/);
  for (const file of ["vault/cards/sam.md", "vault/topics/test/sales.md"])
    for (const c of "abc") assert.ok(read(file).includes(c.repeat(11) + ".md"));
  assert.match(run("doctor"), /0 issues/);
});

test("permanent caption errors are not retried and a second timeout ends the attempt", (t) => {
  const { write, read, run } = fixture(t);
  selected(write, "abcd");
  write("yt-dlp", `#!/usr/bin/env node
const id=process.argv.at(-1).slice(-11)[0];
require("fs").appendFileSync(__dirname+"/requests",id);
console.error({a:"timeout",b:"members only",c:"unavailable",d:"HTTP 429 timeout"}[id]);
process.exit(1);`);
  assert.match(run("update"), /yt-dlp: timeout/);
  assert.equal([...read("requests")].sort().join(""), "aabcd");
});

test("a Claude limit cancels the pending caption pause and queued videos", (t) => {
  const { write, read, run } = fixture(t);
  selected(write, "abcd");
  write("yt-dlp", `#!/usr/bin/env node
const fs=require("fs"), id=process.argv.at(-1).slice(-11);
fs.appendFileSync(__dirname+"/requests",id[0]);
${download}`);
  write("claude", '#!/usr/bin/env node\nconsole.log("usage limit");');
  assert.match(run("update", "--pause", "2"), /claude: rate limited/);
  assert.equal(read("requests"), "a");
});

test("paced refusals stop after three requests made in round-robin expert order", (t) => {
  const { write, read, run } = fixture(t);
  write("vault/cards/zoe.md", "# Zoe\n## Beliefs\n");
  write("vault/experts.json", JSON.stringify({
    experts: [
      { slug: "sam", name: "Sam", channels: [], videos: ["aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc"] },
      { slug: "zoe", name: "Zoe", channels: [], videos: ["xxxxxxxxxxx", "yyyyyyyyyyy"] },
    ],
  }));
  write("yt-dlp", `#!/usr/bin/env node
require("fs").appendFileSync(__dirname+"/attempts",process.argv.at(-1).slice(-11)[0]);
console.error("HTTP 429"); process.exit(1);`);
  assert.match(run("update", "--pause", "1"), /rate limited/);
  assert.equal(read("attempts"), "axb");
});

test("429 in yt-dlp stdout does not trigger false rate limit, listing 429 keeps dry-run output, and empty en-orig falls back cleanly", (t) => {
  const { write, read, run } = fixture(t);
  selected(write, "a");
  write("yt-dlp", `#!/usr/bin/env node
const fs=require("fs"), args=process.argv, langs=args[args.indexOf("--sub-langs")+1];
const log=__dirname+"/hits";
const n=fs.existsSync(log)?readCount():0;
function readCount(){return fs.readFileSync(log,"utf8").length;}
fs.appendFileSync(log,"x");
if(n===0){
  console.log(JSON.stringify({title:"How I made $429k",duration:90,availability:"public",upload_date:"20261201"}));
  console.error("The read operation timed out");
  process.exit(1);
}
console.log(JSON.stringify({title:"How I made $429k",duration:90,availability:"public",upload_date:"20261201",language:"en"}));
if(langs==="en-orig") fs.writeFileSync("track.en-orig.json3", JSON.stringify({events:[]}));
else fs.writeFileSync("track.en.json3", JSON.stringify({events:[{tStartMs:0,segs:[{utf8:"caption ".repeat(100)}]}]}));`);
  write("claude", '#!/usr/bin/env node\nconsole.log(JSON.stringify({lessons:[{t:0,lesson:"Lesson.",why:"Evidence."}]}));');
  assert.match(run("update"), /sam 1 added/);
  assert.equal(read("hits").length, 3);

  write("vault/cards/zoe.md", "# Zoe\n## Beliefs\n");
  write("vault/experts.json", JSON.stringify({
    experts: [
      { slug: "sam", name: "Sam", channels: ["@sam"], tabs: ["videos"] },
      { slug: "zoe", name: "Zoe", channels: ["@zoe"], tabs: ["videos"] },
    ],
  }));
  write("yt-dlp", `#!/usr/bin/env node
const a=process.argv;
if(a.at(-1).includes("@zoe")){setTimeout(()=>{console.error("HTTP 429");process.exit(1);},150);}
else console.log(JSON.stringify({id:"bbbbbbbbbbb",view_count:142901,upload_date:"20261201"}));`);
  const dry = run("update", "--dry-run");
  assert.match(dry, /zoe listing skipped: yt-dlp: rate limited/);
  assert.match(dry, /sam 1 bbbbbbbbbbb/);
  const full = run("update");
  assert.match(full, /sam 0 added/);
  assert.match(full, /0 pages changed/);
});
