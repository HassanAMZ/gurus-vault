(function () {
  "use strict";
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
  var panels = JSON.parse($("#panels").textContent), roomEl = $("#room"), room = null;
  var picks = all(".picker [data-panel]");
  function show(slug) {
    if (room) room.stop();
    room = window.GurusRoom.mount(roomEl, panels[slug], { heading: "h3" });
    picks.forEach(function (p) { var on = p.getAttribute("data-panel") === slug; p.setAttribute("aria-checked", on); p.tabIndex = on ? 0 : -1; });
  }
  picks.forEach(function (p, i) {
    p.addEventListener("click", function () { show(p.getAttribute("data-panel")); });
    p.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault(); e.stopPropagation();
      var n = picks[(i + d + picks.length) % picks.length];
      n.focus(); show(n.getAttribute("data-panel"));
    });
  });
  show(picks[0].getAttribute("data-panel"));

  // ---------------------------------------------------- search
  // Begin shared search.
  var STOP = new Set("a an the and or of to in on for with my our your is are be do does should would could can i we it this that how what when which who why if at by from as not no vs so than then them they you me us about into more less have has had will was were yes its their there his her he she but all one out up get got just also only because any each".split(" "));
  function stem(w) {
    if (STOP.has(w)) return "";
    return w.length > 4 ? w.replace(/(ing|es|ed|s|e)$/, "") : w;
  }
  // The build runs this same, DOM-free function to produce the preset results.
  function createSearch(meta, chunk) {
    var words = new Set(meta.words.split(" ")), split = new Set(meta.split.split(" "));
    var score, rare, touchedGen, seenGen, touched, hits, qGen = 0, tGen = 0;
    function terms(query) {
      var out = [];
      var raw = query.toLowerCase().match(/[a-z0-9]+/g) || [];
      for (var i = 0; i < raw.length && out.length < 6; i++) {
        var w = stem(raw[i]);
        if (w.length > 1 && out.indexOf(w) < 0) out.push(w);
      }
      return out;
    }
    function key(t) {
      var prefix = t.slice(0, 2);
      return t.length > 2 && split.has(prefix) ? t.slice(0, 3) : prefix;
    }
    function better(a, b) {
      return rare[b] - rare[a] || score[b] - score[a] || a - b;
    }
    function rank(queryTerms, files) {
      // Allocate once, on the first non-preset search. Stamps avoid clearing N
      // entries between queries, even for a term with just one posting.
      if (!score) {
        score = new Uint16Array(meta.n);
        rare = new Float64Array(meta.n);
        touchedGen = new Uint32Array(meta.n);
        seenGen = new Uint32Array(meta.n);
        touched = new Uint32Array(meta.n);
        hits = new Uint32Array(meta.n);
      }
      if (!(qGen = (qGen + 1) >>> 0)) { touchedGen.fill(0); qGen = 1; }
      var count = 0, best = 0;
      queryTerms.forEach(function (t, index) {
        var bytes = files[index], pos = 0, len = 0;
        if (!bytes) return;
        if (!(tGen = (tGen + 1) >>> 0)) { seenGen.fill(0); tGen = 1; }
        function read() {
          var n = 0, shift = 0, b;
          do {
            if (pos >= bytes.length || shift > 28) throw new Error("Invalid posting");
            b = bytes[pos++]; n |= (b & 127) << shift; shift += 7;
          } while (b & 128);
          return n >>> 0;
        }
        // Compare ASCII stems in place. No decoded strings or posting lists.
        for (var left = read(); left; left--) {
          var size = read(), match = t.length > 2 ? size >= t.length : size === t.length;
          for (var j = 0; match && j < t.length; j++) match = bytes[pos + j] === t.charCodeAt(j);
          pos += size;
          var id = 0, points = size === t.length ? 101 : 100;
          for (var n = read(); n; n--) {
            id += read();
            if (id >= meta.n) throw new Error("Unknown note");
            if (!match || seenGen[id] === tGen) continue;
            seenGen[id] = tGen;
            hits[len++] = id;
            if (touchedGen[id] !== qGen) {
              touchedGen[id] = qGen;
              touched[count++] = id;
              score[id] = rare[id] = 0;
            }
            score[id] += points;
            if (score[id] > best) best = score[id];
          }
        }
        if (pos !== bytes.length) throw new Error("Invalid shard length");
        var weight = Math.log(1 + meta.n / (1 + len));
        for (var h = 0; h < len; h++) rare[hits[h]] += weight;
      });
      var need = Math.floor(best / 100), total = 0, ids = [];
      for (var i = 0; i < count; i++) {
        var id = touched[i];
        if (score[id] < need * 100) continue;
        total++;
        if (ids.length === 60 && better(id, ids[59]) >= 0) continue;
        var at = Math.min(ids.length, 59);
        while (at && better(id, ids[at - 1]) < 0) {
          ids[at] = ids[at - 1]; at--;
        }
        ids[at] = id;
      }
      return { ids: ids, total: total, need: need };
    }
    function chunks(ids, experts) {
      var chosen = [], counts = [];
      for (var i = 0; i < ids.length && chosen.length < 8; i++) {
        var id = ids[i], who = experts ? experts[id] : id, c = Math.floor(id / chunk);
        if ((counts[who] || 0) >= 3) continue;
        counts[who] = (counts[who] || 0) + 1;
        if (chosen.indexOf(c) < 0) chosen.push(c);
      }
      // Keep phrase lookahead even when very few experts match.
      for (var j = 0; j < ids.length && chosen.length < 8; j++) {
        var extra = Math.floor(ids[j] / chunk);
        if (chosen.indexOf(extra) < 0) chosen.push(extra);
      }
      return chosen;
    }
    function select(query, ranked, parts) {
      var phrase = (query.toLowerCase().match(/[a-z0-9]+/g) || []).join(" "), rows = [], counts = [];
      ranked.ids.forEach(function (id, rank) {
        var part = parts.get(Math.floor(id / chunk));
        if (!part) return;
        var d = part.d[id % chunk], v = part.v[d[0]];
        rows.push({ d: d, v: v, s: (d[2].toLowerCase().indexOf(phrase) >= 0 ? 1000 : 0) - rank - (d[3] ? 6 : 0) - d[2].length / 30 });
      });
      rows.sort(function (a, b) { return b.s - a.s; });
      var items = [];
      for (var i = 0; i < rows.length && items.length < 8; i++) {
        var r = rows[i], who = r.v[0];
        counts[who] = (counts[who] || 0) + 1;
        if (counts[who] <= 3) items.push([r.d, r.v]);
      }
      return { total: ranked.total, need: ranked.need, items: items };
    }
    return { terms: terms, key: key, words: words, rank: rank, chunks: chunks, select: select };
  }
  // End of shared search.

  var engine = createSearch(GV.meta, GV.chunk), active;
  var form = $("#ask"), input = $("#q"), status = $("#status"), results = $("#results");
  var shards = new Map(), chunks = new Map(), expertTable = new Map();
  function get(run, url, cache, limit) {
    if (cache.has(url)) {
      var value = cache.get(url);
      cache.delete(url); cache.set(url, value);
      return Promise.resolve(value);
    }
    // Pending work belongs only to this run. A replacement can immediately
    // request the same URL, even before the old rejection has been delivered.
    if (run.pending.has(url)) return run.pending.get(url);
    var ctrl = new AbortController();
    function abort() { ctrl.abort(); }
    run.signal.addEventListener("abort", abort);
    var timer = setTimeout(abort, 6000);
    function release() {
      clearTimeout(timer);
      run.signal.removeEventListener("abort", abort);
      run.pending.delete(url);
    }
    var request = fetch(url, { signal: ctrl.signal }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return cache === chunks ? r.json() : r.arrayBuffer().then(function (b) { return new Uint8Array(b); });
    }).then(function (data) {
      release();
      if (ctrl.signal.aborted || (cache === expertTable && data.length !== GV.meta.n)) throw new Error("Incomplete search");
      cache.set(url, data);
      if (cache.size > limit) cache.delete(cache.keys().next().value);
      return data;
    }, function (err) { release(); throw err; });
    run.pending.set(url, request);
    return request;
  }
  function settled(requests) {
    if (Promise.allSettled) return Promise.allSettled(requests);
    return Promise.all(requests.map(function (p) {
      return p.then(function (value) { return { status: "fulfilled", value: value }; }, function () { return { status: "rejected" }; });
    }));
  }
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
  function render(data, terms) {
    if (!data.total) { status.textContent = "Nothing for that. Search matches words, so try the words an expert would say out loud."; return; }
    var fragment = document.createDocumentFragment();
    data.items.forEach(function (item) {
      var d = item[0], v = item[1], li = el("li"), who = el("div", "who", GV.meta.experts[v[0]] || "");
      who.appendChild(el("span", "", (d[3] ? "Real case from: " : "") + v[1]));
      li.appendChild(who); li.appendChild(marked(d[2], terms));
      var yt = /^[\w-]{11}$/.test(d[0]) && !v[3], a = el("a");
      a.href = yt ? "https://www.youtube.com/watch?v=" + d[0] + (d[1] ? "&t=" + d[1] + "s" : "") : v[3];
      if (/^https?:\/\//.test(a.getAttribute("href") || "")) {
        a.target = "_blank"; a.rel = "noopener noreferrer";
        a.appendChild(el("b", "", "▶ " + clock(d[1]))); a.appendChild(el("span", "", "Watch this moment")); a.appendChild(el("span", "sr", " (opens in a new tab)"));
        li.appendChild(a);
      }
      fragment.appendChild(li);
    });
    results.appendChild(fragment);
    var total = data.total, shown = data.items.length;
    var loose = data.need < terms.length ? " No single note has all your words, so these match " + data.need + " of " + terms.length + "." : "";
    status.textContent = (total > shown ? "Showing " + shown + " of " + (total < 1000 ? total : total.toLocaleString("en-US")) + " matching notes." : total + (total === 1 ? " matching note." : " matching notes.")) + loose;
  }
  function search(query) {
    if (active) active.abort();
    active = new AbortController();
    var run = { signal: active.signal, pending: new Map() };
    var terms = engine.terms(query);
    results.textContent = "";
    if (!terms.length) { status.textContent = "Type a word or two, like “raise prices”."; return; }
    if (Object.prototype.hasOwnProperty.call(GV.chips, query)) return render(GV.chips[query], terms);
    status.textContent = "Searching…";
    var files = terms.map(function (t) {
      var key = engine.key(t);
      return engine.words.has(key) ? get(run, "/search/w/" + key + ".bin", shards, 64) : null;
    });
    // The expert table improves chunk selection but isn't needed to rank.
    files.push(get(run, "/search/ex.bin", expertTable, 1).catch(function () { return null; }));
    return Promise.all(files).then(function (data) {
      if (run.signal.aborted) return;
      var ranked;
      try { ranked = engine.rank(terms, data); }
      catch (err) {
        // A truncated binary body can arrive with a successful HTTP status.
        terms.forEach(function (t) { shards.delete("/search/w/" + engine.key(t) + ".bin"); });
        throw err;
      }
      if (!ranked.total) return render(ranked, terms);
      var parts = new Map(), experts = data[terms.length];
      function load(keys, retry) {
        return settled(keys.map(function (c) { return get(run, "/search/c/" + c + ".json", chunks, 128); })).then(function (responses) {
          if (run.signal.aborted) return;
          responses.forEach(function (r, i) { if (r.status === "fulfilled") parts.set(keys[i], r.value); });
          if (!parts.size) throw new Error("No notes loaded");
          var result = engine.select(query, ranked, parts);
          // One bounded backfill pass if a missing chunk cost us a visible row.
          if (!retry && parts.size < keys.length && result.items.length < 8) {
            var available = ranked.ids.filter(function (id) {
              var c = Math.floor(id / GV.chunk);
              return parts.has(c) || keys.indexOf(c) < 0;
            });
            var more = engine.chunks(available, experts).filter(function (c) { return !parts.has(c); });
            if (more.length) return load(more, true);
          }
          render(result, terms);
        });
      }
      return load(engine.chunks(ranked.ids, experts), false);
    }).catch(function () {
      if (run.signal.aborted) return;
      active.abort();
      status.textContent = "Search didn't load. Check your connection and try again.";
    });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); search(input.value || input.placeholder); if (!input.value) input.value = input.placeholder; });
  all(".chips [data-q]").forEach(function (c) { c.addEventListener("click", function () { input.value = c.getAttribute("data-q"); search(input.value); }); });
})();
