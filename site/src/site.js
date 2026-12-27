export const STOP = "a an the and or of to in on for with my our your is are be do does should would could can i we it this that how what when which who why if at by from as not no vs so than then them they you me us about into more less have has had will was were yes its their there his her he she but all one out up get got just also only because any each".split(" ");
export const stem = function (w) { return w.length > 4 ? w.replace(/(ing|es|ed|s|e)$/, "") : w; };

export function termsFor(query) {
  const words = query.toLowerCase().match(/[a-z0-9]+/g) || [];
  return [...new Set(words.filter(w => w.length > 1 && !STOP.includes(w)).map(stem))].slice(0, 6);
}

// The old JSON shards visited words in insertion order (integer keys first).
// Only the first matching word in a note can earn the exact-word point.
export function matching(words, term) {
  return words.filter(([w]) => term.length > 2 ? w.startsWith(term) : w === term)
    .sort((a, b) => a[2] - b[2]);
}

export function scorer(n) {
  const gen = new Uint16Array(n), score = new Uint16Array(n), rare = new Float32Array(n);
  const touched = new Int32Array(n), mask = new Uint8Array(n);
  // At most six terms. Keep exact doubles per combination for Float32 ties.
  const weights = new Float64Array(64);
  let generation = 0;
  return function rank(terms, lists) {
    if (++generation > 65535) { gen.fill(0); generation = 1; }
    let count = 0, best = 0;
    for (let i = 0; i < terms.length; i++) {
      const bit = 1 << i;
      let hits = 0;
      for (const [word, ids] of lists[i]) {
        const points = word === terms[i] ? 101 : 100;
        for (let j = 0; j < ids.length; j++) {
          const id = ids[j];
          if (gen[id] !== generation) {
            gen[id] = generation;
            touched[count++] = id;
            score[id] = mask[id] = 0;
          } else if (mask[id] & bit) continue;
          mask[id] |= bit;
          hits++;
          score[id] += points;
          if (score[id] > best) best = score[id];
        }
      }
      const weight = Math.log(1 + n / (1 + hits));
      for (let m = 0; m < bit; m++) weights[m | bit] = weights[m] + weight;
    }
    const need = Math.floor(best / 100), ids = [];
    let total = 0;
    function compare(a, b) {
      return rare[b] - rare[a] || weights[mask[b]] - weights[mask[a]] || score[b] - score[a] || a - b;
    }
    // Keep only the best 60, even for a prefix matching tens of thousands.
    for (let i = 0; i < count; i++) {
      const id = touched[i];
      if (score[id] < need * 100) continue;
      total++;
      rare[id] = weights[mask[id]];
      if (ids.length === 60 && compare(id, ids[59]) >= 0) continue;
      let j = ids.length;
      if (j === 60) { ids.pop(); j--; }
      while (j && compare(id, ids[j - 1]) < 0) j--;
      ids.splice(j, 0, id);
    }
    return { ids, total, need };
  };
}

export function chunksFor(ids, ex, size) {
  const chunks = [], counts = new Uint8Array(256);
  for (const id of ids) {
    const c = Math.floor(id / size);
    if (chunks.includes(c) || counts[ex[id]] >= 3) continue;
    counts[ex[id]]++;
    chunks.push(c);
    if (chunks.length === 12) break;
  }
  return chunks;
}

export function selectRows(query, ids, lookup) {
  const phrase = (query.toLowerCase().match(/[a-z0-9]+/g) || []).join(" ");
  const rows = [], counts = new Uint8Array(256);
  ids.forEach((id, rank) => {
    const row = lookup(id);
    if (!row) return;
    const [d, v] = row;
    const bonus = d[2].toLowerCase().includes(phrase) ? 1000 : 0;
    rows.push({ d, v, s: bonus - rank - (d[3] ? 6 : 0) - d[2].length / 30 });
  });
  return rows.sort((a, b) => b.s - a.s).filter(r => ++counts[r.v[0]] <= 3).slice(0, 8)
    .map(({ d, v }) => ({ d, v }));
}

// RFC 1951 fallback for browsers without raw DecompressionStream support.
export function inflateRaw(src) {
  let bit = 0, used = 0, out = new Uint8Array(4096);
  function check(ok) { if (!ok) throw new Error("Invalid deflate stream"); }
  function read(n) {
    const i = bit >>> 3, shift = bit & 7;
    bit += n;
    check(bit <= src.length * 8);
    return ((src[i] | src[i + 1] << 8 | src[i + 2] << 16) >>> shift) & ((1 << n) - 1);
  }
  function emit(byte) {
    if (used === out.length) {
      const next = new Uint8Array(used * 2);
      next.set(out);
      out = next;
    }
    out[used++] = byte;
  }
  // Canonical Huffman codes grouped by bit length, in symbol order.
  function tree(lengths) {
    const levels = Array.from({ length: 16 }, () => []);
    lengths.forEach((len, symbol) => levels[len].push(symbol));
    let free = 1;
    for (let i = 1; i <= 15; i++) {
      free = free * 2 - levels[i].length;
      check(free >= 0);
    }
    return function symbol() {
      let code = 0;
      for (let i = 1; i <= 15; i++) {
        code = code * 2 + read(1);
        if (code < levels[i].length) return levels[i][code];
        code -= levels[i].length;
      }
      throw new Error("Invalid Huffman code");
    };
  }
  let last;
  do {
    last = read(1);
    const type = read(2);
    if (!type) {
      bit = (bit + 7) & ~7;
      const len = read(16);
      check((len ^ read(16)) === 65535);
      for (let i = 0; i < len; i++) emit(read(8));
      continue;
    }
    let literal, distance;
    if (type === 1) {
      literal = tree(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8));
      distance = tree(Array(32).fill(5));
    } else {
      check(type === 2);
      const l = read(5) + 257, d = read(5) + 1, count = read(4) + 4;
      const order = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
      const lengths = [], codes = Array(19).fill(0);
      for (let i = 0; i < count; i++) codes[order[i]] = read(3);
      const code = tree(codes);
      while (lengths.length < l + d) {
        const c = code();
        if (c < 16) lengths.push(c);
        else {
          check(c !== 16 || lengths.length);
          const repeat = c === 18 ? 11 + read(7) : 3 + read(c - 14);
          lengths.push(...Array(repeat).fill(c === 16 ? lengths[lengths.length - 1] : 0));
        }
      }
      check(l <= 286 && lengths.length === l + d && lengths[256]);
      literal = tree(lengths.slice(0, l));
      distance = tree(lengths.slice(l));
    }
    for (;;) {
      const c = literal();
      if (c === 256) break;
      if (c < 256) { emit(c); continue; }
      check(c <= 285);
      const i = c - 257, extra = (i >> 2) - 1;
      const len = i < 8 ? i + 3 : i === 28 ? 258 : 3 + ((4 + (i & 3)) << extra) + read(extra);
      const j = distance(), bits = (j >> 1) - 1;
      const back = j < 4 ? j + 1 : 1 + ((2 + (j & 1)) << bits) + read(bits);
      check(j < 30 && back <= used);
      for (let k = 0; k < len; k++) emit(out[used - back]);
    }
  } while (!last);
  check(Math.ceil(bit / 8) === src.length);
  return out.slice(0, used);
}

async function inflate(bytes) {
  let stream;
  try { stream = new DecompressionStream("deflate-raw"); }
  catch { return inflateRaw(bytes); }
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}

const decoder = new TextDecoder("utf-8", { fatal: true });
function reader(bytes) {
  let i = 0;
  function take(n) {
    if (i + n > bytes.length) throw new Error("Truncated index");
    const start = i;
    i += n;
    return bytes.subarray(start, i);
  }
  function number() {
    let value = 0;
    for (let shift = 0; shift <= 28 && i < bytes.length; shift += 7) {
      const b = bytes[i++];
      value += (b & 127) * 2 ** shift;
      if (b < 128) return value;
    }
    throw new Error("Invalid varint");
  }
  return { take, number, left: () => bytes.length - i };
}

export function decodeWords(bytes, n) {
  const r = reader(bytes), words = [];
  while (r.left()) {
    const word = decoder.decode(r.take(r.number())), order = r.number(), count = r.number();
    if (!count || count > n || count > r.left()) throw new Error("Invalid count");
    const ids = new Uint32Array(count);
    let id = 0;
    for (let i = 0; i < count; i++) {
      id += r.number();
      if (id >= n || (i && id <= ids[i - 1])) throw new Error("Invalid posting");
      ids[i] = id;
    }
    words.push([word, ids, order]);
  }
  return words;
}

export function decodeAux(bytes, n, chunk) {
  const r = reader(bytes), ex = new Uint8Array(n);
  for (let i = 0; i < n;) {
    const e = r.take(1)[0], len = r.number();
    if (!len || i + len > n) throw new Error("Invalid expert run");
    ex.fill(e, i, i + len);
    i += len;
  }
  const offsets = [0];
  while (offsets.length <= Math.ceil(n / chunk)) {
    const len = r.number();
    if (!len) throw new Error("Invalid chunk length");
    offsets.push(offsets[offsets.length - 1] + len);
  }
  return { ex, offsets, presets: JSON.parse(decoder.decode(r.take(r.left()))) };
}

const controller = () => typeof AbortController === "undefined" ? null : new AbortController();
class StaleIndex extends Error {}

async function request(url, start, end, size, signal) {
  const abort = controller();
  const combined = signal && abort && typeof AbortSignal.any === "function"
    ? AbortSignal.any([signal, abort.signal]) : null;
  let timer, cancel;
  const deadline = new Promise((_, reject) => {
    cancel = () => { abort?.abort(); reject(new Error("Search interrupted")); };
    timer = setTimeout(cancel, 15000);
    if (!combined) signal?.addEventListener("abort", cancel, { once: true });
  });
  async function download() {
    const options = { headers: { Range: "bytes=" + start + "-" + (end - 1) }, signal: combined || abort?.signal };
    let res = await fetch(url, options);
    // The immutable search headers can also cache a transient 404.
    if (res.status === 404) {
      res.body?.cancel().catch(() => {});
      res = await fetch(url, { ...options, cache: "reload" });
    }
    if (res.status !== 200 && res.status !== 206) {
      res.body?.cancel().catch(() => {});
      if (res.status === 404) throw new StaleIndex("The notes were updated. Reload the page to search.");
      throw new Error("HTTP " + res.status);
    }
    const body = new Uint8Array(await res.arrayBuffer());
    if (res.status === 200 && body.length === size) return { full: body };
    const m = /^bytes (\d+)-(\d+)\/(\d+)$/i.exec(res.headers.get("Content-Range"));
    if (res.status !== 206 || !m || +m[3] !== size || +m[1] > start || +m[2] < end - 1 ||
        +m[2] >= size || body.length !== +m[2] - +m[1] + 1) throw new Error("Invalid byte range");
    return { span: body.subarray(start - m[1], end - m[1]) };
  }
  try { return await Promise.race([download(), deadline]); }
  finally { clearTimeout(timer); if (!combined) signal?.removeEventListener("abort", cancel); }
}

// Serialize just the first probe per file. A stripping proxy must never
// receive twelve simultaneous requests for the same multi-megabyte body.
export function blocks(url, offsets, limit, decode) {
  const cache = new Map(), size = offsets[offsets.length - 1];
  let rangeOk = null, probe, full;
  async function load(i, signal) {
    const start = offsets[i], end = offsets[i + 1];
    // All waiters share one failure and one deadline. A new submission
    // can replace the probe of a search it just cancelled.
    if (probe && !probe.signal?.aborted) await probe.response;
    if (signal?.aborted) throw new Error("Cancelled");
    if (rangeOk === false) return (await full).subarray(start, end);
    // Chromium serializes concurrent ranges with the same HTTP cache key.
    // Keep the full-file fallback above keyed by the original URL.
    const response = request(url + "?" + i, start, end, size, signal);
    if (rangeOk === null) probe = { response, signal };
    try {
      const { span, full: body } = await response;
      if (body) {
        rangeOk = false;
        full = Promise.resolve(body);
        return body.subarray(start, end);
      }
      if (!full) rangeOk = true;
      return span;
    } finally {
      if (probe?.response === response) probe = null;
    }
  }
  return async function get(i, signal) {
    if (cache.has(i)) {
      const hit = cache.get(i);
      cache.delete(i);
      cache.set(i, hit);
      return hit;
    }
    const bytes = await load(i, signal);
    let value;
    try { value = decode(await inflate(bytes), i); }
    catch (err) {
      if (full && bytes.buffer === (await full).buffer) { full = null; rangeOk = null; }
      throw err;
    }
    cache.set(i, value);
    if (cache.size > limit) cache.delete(cache.keys().next().value);
    return value;
  };
}

export function engine({ search: { h, n, pb, aux }, chunk }) {
  const base = "/search/" + h + "/";
  const offsets = [0], rank = scorer(n);
  for (const [, length] of pb) offsets.push(offsets[offsets.length - 1] + length);
  const postings = blocks(base + "postings.bin", offsets, 64, (bytes, i) => {
    const list = decodeWords(bytes, n);
    if (list[0]?.[0] !== pb[i][0]) throw new Error("Invalid postings");
    return list;
  });
  const metadata = blocks(base + "aux.bin", [0, aux], 1, bytes => decodeAux(bytes, n, chunk));
  let pending, docs;
  function warm() {
    if (!pending) pending = metadata(0).then(data => {
      docs = blocks(base + "docs.bin", data.offsets, 128, (bytes, i) => {
        const part = JSON.parse(decoder.decode(bytes));
        if (part.d.length !== Math.min(chunk, n - i * chunk) ||
            !part.d.every((d, j) => typeof d[2] === "string" && part.v[d[0]]?.[0] === data.ex[i * chunk + j]))
          throw new Error("Invalid documents");
        return part;
      });
      return data;
    }).catch(err => { pending = null; throw err; });
    return pending;
  }
  async function search(query, terms, signal) {
    const { ex, presets } = await warm();
    query = query.toLowerCase().trim().replace(/\s+/g, " ");
    if (Object.prototype.hasOwnProperty.call(presets, query)) return presets[query];
    const reads = new Map();
    const groups = await Promise.all(terms.map(async term => {
      const parts = [];
      for (let i = 0; i < pb.length; i++) {
        if (pb[i][0] > term && !(term.length > 2 && pb[i][0].startsWith(term))) break;
        if (i + 1 < pb.length && pb[i + 1][0] <= term) continue;
        if (!reads.has(i)) reads.set(i, postings(i, signal));
        parts.push(reads.get(i));
      }
      return matching((await Promise.all(parts)).flat(), term);
    }));
    const { ids, total, need } = rank(terms, groups);
    const chunks = chunksFor(ids, ex, chunk);
    const parts = await Promise.allSettled(chunks.map(c => docs(c, signal)));
    const stale = parts.find(part => part.reason instanceof StaleIndex);
    if (stale) throw stale.reason;
    const rows = selectRows(query, ids, id => {
      const part = parts[chunks.indexOf(Math.floor(id / chunk))]?.value;
      if (!part) return;
      const d = part.d[id % chunk];
      return [d, part.v[d[0]]];
    });
    if (total && !rows.length) throw new Error("No chunks loaded");
    return { rows, total, need };
  }
  return { search, warm };
}

if (typeof window !== "undefined") {
  var GV = window.GV, $ = function (s, el) { return (el || document).querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // ---------------------------------------------------- copy and send
  var toast = $("#toast"), toastTimer;
  function say(text) {
    toast.textContent = text; toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, no) {
      var t = document.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy") ? ok() : no(); } catch (e) { no(e); }
      document.body.removeChild(t);
    });
  }
  all("[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      copy(GV.setup).then(function () {
        b.textContent = "Copied";
        say("Copied. Paste it into Claude Code or Codex.");
        setTimeout(function () { b.textContent = label; }, 2200);
      }, function () { say("Couldn't copy. Select the line and copy it by hand."); });
    });
  });
  all("[data-send]").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = "Paste this into Claude Code or Codex:\n\n" + GV.setup + "\n\n" + GV.site;
      if (navigator.share) navigator.share({ title: "Gurus Vault setup line", text: text }).catch(function () {});
      else location.href = "mailto:?subject=" + encodeURIComponent("Gurus Vault setup line") + "&body=" + encodeURIComponent(text);
    });
  });

  // ---------------------------------------------------- the panel
  var panels = null, roomEl = $("#room"), room = null;
  var picks = all(".picker [data-panel]");
  function show(slug) {
    if (room) room.stop();
    panels = panels || JSON.parse($("#panels").textContent);
    room = window.GurusRoom.mount(roomEl, panels[slug], { heading: "h3" });
    picks.forEach(function (p) { var on = p.getAttribute("data-panel") === slug; p.setAttribute("aria-checked", on); p.tabIndex = on ? 0 : -1; });
  }
  picks.forEach(function (p, i) {
    p.addEventListener("click", function () { show(p.getAttribute("data-panel")); });
    p.addEventListener("focus", first);
    p.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault(); e.stopPropagation();
      var n = picks[(i + d + picks.length) % picks.length];
      n.focus(); show(n.getAttribute("data-panel"));
    });
  });
  // The room is far below the fold, so it is built when someone gets near it.
  // #room keeps its height until then. A jump down the page needs its real height first.
  function first() { if (!room) show(picks[0].getAttribute("data-panel")); }
  all('a[href^="#"]').forEach(function (a) { a.addEventListener("click", first); });
  if (location.hash || !("IntersectionObserver" in window)) first();
  else new IntersectionObserver(function (seen, io) {
    if (seen.some(function (e) { return e.isIntersecting; })) { io.disconnect(); first(); }
  }, { rootMargin: "500px 0px" }).observe($("#panel"));

  // ---------------------------------------------------- search
  const form = $("#ask"), input = $("#q"), status = $("#status"), results = $("#results");
  const { warm, search: find } = engine(GV), experts = GV.search.ex;
  let run = 0, active;
  const prefetch = () => warm().catch(() => {});
  if (window.requestIdleCallback) window.requestIdleCallback(prefetch);
  else setTimeout(prefetch, 0);

  function clock(t) {
    var hh = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
    return (hh ? hh + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  // Marks the searched words in a line of plain text.
  function marked(text, stems) {
    var p = el("p"), re = new RegExp("(^|[^A-Za-z0-9])((?:" + stems.join("|") + ")[A-Za-z0-9]*)", "gi"), last = 0, m;
    while ((m = re.exec(text))) {
      var start = m.index + m[1].length;
      p.appendChild(document.createTextNode(text.slice(last, start)));
      p.appendChild(el("mark", "", m[2]));
      last = start + m[2].length;
    }
    p.appendChild(document.createTextNode(text.slice(last)));
    return p;
  }
  function search(query) {
    active?.abort();
    active = controller();
    const mine = ++run, terms = termsFor(query);
    results.textContent = "";
    if (!terms.length) { status.textContent = "Type a word or two, like “raise prices”."; return; }
    status.textContent = "Searching…";
    find(query, terms, active?.signal).then(({ rows, total, need }) => {
      if (mine !== run) return;
      if (!total) { status.textContent = "Nothing for that. Search matches words, so try the words an expert would say out loud."; return; }
      const shown = rows.length;
      rows.forEach(function (r) {
        var li = el("li"), who = el("div", "who", experts[r.v[0]] || "");
        who.appendChild(el("span", "", (r.d[3] ? "Real case from: " : "") + r.v[1]));
        li.appendChild(who); li.appendChild(marked(r.d[2], terms));
        var yt = /^[\w-]{11}$/.test(r.d[0]) && !r.v[3], a = el("a");
        a.href = yt ? "https://www.youtube.com/watch?v=" + r.d[0] + (r.d[1] ? "&t=" + r.d[1] + "s" : "") : r.v[3];
        if (/^https?:\/\//.test(a.getAttribute("href") || "")) {
          a.target = "_blank"; a.rel = "noopener noreferrer";
          a.appendChild(el("b", "", "▶ " + clock(r.d[1]))); a.appendChild(el("span", "", "Watch this moment")); a.appendChild(el("span", "sr", " (opens in a new tab)"));
          li.appendChild(a);
        }
        results.appendChild(li);
      });
      var loose = need < terms.length ? " No single note has all your words, so these match " + need + " of " + terms.length + "." : "";
      status.textContent = (total > shown ? "Showing " + shown + " of " + total.toLocaleString("en-US") + " matching notes." : total + (total === 1 ? " matching note." : " matching notes.")) + loose;
    }).catch(function (err) {
      if (mine === run) status.textContent = err instanceof StaleIndex ? err.message : "Search didn't load. Check your connection and try again.";
    });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); search(input.value || input.placeholder); if (!input.value) input.value = input.placeholder; });
  all(".chips [data-q]").forEach(function (c) { c.addEventListener("click", function () { input.value = c.getAttribute("data-q"); search(input.value); }); });
}
