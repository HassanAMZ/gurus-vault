import test from "node:test";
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

class El {
  constructor(tag) {
    Object.assign(this, { tagName: String(tag).toUpperCase(), childNodes: [], attrs: {}, listeners: {}, style: {}, dataset: {}, className: "", text: "" });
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
  get textContent() { return this.text + this.childNodes.map((n) => n.textContent).join(""); }
  set textContent(v) { this.childNodes = []; this.text = String(v); }
  set innerHTML(v) { throw new Error(`innerHTML used: ${v}`); }
  find(test) { return this.childNodes.flatMap((n) => [...(test(n) ? [n] : []), ...n.find(test)]); }
}
const byClass = (el, name) => el.find((n) => n.className.split(" ").includes(name));

function loadRoom() {
  const timers = new Map();
  let id = 0;
  const document = {
    createElement: (t) => new El(t),
    createElementNS: (_, t) => new El(t),
    createTextNode: (t) => { const n = new El("#text"); n.text = t; return n; },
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
  assert.equal(p.childNodes.length, 0, "no element per word");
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

let built;
const page = () => {
  if (!built) {
    execFileSync(process.execPath, [path.join(here, "build.mjs")], { stdio: "pipe" });
    built = fs.readFileSync(path.join(here, "dist", "index.html"), "utf8");
  }
  return built;
};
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

function runFilm({ phone = false, observer = true } = {}) {
  const video = new El("video"), observers = [];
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
  for (const [phone, poster] of [[true, "/film/gurus-vault-poster-phone.jpg"], [false, "/film/gurus-vault-poster.jpg"]]) {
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

test("pressing play always brings the captions, and so does a browser with no observer", () => {
  for (const type of ["play", "focus", "pointerenter"]) {
    const { video } = runFilm();
    video.fire(type);
    loaded(video, "/film/gurus-vault-poster.jpg");
  }
  loaded(runFilm({ observer: false }).video, "/film/gurus-vault-poster.jpg");
});

test("the stylesheet keeps the costly effects out", () => {
  assert.doesNotMatch(css, /backdrop-filter/);
  assert.doesNotMatch(css, /feTurbulence|<filter|%3Cfilter/i);
  assert.doesNotMatch(/\nbody \{[^}]*\}/.exec(css)[0], /text-rendering/);
  assert.match(css, /h1, \.h2 \{ text-rendering: optimizeLegibility; \}/);
});

test("boards skipped below the fold are all laid out for a jump to a section", () => {
  // Guessed heights above a target would land #faq thousands of pixels off on a phone.
  assert.match(css, /main:not\(:has\(:target\)\) > \.wrap:nth-of-type\(n\+3\) \{ content-visibility: auto;/);
  assert.equal(css.split("content-visibility").length, 2);
});

function runPanel({ hash = "", observer = true } = {}) {
  const js = read("site", "src", "site.js");
  const part = js.slice(js.indexOf("// ---------------------------------------------------- the panel"), js.indexOf("// ---------------------------------------------------- search"));
  const mounts = [], observers = [];
  const picks = ["raise-prices", "niche-down"].map((slug) => { const b = new El("button"); b.setAttribute("data-panel", slug); return b; });
  const link = new El("a");
  const found = { "#panels": { textContent: JSON.stringify({ "raise-prices": { n: 1 }, "niche-down": { n: 2 } }) }, "#room": new El("div"), "#panel": new El("section") };
  class IntersectionObserver {
    constructor(fn, opts) { Object.assign(this, { fn, opts }); observers.push(this); }
    observe(el) { this.el = el; }
    disconnect() { this.off = true; }
  }
  const window = { GurusRoom: { mount: (_, p) => { const m = { n: p.n, stopped: false, stop() { m.stopped = true; } }; mounts.push(m); return m; } } };
  if (observer) window.IntersectionObserver = IntersectionObserver;
  vm.runInNewContext(part, { window, location: { hash }, IntersectionObserver, $: (s) => found[s], all: (s) => (s === ".picker [data-panel]" ? picks : s === 'a[href^="#"]' ? [link] : []) });
  return { mounts, observers, picks, link, found };
}

test("the room is built when someone gets near it, asks for it or jumps down the page", () => {
  const near = runPanel();
  assert.equal(near.mounts.length, 0);
  assert.equal(near.observers[0].opts.rootMargin, "500px 0px");
  assert.equal(near.observers[0].el, near.found["#panel"]);
  near.observers[0].fn([{ isIntersecting: false }], near.observers[0]);
  assert.equal(near.mounts.length, 0);
  near.observers[0].fn([{ isIntersecting: true }], near.observers[0]);
  near.picks[0].fire("focus");
  assert.deepEqual(near.mounts.map((m) => m.n), [1], "built once");
  assert.equal(near.observers[0].off, true);

  for (const start of [{ hash: "#panel" }, { hash: "#faq" }, { observer: false }]) assert.equal(runPanel(start).mounts.length, 1);
  const jump = runPanel();
  jump.link.fire("click");
  assert.equal(jump.mounts.length, 1);

  const pick = runPanel();
  pick.picks[1].fire("click");
  assert.deepEqual(pick.mounts.map((m) => m.n), [2]);
  assert.equal(pick.picks[1].getAttribute("aria-checked"), "true");
  pick.observers[0].fn([{ isIntersecting: true }], pick.observers[0]);
  assert.deepEqual(pick.mounts.map((m) => [m.n, m.stopped]), [[2, false]], "scrolling on keeps the meeting they picked");
});
