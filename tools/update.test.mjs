import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createServer } from "node:http";
import { promisify } from "node:util";
import { execFile, execFileSync } from "node:child_process";
import { mergeCaptions, confirmsSpeaker, validate, latest, quoteError, windowStart } from "./update.mjs";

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
  const env = { ...process.env, PATH: cwd + path.delimiter + process.env.PATH, GURUS_PAUSE_UNIT_MS: "20", GURUS_NO_DIRECT_YT: "1" };
  const run = (...args) =>
    execFileSync(process.execPath, ["gurus.mjs", ...args], {
      cwd,
      env: { GURUS_NO_DIRECT_YT: "1", PATH: cwd + path.delimiter + path.dirname(process.execPath) },
      stdio: "pipe",
      encoding: "utf8",
    });
  return { cwd, read, write, env, run };
}

test("updater integration", { concurrency: 4 }, async (t) => {
  await Promise.all([
    t.test("offline update skips a failure, remembers empty videos and never duplicates", offlineUpdate),
    t.test("routine Atom feeds cover both tabs and fall back per tab if the date window is incomplete", rssDiscovery),
    t.test("InnerTube checks public metadata before fetching English captions and recovers from client failures", innerTube),
    t.test("yt-dlp checks metadata in the subtitle pass and preserves exact skip reasons", fallbackMetadata),
    t.test("direct skips cannot hide repeated yt-dlp refusals", consecutiveRefusals),
    t.test("an HTTP 429 disables subsequent direct requests for the run", directBackoff),
  ]);
});

async function offlineUpdate(t) {
  const { cwd, read, write, env } = fixture(t);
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
  const run = async (...args) => (await promisify(execFile)(process.execPath, ["gurus.mjs", ...args], { cwd, env })).stdout;
  // A new channel starts with its newest videos, whatever their age.
  assert.match(await run("update", "--dry-run"), /sam 5 aaaaaaaaaaa bbbbbbbbbbb ccccccccccc nnnnnnnnnnn ooooooooooo/);
  fs.mkdirSync(path.join(cwd, "vault/videos/sam"), { recursive: true });
  write("vault/videos/sam/zzzzzzzzzzz.md", "---\ndate: 20230101\n---\n");
  assert.match(await run("update", "--dry-run"), /sam 4 aaaaaaaaaaa bbbbbbbbbbb ccccccccccc nnnnnnnnnnn /);
  assert.match(await run("update", "--since", "2019-12-01", "--dry-run"), /sam 5/);
  assert.match(await run("update", "--backfill", "2", "--dry-run"), /sam 2 ooooooooooo .*nnnnnnnnnnn/);
  assert.ok(!fs.existsSync(path.join(cwd, "calls")));
  // The first video can't be read, so its place goes to the next one, which teaches nothing and uses it up.
  assert.match(await run("update", "--limit", "1", "--pause", "1"), /aaaaaaaaaaa skipped: yt-dlp[^]*bbbbbbbbbbb skipped: no teaching[^]*sam 0 added/);
  assert.equal(read("calls"), "x");
  assert.match(await run("update"), /sam 2 added/);
  assert.match(await run("update"), /sam 0 added/);
  assert.equal(read("calls"), "xxx");
  assert.match(await run("update", "--backfill", "3", "--dry-run"), /sam 2 ooooooooooo .*aaaaaaaaaaa/);
  const sam = { slug: "sam", name: "Sam", channels: ["@sam"], tabs: ["videos"], videos: ["ooooooooooo"] };
  write("vault/experts.json", JSON.stringify({ experts: [sam] }));
  assert.match(await run("update", "--dry-run"), /sam 2 ooooooooooo aaaaaaaaaaa/);
  assert.match(await run("update", "--backfill", "1", "--dry-run"), /sam 1 ooooooooooo/);
  write(
    "yt-dlp",
    `#!/usr/bin/env node
const fs=require("fs");
if(process.argv.includes("--flat-playlist"))for(const c of "defghijk")console.log(JSON.stringify({id:c.repeat(11),view_count:9}));
else {fs.appendFileSync(${JSON.stringify(path.join(cwd, "attempts"))},"x"); console.error("HTTP 429"); process.exit(1)}`,
  );
  assert.match(await run("update", "--backfill", "8"), /rate limited/);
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
  assert.match(await run("update", "--pause", "1"), /ppp skipped: yt-dlp: rate limited[^]*qqq skipped: no English captions[^]*rrr skipped: no English captions/);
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
  assert.match(await run("update"), /zoe listing skipped: yt-dlp: rate limited/);
  assert.ok(!fs.existsSync(path.join(cwd, "reads")));
  assert.equal(read("vault/topics/test/sales.md").match(/Test\./g).length, 2);
  assert.ok(!read("vault/videos/sam/ccccccccccc.md").includes("<img>"));
  assert.match(read("vault/cases/sam/ccccccccccc-1.md"), /Gym/);
  assert.match(await run("doctor"), /0 issues/);
  write("vault/experts.json", JSON.stringify({ experts: [{ ...sam, channelIds: { "@sam": "UCbad" } }] }));
  await assert.rejects(run("doctor"), /invalid channel ID/);
  for (const value of ["0.1", "3601", "-1"])
    await assert.rejects(run("update", "--pause=" + value), /use --pause SECONDS/);
}

test("15-second blocks preserve words, speaker evidence, shingles and exact quote boundaries", () => {
  const events = Array.from({ length: 60 }, (_, i) => ({ t: i, text: "word" + i }));
  events[14].text = "I am";
  events[15].text = "Gia Laudi";
  const blocks = mergeCaptions(events);
  assert.deepEqual(blocks.map((b) => b.t), [0, 15, 30, 45]);
  const prose = (lines) => lines.map((l) => l.text).join(" ");
  assert.equal(prose(blocks), prose(events));
  assert.ok(confirmsSpeaker(["Gia"], "I am Gia Laudi", blocks));
  const lesson = { ...good, t: 0 };
  const quote = { t: 0, quote: "am Gia Laudi" };
  const quotes = [quote, { t: 0, quote: "word30" }];
  assert.deepEqual(validate({ lessons: [lesson], quotes }, blocks, 60, events).quotes, [quote]);
  assert.throws(() => validate({ lessons: [good] }, blocks, 60), /no valid lessons/);
  const copied = "word11 word12 word13 I am Gia Laudi word16 word17 word18";
  assert.throws(() => validate({ lessons: [{ ...lesson, lesson: copied }] }, blocks, 60), /no valid lessons/);
  const long = [{ t: 0, text: "a".repeat(1198) }, { t: 1, text: "b" }];
  assert.deepEqual(mergeCaptions(long), long);
  const sparse = events.filter((l) => l.t !== 15);
  assert.deepEqual(validate({ lessons: [lesson], quotes: quotes.slice(1) }, mergeCaptions(sparse), 60, sparse).quotes, []);
});

async function localYoutube(t, handle) {
  const { cwd, env, write, read } = fixture(t);
  const server = createServer(handle);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  env.GURUS_YOUTUBE_BASE = "http://127.0.0.1:" + server.address().port;
  env.GURUS_NO_DIRECT_YT = "0";
  // Exercise both real abort paths without waiting for production timeouts.
  write("timeout.cjs", `const signal = AbortSignal.timeout;
AbortSignal.timeout = ms => signal(ms === 12000 ? 500 : ms === 4000 ? 250 : ms);`);
  const run = async (...args) => (await promisify(execFile)(process.execPath,
    ["--require", "./timeout.cjs", "gurus.mjs", "update", ...args], { cwd, env })).stdout;
  const configure = (fields) => write("vault/experts.json", JSON.stringify({
    experts: [{ slug: "sam", name: "Sam", channels: [], ...fields }],
  }));
  return { cwd, run, write, read, configure };
}

async function rssDiscovery(t) {
  const calls = [];
  const date = (days) => new Date(Date.now() - days * 86400000).toISOString();
  const entry = (id, days) => `<entry><yt:videoId>${id}</yt:videoId><published>${date(days)}</published>
    <media:group><media:statistics views="324"/></media:group></entry>`;
  const { cwd, run, write, read, configure } = await localYoutube(t, (req, res) => {
    const url = new URL(req.url, "http://localhost");
    const playlist = url.searchParams.get("playlist_id");
    calls.push(playlist);
    const feed = (content) => res.end("<feed>" + content + "</feed>");
    if (playlist.startsWith("UULV")) {
      if (playlist.endsWith("a")) return feed(entry("sssssssssss", 1));
      return res.writeHead(404).end();
    }
    if (playlist.endsWith("b")) return res.writeHead(500).end();
    if (playlist.endsWith("c")) return feed(Array.from({ length: 15 }, (_, i) => entry(String(i).padStart(11, "0"), i === 3 ? 40 : 28)).join(""));
    if (playlist.endsWith("d")) return res.writeHead(404).end();
    if (playlist.endsWith("e")) return;
    if (playlist.endsWith("f")) return feed("<entry></entry>");
    if (playlist.endsWith("g")) {
      if (calls.filter((p) => p === playlist).length === 1) return;
      return feed(entry("ggggggggggg", 2));
    }
    return feed(entry("vvvvvvvvvvv", 28) + entry("ooooooooooo", 29));
  });
  const channels = ["@a", "@b", "@c", "@d", "@e", "@f", "@g"];
  const channelIds = Object.fromEntries(channels.map((h) => [h, "UC" + h[1].repeat(22)]));
  configure({ channels, channelIds });
  fs.mkdirSync(path.join(cwd, "vault/videos/sam"), { recursive: true });
  write("vault/videos/sam/zzzzzzzzzzz.md", "date: 20230101\n");
  write("yt-dlp", `#!/usr/bin/env node
const url=process.argv.at(-1);
require("fs").appendFileSync(${JSON.stringify(path.join(cwd, "fallback"))},url+"\\n");
console.log(JSON.stringify({id:url.split("@")[1][0].repeat(11),view_count:10}));`);
  const out = await run("--dry-run");
  const expected = channels.flatMap((h) => ["UULF", "UULV"].map((p) => p + h[1].repeat(22)));
  for (const key of "beg") expected.push("UULF" + key.repeat(22));
  assert.deepEqual(calls.sort(), expected.sort());
  assert.match(out, /sam 8 bbbbbbbbbbb ccccccccccc ddddddddddd eeeeeeeeeee fffffffffff sssssssssss ggggggggggg vvvvvvvvvvv/);
  const fallback = read("fallback").trim().split("\n").map((s) => s.split("@")[1]).sort();
  assert.deepEqual(fallback, ["b/videos", "c/videos", "d/videos", "e/videos", "f/videos"]);
  configure({ channels: ["@a"], channelIds: { "@a": channelIds["@a"] }, tabs: ["videos"], since: "2020-01-01" });
  await run("--dry-run", "--since", "2022-01-01");
  await run("--dry-run", "--backfill", "1");
  fs.unlinkSync(path.join(cwd, "vault/videos/sam/zzzzzzzzzzz.md"));
  await run("--dry-run");
  assert.equal(calls.length, expected.length);
  assert.equal(read("fallback").match(/@a\/videos/g).length, 3);
}

async function innerTube(t) {
  const players = [], downloads = [];
  const { cwd, run, write, read, configure } = await localYoutube(t, async (req, res) => {
    const base = "http://" + req.headers.host;
    if (req.url.startsWith("/track/")) {
      const formats = new URL(req.url, base).searchParams.getAll("fmt");
      if (formats.length !== 1 || formats[0] !== "json3") return res.writeHead(400).end();
      downloads.push(req.url);
      return res.end(JSON.stringify({ events: [0, 10, 15].map((t) => ({ tStartMs: t * 1000, segs: [{ utf8: "line" + t }] })) }));
    }
    assert.equal(req.url, "/youtubei/v1/player");
    let body = "";
    for await (const chunk of req) body += chunk;
    const { videoId, context: { client } } = JSON.parse(body);
    const key = videoId[0];
    players.push([key, client.clientName, client.clientVersion]);
    if (key === "x") return res.writeHead(500).end();
    if (key === "z") return;
    const track = (name) => ({ languageCode: "en", baseUrl: base + "/track/" + name + "?lang=en&fmt=srv3" });
    const captionTracks = [{ ...track("asr"), kind: "asr", vssId: "a.en" }];
    if (key === "m") captionTracks.push({ ...track("manual"), vssId: ".en" });
    const audioTrack = { id: ({ f: "fr", a: "en-IN", b: "en-AU" }[key] || "en") + ".4", audioIsDefault: true };
    const web = client.clientName === "WEB";
    const publishDate = key === "o" ? "2019-01-01" : "2019-12-31T20:00:00-08:00";
    res.end(JSON.stringify({
      playabilityStatus: web ? { status: "UNPLAYABLE", reason: "The page needs to be reloaded" }
        : { status: key === "l" ? "LOGIN_REQUIRED" : "OK" },
      videoDetails: {
        videoId, isPrivate: web && key === "p", isLive: web && key === "v", isUpcoming: !web && key === "i",
        title: "Talk " + key, lengthSeconds: key === "s" ? "59" : "90",
      },
      streamingData: { adaptiveFormats: [{ audioTrack }] },
      ...(web
        ? { microformat: { playerMicroformatRenderer: { isUnlisted: key === "u", publishDate } } }
        : { captions: { playerCaptionsTracklistRenderer: { captionTracks: key === "n" ? [] : captionTracks } } }),
    }));
  });
  const keys = "mabfospuvinlxz";
  configure({ videos: [...keys].map((c) => c.repeat(11)), minMinutes: 1, since: "2020-01-01" });
  write("yt-dlp", `#!/usr/bin/env node
const fs=require("fs"),a=process.argv;
if(!a.includes("-4") || a[a.indexOf("--socket-timeout")+1]!=="12") process.exit(1);
fs.appendFileSync(${JSON.stringify(path.join(cwd, "fallback"))},a.at(-1).slice(-1));
if(a.at(-1).endsWith("x") && a.includes("--write-auto-subs") && a.includes("--write-subs") && a.includes("en-orig"))
  fs.writeFileSync("track.en-orig.json3",JSON.stringify({events:[{tStartMs:0,segs:[{utf8:"original fallback"}]}]}));
console.log(JSON.stringify({availability:"public",duration:90,title:"Fallback",upload_date:"20260101",language:"fr"}));`);
  write("claude", `#!/usr/bin/env node
const fs=require("fs"),a=process.argv,file=a[a.indexOf("--system-prompt-file")+1];
const system=fs.readFileSync(file,"utf8"),prompt=fs.readFileSync(0,"utf8");
fs.appendFileSync(${JSON.stringify(path.join(cwd, "requests"))},JSON.stringify({file,system,prompt})+"\\n");
console.log('{"skip":true}');`);
  const out = await run();
  assert.deepEqual(downloads.sort(), ["/track/asr?lang=en&fmt=json3", "/track/asr?lang=en&fmt=json3", "/track/manual?lang=en&fmt=json3"]);
  assert.deepEqual(players.filter(([k]) => k === "m").sort(), [["m", "ANDROID", "20.10.38"], ["m", "WEB", "2.20250101.00.00"]]);
  assert.match(out, /fff skipped: no English captions/);
  assert.match(out, /ooo skipped: outside date window/);
  assert.match(out, /sss skipped: too short/);
  for (const k of "puvi") assert.ok(out.includes(k.repeat(11) + " skipped: unavailable"));
  assert.equal([...read("fallback")].sort().join(""), "lnxz");
  const requests = read("requests").trim().split("\n").map((s) => JSON.parse(s));
  assert.equal(requests.length, 4);
  assert.equal(new Set(requests.map((r) => r.system)).size, 1);
  assert.ok(requests.some((r) => r.prompt.includes("Video: Fallback\n[0] original fallback")));
  for (const { file, system, prompt } of requests) {
    assert.match(system, /Topics:\nsales \|/);
    assert.doesNotMatch(system, /Sam|Today is|Video:|line10/);
    assert.doesNotMatch(prompt, /Topics:/);
    if (!prompt.includes("Video: Fallback"))
      assert.match(prompt, /Expert: Sam[^]*Upload date \(YYYYMMDD\): 20200101[^]*Video: Talk [mab]\n\[0\] line0 line10\n\[15\] line15/);
    assert.ok(!fs.existsSync(path.dirname(file)));
  }
}

async function fallbackMetadata(t) {
  const { cwd, env, write, read } = fixture(t);
  const sam = { slug: "sam", name: "Sam", channels: [], videos: [..."osm"].map((c) => c.repeat(11)), since: "2020-01-01", minMinutes: 1 };
  write("vault/experts.json", JSON.stringify({ experts: [sam] }));
  write("yt-dlp", `#!/usr/bin/env node
const fs=require("fs"),a=process.argv,key=a.at(-1).slice(-1),langs=a[a.indexOf("--sub-langs")+1];
if(!a.includes("--print") || !a.includes("--write-subs") || a.includes("--match-filter")) process.exit(1);
fs.appendFileSync(${JSON.stringify(path.join(cwd, "asked"))},key+":"+langs+"\\n");
if(key==="m" && langs.split(",").includes("en"))
  fs.writeFileSync("track.en.json3",JSON.stringify({events:[{tStartMs:0,segs:[{utf8:"manual fallback"}]}]}));
console.log(JSON.stringify({availability:"public",duration:key==="s"?59:90,title:"T",upload_date:key==="o"?"20191231":"20200101",language:"en-AU"}));`);
  write("claude", `#!/usr/bin/env node
if(require("fs").readFileSync(0,"utf8").includes("manual fallback")) console.log('{"skip":true}');`);
  const { stdout } = await promisify(execFile)(process.execPath, ["gurus.mjs", "update", "--pause", "1"], { cwd, env });
  assert.match(stdout, /ooo skipped: outside date window/);
  assert.match(stdout, /sss skipped: too short/);
  assert.match(stdout, /mmm skipped: no teaching confirmed/);
  assert.match(read("asked"), /^o:en-orig\ns:en-orig\nm:en-orig\nm:en,[^\n]+\n$/);
}

async function consecutiveRefusals(t) {
  const { cwd, run, write, read, configure } = await localYoutube(t, async (req, res) => {
    let body = "";
    for await (const chunk of req) body += chunk;
    const { videoId } = JSON.parse(body);
    if ("ce".includes(videoId[0])) {
      return res.end(JSON.stringify({ playabilityStatus: { status: "OK" }, videoDetails: { videoId, isPrivate: true } }));
    }
    res.writeHead(500).end();
  });
  // w is refused, a gets captions but the model fails. Then b, d and f are refused
  // with private videos in between. The queue must reach f and stop before g.
  configure({ videos: [..."wabcdefg"].map((c) => c.repeat(11)) });
  write("yt-dlp", `#!/usr/bin/env node
const fs=require("fs"),key=process.argv.at(-1).slice(-1);
fs.appendFileSync(${JSON.stringify(path.join(cwd, "attempts"))},key);
if(key!=="a"){console.error("HTTP 429");process.exit(1)}
fs.writeFileSync("track.en-orig.json3",JSON.stringify({events:[{tStartMs:0,segs:[{utf8:"hello"}]}]}));
console.log(JSON.stringify({availability:"public",duration:90,title:"A",upload_date:"20260101"}));`);
  write("claude", '#!/usr/bin/env node\nconsole.log("invalid");');
  const out = await run("--pause", "1");
  assert.match(out, /aaa skipped: invalid model reply/);
  assert.match(out, /ccc skipped: unavailable[^]*eee skipped: unavailable[^]*fff skipped: yt-dlp: rate limited/);
  assert.equal(read("attempts"), "wabdf");
}

async function directBackoff(t) {
  await Promise.all(["feed", "player", "caption"].map(async (where) => {
    const calls = [];
    const { cwd, run, write, read, configure } = await localYoutube(t, async (req, res) => {
      if (req.url.startsWith("/feeds/") || req.url.startsWith("/track")) {
        calls.push(req.url.startsWith("/feeds/") ? "feed" : "caption");
        return res.writeHead(429).end();
      }
      let body = "";
      for await (const chunk of req) body += chunk;
      const { videoId } = JSON.parse(body);
      calls.push(videoId[0]);
      if (where === "player") return res.writeHead(429).end();
      const track = { languageCode: "en", baseUrl: "http://" + req.headers.host + "/track?fmt=srv3" };
      res.end(JSON.stringify({
        playabilityStatus: { status: "OK" },
        videoDetails: { videoId, title: "Talk", lengthSeconds: "90", isPrivate: false },
        microformat: { playerMicroformatRenderer: { isUnlisted: false, publishDate: "2026-01-01" } },
        captions: { playerCaptionsTracklistRenderer: { captionTracks: [track] } },
      }));
    });
    const feed = where === "feed";
    fs.mkdirSync(path.join(cwd, "vault/videos/sam"), { recursive: true });
    write("vault/videos/sam/zzzzzzzzzzz.md", "date: 20230101\n");
    configure({
      videos: ["aaaaaaaaaaa", "bbbbbbbbbbb"],
      channels: feed ? ["@sam"] : [], tabs: ["videos"], channelIds: feed ? { "@sam": "UC" + "s".repeat(22) } : {},
    });
    write("yt-dlp", `#!/usr/bin/env node
const fs=require("fs"),a=process.argv,listing=a.includes("--flat-playlist");
fs.appendFileSync(${JSON.stringify(path.join(cwd, "fallback"))},listing?"L":a.at(-1).slice(-1));
if(!listing)console.log(JSON.stringify({availability:"public",duration:90,title:"T",upload_date:"20260101",language:"fr"}));`);
    await run("--pause", "1");
    assert.deepEqual(calls, feed ? ["feed"] : where === "player" ? ["a", "a"] : ["a", "a", "caption"]);
    assert.equal(read("fallback"), feed ? "Lab" : "ab");
  }));
}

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
  // The listing only keeps the last four weeks, so a fixed date would stop passing.
  const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10).replaceAll("-", "");
  write("yt-dlp", `#!/usr/bin/env node
const a=process.argv;
if(a.at(-1).includes("@zoe")){setTimeout(()=>{console.error("HTTP 429");process.exit(1);},150);}
else console.log(JSON.stringify({id:"bbbbbbbbbbb",view_count:142901,upload_date:"${yesterday}"}));`);
  const dry = run("update", "--dry-run");
  assert.match(dry, /zoe listing skipped: yt-dlp: rate limited/);
  assert.match(dry, /sam 1 bbbbbbbbbbb/);
  const full = run("update");
  assert.match(full, /sam 0 added/);
  assert.match(full, /0 pages changed/);
});
