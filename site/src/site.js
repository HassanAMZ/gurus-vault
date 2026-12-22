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
  // A word search over static files (see buildSearch in site/build.mjs).
  var STOP = "a an the and or of to in on for with my our your is are be do does should would could can i we it this that how what when which who why if at by from as not no vs so than then them they you me us about into more less have has had will was were yes its their there his her he she but all one out up get got just also only because any each".split(" ");
  var stem = function (w) { return w.length > 4 ? w.replace(/(ing|es|ed|s|e)$/, "") : w; };
  var cache = {}, form = $("#ask"), input = $("#q"), status = $("#status"), results = $("#results"), run = 0, experts = null;
  function get(url) {
    return cache[url] || (cache[url] = fetch(url).then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function (e) { delete cache[url]; throw e; }));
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
  function search(query) {
    var mine = ++run;
    var terms = (query.toLowerCase().match(/[a-z0-9]+/g) || []).filter(function (w) { return w.length > 1 && STOP.indexOf(w) < 0; }).map(stem)
      .filter(function (w, i, a) { return a.indexOf(w) === i; }).slice(0, 6);
    results.textContent = "";
    if (!terms.length) { status.textContent = "Type a word or two, like “raise prices”."; return; }
    status.textContent = "Searching…";
    get("/search/meta.json").then(function (meta) {
      var have = " " + meta.words + " ";
      return Promise.all([meta].concat(terms.map(function (t) { return have.indexOf(" " + t.slice(0, 2) + " ") < 0 ? null : get("/search/w/" + t.slice(0, 2) + ".json"); })));
    }).then(function (files) {
      if (mine !== run) return;
      experts = files[0].experts;
      // For each word: every note that has a word starting with it.
      var score = {}, rare = {}, total0 = files[0].n;
      terms.forEach(function (t, i) {
        var shard = files[i + 1] || {}, seen = {}, hits = [];
        Object.keys(shard).forEach(function (w) {
          if (t.length > 2 ? w.indexOf(t) !== 0 : w !== t) return;
          var id = 0, exact = w === t ? 1 : 0;
          shard[w].forEach(function (d) { id += d; if (!seen[id]) { seen[id] = 1; hits.push(id); score[id] = (score[id] || 0) + 100 + exact; } });
        });
        // A word few notes use says more about what you meant.
        var weight = Math.log(1 + total0 / (1 + hits.length));
        hits.forEach(function (id) { rare[id] = (rare[id] || 0) + weight; });
      });
      var ids = Object.keys(score).map(Number), best = 0;
      ids.forEach(function (id) { if (score[id] > best) best = score[id]; });
      var need = Math.floor(best / 100);
      ids = ids.filter(function (id) { return Math.floor(score[id] / 100) === need; }).sort(function (a, b) { return rare[b] - rare[a] || score[b] - score[a] || a - b; });
      if (!ids.length) { status.textContent = "Nothing for that. Search matches words, so try the words an expert would say out loud."; return; }
      var total = ids.length, chunks = [];
      ids.slice(0, 60).forEach(function (id) { var c = Math.floor(id / GV.chunk); if (chunks.indexOf(c) < 0 && chunks.length < 8) chunks.push(c); });
      return Promise.all(chunks.map(function (c) { return get("/search/c/" + c + ".json"); })).then(function (parts) {
        if (mine !== run) return;
        var phrase = (query.toLowerCase().match(/[a-z0-9]+/g) || []).join(" "), rows = [];
        ids.slice(0, 60).forEach(function (id, rank) {
          var at = chunks.indexOf(Math.floor(id / GV.chunk));
          if (at < 0 || !parts[at]) return;
          var d = parts[at].d[id % GV.chunk], v = parts[at].v[d[0]];
          rows.push({ d: d, v: v, s: (d[2].toLowerCase().indexOf(phrase) >= 0 ? 1000 : 0) - rank - (d[3] ? 6 : 0) - d[2].length / 30 });
        });
        rows.sort(function (a, b) { return b.s - a.s; });
        var perWho = {}, shown = 0;
        rows.forEach(function (r) {
          if (shown >= 8 || (perWho[r.v[0]] = (perWho[r.v[0]] || 0) + 1) > 3) return;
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
          results.appendChild(li); shown++;
        });
        var loose = need < terms.length ? " No single note has all your words, so these match " + need + " of " + terms.length + "." : "";
        status.textContent = (total > shown ? "Showing " + shown + " of " + total.toLocaleString("en-US") + " matching notes." : total + (total === 1 ? " matching note." : " matching notes.")) + loose;
      });
    }).catch(function () { if (mine === run) status.textContent = "Search didn't load. Check your connection and try again."; });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); search(input.value || input.placeholder); if (!input.value) input.value = input.placeholder; });
  all(".chips [data-q]").forEach(function (c) { c.addEventListener("click", function () { input.value = c.getAttribute("data-q"); search(input.value); }); });
})();
