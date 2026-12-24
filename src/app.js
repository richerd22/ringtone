(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "Paper" : "Screen"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("ringtone-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["to", "#tones"], ["ca", "#cadences"], ["nu", "#numbers"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* one speaker for the whole page */
  var ac = null, bus = null, live = [], calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function audio() {
    if (!ac) { var K = window.AudioContext || window.webkitAudioContext; if (!K) return null; ac = new K(); bus = ac.createGain(); bus.gain.value = .85; bus.connect(ac.destination); }
    ac.resume(); return ac;
  }
  function osc(type, f, t, d, v, soft) {
    var o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .004);
    if (soft) g.gain.exponentialRampToValueAtTime(.001, t + d); else { g.gain.setValueAtTime(v, t + d - .008); g.gain.linearRampToValueAtTime(0, t + d); }
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + d + .02); live.push(o); return o;
  }
  function hush() { live.forEach(function (o) { try { o.stop(); } catch (e) {} }); live = []; }

  /* the phone: one tune written for this page, played by four kinds of ringer */
  var ph = $("phone");
  if (ph) {
    var HZ = [523.25, 587.33, 659.26, 698.46, 783.99, 880, 987.77, 1046.5, 1174.66, 1318.51, 1396.91, 1567.98], NM = "C D E F G A B C D E F G".split(" ");
    var TUNE = [[4, 1], [7, 1], [9, 1], [7, 1], [5, 1], [7, 2], [4, 1], [3, 1], [5, 1], [8, 1], [7, 1], [6, 1], [4, 2], [-1, 1]], STEP = .15, BASS = [[0, 4], [5, 4], [3, 4], [4, 4]];
    var c = $("ph-c"), x = c.getContext("2d"), go = $("ph-go"), note = $("ph-n"), mode = "mono", timer = 0, raf = 0, on = false, roll = [];
    function bell(t, d) { for (var k = 0; k < d * 20; k++) [[1180, .13], [1420, .11], [2950, .05], [3610, .04]].forEach(function (p, i) { if (i % 2 === k % 2 || i > 1) osc("sine", p[0], t + k / 20, .22, p[1], true); }); }
    function play() {
      var t = ac.currentTime + .06, len = 0; roll = [];
      if (mode === "bell") { bell(t, 1.6); roll = [[t, 1.6, 5], [t, 1.6, 8]]; len = 3.4; }
      else if (mode === "mute") { len = 1.4; osc("sine", 170, t, .8, .09); roll = [[t, .8, 0]]; ph.classList.add("buzz"); if (navigator.vibrate) navigator.vibrate(800); setTimeout(function () { ph.classList.remove("buzz"); }, 800); }
      else {
        var p = t; TUNE.forEach(function (n) { var d = n[1] * STEP; if (n[0] >= 0) { osc(mode === "mono" ? "square" : "triangle", HZ[n[0]], p, d * .9, mode === "mono" ? .16 : .3, mode === "poly"); if (mode === "poly") osc("sine", HZ[n[0]] * 2, p, d * .7, .08, true); roll.push([p, d, n[0]]); } p += d; });
        if (mode === "poly") { var q = t; BASS.forEach(function (b) { [0, 2].forEach(function (k) { osc("triangle", HZ[b[0]] / 4, q + k * STEP, .24, .3, true); osc("sawtooth", HZ[b[0]] / 2 * 1.498, q + (k + 1) * STEP, .12, .05, true); osc("sawtooth", HZ[b[0]] / 2, q + (k + 1) * STEP, .12, .05, true); roll.push([q + k * STEP, STEP, b[0] - 5]); }); q += 4 * STEP; }); }
        len = p - t + .5;
      }
      timer = setTimeout(function () { if (on) play(); }, len * 1000);
    }
    function stop() { on = false; clearTimeout(timer); hush(); ph.classList.remove("lit", "buzz"); if (navigator.vibrate && mode === "mute") navigator.vibrate(0); go.textContent = "Ring"; go.setAttribute("aria-pressed", "false"); note.textContent = "Press Ring"; roll = []; draw(); }
    function start() { if (!audio()) return; hush(); on = true; ph.classList.add("lit"); go.textContent = "Hang up"; go.setAttribute("aria-pressed", "true"); note.textContent = mode === "mute" ? "1 missed call" : "Incoming call"; play(); loop(); }
    function draw() {
      x.clearRect(0, 0, 84, 40); x.fillStyle = "#1c2a08"; var t = ac ? ac.currentTime : 0;
      if (!roll.length) { TUNE.reduce(function (p, n) { if (n[0] >= 0) x.fillRect(Math.round(4 + p * 4.8), 32 - n[0] * 2.6 | 0, n[1] * 5 - 1, 3); return p + n[1]; }, 0); return; }
      roll.forEach(function (r) { var a = Math.round(20 + (r[0] - t) * 30), w = Math.max(2, Math.round(r[1] * 30) - 1), y = 30 - r[2] * 2.3 | 0, now = t >= r[0] && t < r[0] + r[1]; if (a < 84 && a + w > 0) x.fillRect(a, y, w, now ? 4 : 2); });
      for (var k = 0; k < 40; k += 3) x.fillRect(20, k, 1, 1);
    }
    function loop() { cancelAnimationFrame(raf); (function f() { draw(); if (on || (roll.length && ac && ac.currentTime < roll[roll.length - 1][0] + 1.5)) raf = requestAnimationFrame(f); else { roll = []; draw(); } })(); }
    all(".modes button", ph).forEach(function (b) { b.addEventListener("click", function () { var was = on; stop(); mode = b.dataset.m; all(".modes button", ph).forEach(function (o) { o.setAttribute("aria-pressed", o === b); }); $("ph-mode").textContent = b.textContent; $("ph-year").textContent = b.dataset.y; if (was) start(); }); });
    go.addEventListener("click", function () { if (on) stop(); else start(); });
    function press(b) {
      if (!audio()) return; if (on) stop(); var n = +b.dataset.n, t = ac.currentTime + .01;
      if (mode === "bell") bell(t, .3); else if (mode === "mute") { osc("sine", 170, t, .15, .09); if (navigator.vibrate) navigator.vibrate(120); } else osc(mode === "mono" ? "square" : "triangle", HZ[n], t, mode === "mono" ? .17 : .4, mode === "mono" ? .16 : .32, mode === "poly");
      if (roll.length > 40) roll.shift(); roll.push([t, .17, n]); note.textContent = (/^[A-G ]+$/.test(note.textContent) ? note.textContent + " " : "").slice(-22) + NM[n]; b.classList.add("hit"); setTimeout(function () { b.classList.remove("hit"); }, 110); loop();
    }
    all(".keys button", ph).forEach(function (b) { b.addEventListener("click", function () { press(b); }); });
    document.addEventListener("keydown", function (e) { if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || /input|textarea|select/i.test(e.target.tagName)) return; var k = "123456789*0#".indexOf(e.key); if (k > -1 && e.key.length === 1) press(all(".keys button", ph)[k]); });
    document.addEventListener("visibilitychange", function () { if (document.hidden && on) stop(); });
    draw();
  }

  /* ring another country: the caller's tone, built from the ITU's rhythm and pitch */
  var cur = null, ct = 0;
  all("#ca-list tr").forEach(function (tr) {
    var tds = all("td", tr), rh = [], m, re = /([\d.]+) s (on|off)/g, pt = tds[2].firstChild ? tds[2].textContent.split(" or ")[0] : ""; while ((m = re.exec(tds[1].textContent))) rh.push([+m[1], m[2] === "on"]);
    var mod = /modulated by \(?([\d.]+)/.exec(pt), base = pt.split("modulated")[0], fs = (base.match(/\d+(\.\d+)?/g) || []).map(Number); if (!rh.length || !fs.length) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "ring"; b.textContent = "Ring"; b.setAttribute("aria-label", "Ring " + tds[0].textContent); b.setAttribute("aria-pressed", "false");
    function off() { clearTimeout(ct); hush(); if (cur) { cur.textContent = "Ring"; cur.setAttribute("aria-pressed", "false"); } cur = null; }
    function round() {
      var t = ac.currentTime + .03, n = 0; rh.forEach(function (r) { if (r[1]) fs.forEach(function (f) { var o = osc("sine", f, t + n, r[0], .22 / fs.length * (mod ? 1.5 : 1)); if (mod) { var l = ac.createOscillator(), g = ac.createGain(); l.frequency.value = +mod[1]; g.gain.value = .5; var am = ac.createGain(); am.gain.value = .5; o.disconnect(); var e = ac.createGain(); e.gain.value = .2; o.connect(am); l.connect(g); g.connect(am.gain); am.connect(e); e.connect(bus); l.start(t + n); l.stop(t + n + r[0]); live.push(l); } }); n += r[0]; });
      ct = setTimeout(round, n * 1000);
    }
    b.addEventListener("click", function () { if (!audio()) return; var same = cur === b; off(); if (same) return; cur = b; b.textContent = "Hang up"; b.setAttribute("aria-pressed", "true"); round(); });
    tds[0].appendChild(document.createElement("br")); tds[0].appendChild(b);
  });

  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
