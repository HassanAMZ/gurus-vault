import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { confirmsSpeaker, lookback, validate, latest, quoteError, windowStart } from "./update.mjs";

test("shared feeds need a named speaker in an actual caption fragment", () => {
  const lines = [{ text: "I am" }, { text: "Gia Laudi, welcome back." }];
  assert.equal(confirmsSpeaker(["Gia"], "I am Gia Laudi", lines), true);
  assert.equal(confirmsSpeaker(["Gia"], "Gia", lines), false);
  assert.equal(confirmsSpeaker(["Gia"], "Gia here today", lines), false);
  assert.equal(confirmsSpeaker(["Gia"], "I am Giant", [{ text: "I am Giant" }]), false);
});

test("weekly retry window spans month and year boundaries", () => {
  assert.equal(lookback("20270105"), "20261222");
  assert.equal(lookback("20240314"), "20240229");
  assert.equal(lookback(""), "");
});

test("a routine run reads a month at most, and --since or a new channel can go further", () => {
  const now = new Date("2027-01-20T12:00:00Z");
  assert.equal(windowStart("20230323", undefined, now), "20261223");
  assert.equal(windowStart("20270118", undefined, now), "20270104");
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

test("offline update skips a failure, remembers empty videos and never duplicates", (t) => {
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
  const run = (...args) =>
    execFileSync(process.execPath, ["gurus.mjs", ...args], {
      cwd,
      env: { ...process.env, PATH: cwd + path.delimiter + process.env.PATH },
      encoding: "utf8",
    });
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
