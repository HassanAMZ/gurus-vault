import test, { after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(here, "..");
const read = (...p) => fs.readFileSync(path.join(repo, ...p), "utf8");
const roomFile = read("skills", "panel", "room.html");
const css = read("site", "src", "site.css").replace(/\/\*[\s\S]*?\*\//g, "");
const panel = JSON.parse(read("examples", "raise-prices.json"));

// ------------------------------------------------ a very small DOM
// Enough of one to run the room and the page's inline scripts under Node.

class Text {
  constructor(v) { this.textContent = String(v); }
}
class El {
  constructor(tag) {
    Object.assign(this, { tagName: String(tag).toUpperCase(), childNodes: [], attrs: {}, listeners: {}, style: {}, dataset: {}, className: "" });
  }
  appendChild(n) { this.childNodes.push(n); n.parent = this; return n; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return this.attrs[k] ?? null; }
  removeAttribute(k) {
    delete this.attrs[k];
    if (k.startsWith("data-")) delete this.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())];
  }
  addEventListener(type, fn) { (this.listeners[type] ??= []).push(fn); }
  fire(type) { for (const fn of this.listeners[type] || []) fn({ type, target: this, preventDefault() {}, stopPropagation() {} }); }
  get firstChild() { return this.childNodes[0]; }
  // As in a browser: setting it leaves one text node, or none for "".
  get textContent() { return this.childNodes.map((n) => n.textContent).join(""); }
  set textContent(v) { this.childNodes = String(v) ? [new Text(v)] : []; }
  get children() { return this.childNodes.filter((n) => n instanceof El); }
  set innerHTML(v) { throw new Error(`innerHTML used: ${v}`); }
  find(test) { return this.children.flatMap((n) => [...(test(n) ? [n] : []), ...n.find(test)]); }
}
const byClass = (el, name) => el.find((n) => n.className.split(" ").includes(name));

function loadRoom() {
  const timers = new Map();
  let id = 0;
  const document = {
    createElement: (t) => new El(t),
    createElementNS: (_, t) => new El(t),
    createTextNode: (t) => new Text(t),
  };
  const window = {};
  vm.runInNewContext(/<script id="room-js">([\s\S]*?)<\/script>/.exec(roomFile)[1], {
    window, document, isFinite,
    setTimeout: (fn, ms) => { timers.set(++id, { fn, ms }); return id; },
    clearTimeout: (t) => timers.delete(t),
  });
  return { mount: window.GurusRoom.mount, timers };
}

// ------------------------------------------------ the panel room

test("a turn is one text node, however long it is, and never HTML", () => {
  const says = `<img src=x onerror=alert(1)> ${"word ".repeat(400)}end`;
  const { mount } = loadRoom();
  const root = new El("div");
  mount(root, { ...panel, opening: [{ ...panel.opening[0], says }] }).go(1);
  const [p, ...more] = byClass(root, "gv-says");
  assert.equal(more.length, 0);
  assert.equal(p.children.length, 0, "no element per word");
  assert.equal(p.childNodes.length, 1, "one text node");
  assert.equal(p.textContent, says);
  assert.doesNotMatch(roomFile, /--i\b|\.gv-says span/);
});

test("the text fades in once, and not at all with reduced motion", () => {
  const roomCss = /<style id="room-css">([\s\S]*?)<\/style>/.exec(roomFile)[1];
  assert.match(roomCss, /\.gv-says \{[^}]*animation: gv-in \.28s ease-out both;/);
  assert.match(roomCss, /@media \(prefers-reduced-motion: reduce\) \{\s*\.gv-says \{ animation: none; \}/);
});

test("mounting again in the same place leaves no timer behind", () => {
  const { mount, timers } = loadRoom();
  const root = new El("div");
  const play = () => byClass(root, "is-main")[0].fire("click"); // "Start the meeting"
  const first = mount(root, panel);
  assert.equal(timers.size, 0);
  play();
  assert.equal(timers.size, 1);
  const second = mount(root, panel);
  assert.equal(timers.size, 0, "the first meeting's timer is cleared");
  play();
  assert.equal(timers.size, 1);
  first.stop();
  assert.equal(timers.size, 1, "an old handle can't stop the new meeting");
  second.stop();
  assert.equal(timers.size, 0);
});

test("gurus.mjs room still writes a page that works on its own", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gv-room-"));
  try {
    const out = path.join(dir, "panel.html");
    execFileSync(process.execPath, ["gurus.mjs", "room", "examples/raise-prices.json", "--out", out], { cwd: repo });
    const page = fs.readFileSync(out, "utf8");
    assert.deepEqual(JSON.parse(/<script id="panel-data" type="application\/json">([\s\S]*?)<\/script>/.exec(page)[1]), panel);
    assert.match(page, /<style id="room-font">@font-face\{[^}]*src:url\(data:font\/woff2;base64,/);
    assert.doesNotMatch(page, /__PANEL_JSON__|<(?:script|link|img)[^>]+(?:src|href)="https?:/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

// ------------------------------------------------ the landing page

// Built in a temp copy, so a test run never touches the repo's own site/dist.
let built, temp;
after(() => { if (temp) fs.rmSync(temp, { recursive: true, force: true }); });
function page() {
  if (built) return built;
  temp = fs.mkdtempSync(path.join(os.tmpdir(), "gv-site-"));
  for (const name of fs.readdirSync(repo)) if (name !== "site" && name !== ".git") fs.symlinkSync(path.join(repo, name), path.join(temp, name));
  const site = path.join(temp, "site");
  fs.cpSync(here, site, { recursive: true, mode: fs.constants.COPYFILE_FICLONE, filter: (f) => f !== path.join(here, "dist") });
  execFileSync(process.execPath, [path.join(site, "build.mjs")], {
    stdio: "pipe", env: { ...process.env, GURUS_BUILD_WORKERS: "1" },
  });
  return (built = fs.readFileSync(path.join(site, "dist", "index.html"), "utf8"));
}
const film = () => /<section class="wrap" id="film"[\s\S]*?<\/section>/.exec(page())[0];

test("the page builds with every placeholder filled", () => {
  assert.doesNotMatch(page(), /\{\{\w+\}\}/);
  for (const id of ["film", "panel", "search", "experts", "faq"]) assert.equal(page().split(`id="${id}"`).length, 2, `#${id}`);
});

test("the film's poster and captions are not in the page's first requests", () => {
  const live = film().replace(/<noscript>[\s\S]*?<\/noscript>/g, "");
  const tag = /<video[^>]*>/.exec(live)[0];
  assert.doesNotMatch(tag, /\sposter=/);
  assert.match(tag, /preload="none"/);
  assert.doesNotMatch(live, /<track/);
  assert.match(film(), /<noscript>[\s\S]*<video[^>]* poster=[\s\S]*<track [^>]*default>[\s\S]*<\/noscript>/, "without scripts it is a plain video with captions");
});

function runFilm({ phone = false, observer = true, currentSrc = "" } = {}) {
  const video = Object.assign(new El("video"), { currentSrc }), observers = [];
  for (const [, k, v] of /<video[^>]*>/.exec(film())[0].matchAll(/data-([\w-]+)="([^"]*)"/g)) video.dataset[k.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = v;
  class IntersectionObserver {
    constructor(fn, opts) { Object.assign(this, { fn, opts, on: false }); observers.push(this); }
    observe() { this.on = true; }
    disconnect() { this.on = false; }
  }
  const window = observer ? { IntersectionObserver } : {};
  vm.runInNewContext(/<script>([\s\S]*?)<\/script>/.exec(film())[1], {
    window, ...window, matchMedia: () => ({ matches: phone }),
    document: { currentScript: { previousElementSibling: video }, createElement: (t) => new El(t) },
  });
  return { video, observers };
}
const loaded = (video, poster) => {
  assert.equal(video.poster, poster);
  assert.equal(video.childNodes.length, 1, "one captions track");
  const { tagName, kind, src, srclang, label } = video.childNodes[0];
  assert.deepEqual({ tagName, kind, src, srclang, label, on: video.childNodes[0].default }, { tagName: "TRACK", kind: "captions", src: "/film/gurus-vault.vtt", srclang: "en", label: "English", on: true });
};

test("the one matching poster and the captions load when the film gets near", () => {
  for (const [phone, poster] of [[true, "/film/gurus-vault-poster-phone.v2.webp"], [false, "/film/gurus-vault-poster.v2.webp"]]) {
    const { video, observers: [io] } = runFilm({ phone });
    assert.equal(io.opts.rootMargin, "400px 0px");
    io.fn([{ isIntersecting: false }]);
    assert.equal(video.poster, undefined);
    io.fn([{ isIntersecting: true }]);
    loaded(video, poster);
    assert.equal(io.on, false);
    video.fire("play");
    loaded(video, poster);
  }
});

test("the poster matches the cut the browser picked, even after a resize", () => {
  for (const [phone, file, poster] of [
    [false, "gurus-vault-phone.mp4", "gurus-vault-poster-phone.v2.webp"],
    [false, "gurus-vault-phone.v2.av1.mp4", "gurus-vault-poster-phone.v2.webp"],
    [true, "gurus-vault.mp4", "gurus-vault-poster.v2.webp"],
    [true, "gurus-vault.v2.av1.mp4", "gurus-vault-poster.v2.webp"],
  ]) {
    const { video, observers: [io] } = runFilm({ phone, currentSrc: `https://gurus-vault.crisper.io/film/${file}` });
    io.fn([{ isIntersecting: true }]);
    loaded(video, `/film/${poster}`);
  }
});

test("play, focus or hover attaches the default captions track early, and so does a browser with no observer", () => {
  for (const type of ["play", "focus", "pointerenter"]) {
    const { video } = runFilm();
    video.fire(type);
    loaded(video, "/film/gurus-vault-poster.v2.webp");
  }
  loaded(runFilm({ observer: false }).video, "/film/gurus-vault-poster.v2.webp");
});

test("the stylesheet keeps the costly effects out", () => {
  assert.doesNotMatch(css, /backdrop-filter/);
  assert.doesNotMatch(css, /feTurbulence|<filter|%3Cfilter/i);
  assert.doesNotMatch(/\nbody \{[^}]*\}/.exec(css)[0], /text-rendering/);
  assert.match(css, /h1, \.h2 \{ text-rendering: optimizeLegibility; \}/);
});
