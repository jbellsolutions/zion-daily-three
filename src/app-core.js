/* Daily Three Teach Mode: core. State, calendar, router, lesson player, kid view, widgets. No dependencies. */
var Z = (function () {
  'use strict';
  var Z = { blocks: {}, pages: {}, cleanups: [] };
  var MIN = '\u2212', TIMES = '\u00d7', DIV = '\u00f7';
  Z.MIN = MIN; Z.TIMES = TIMES; Z.DIV = DIV;

  /* ---------- utils ---------- */
  Z.$ = function (s, el) { return (el || document).querySelector(s); };
  Z.$$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  Z.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  Z.fmtTime = function (ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  Z.fmtSecs = function (ms) { return (ms / 1000).toFixed(1) + 's'; };
  Z.uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };

  /* ---------- storage (localStorage, guarded) ---------- */
  var KEY = 'zd3.v1', memStore = null, storageOK = true;
  function load() { try { var raw = window.localStorage.getItem(KEY); return raw ? JSON.parse(raw) : {}; } catch (e) { storageOK = false; return memStore || {}; } }
  Z.S = load();
  function dflt(o, k, v) { if (o[k] === undefined || o[k] === null) o[k] = v; return o[k]; }
  function ensure() {
    var S = Z.S;
    var st = dflt(S, 'settings', {}); dflt(st, 'kid', 'Zion'); dflt(st, 'teacher', 'Dad'); dflt(st, 'voice', true); dflt(st, 'pace', 5); dflt(st, 'age', 6);
    dflt(S, 'math', {}); dflt(S, 'placement', {}); dflt(S, 'build', {}); dflt(S, 'done', {}); dflt(S, 'pos', {});
    var ch = dflt(S, 'chess', {}); dflt(ch, 'games', []); dflt(ch, 'ladder', 0); dflt(ch, 'puzzles', {}); dflt(ch, 'best', {}); dflt(ch, 'placement', {});
  }
  ensure();
  Z.save = function () { try { window.localStorage.setItem(KEY, JSON.stringify(Z.S)); storageOK = true; } catch (e) { storageOK = false; memStore = Z.S; } };
  Z.storageOK = function () { return storageOK; };
  Z.replaceState = function (obj) { Z.S = obj || {}; ensure(); Z.save(); };

  /* ---------- names ---------- */
  Z.kidName = function () { return Z.S.settings.kid || 'Zion'; };
  Z.teacher = function () { return Z.S.settings.teacher || 'Dad'; };
  Z.nm = function (text) {
    var t = String(text == null ? '' : text), T = Z.teacher(), K = Z.kidName();
    if (T !== 'Dad') t = t.replace(/Dad says yes/g, '\u0001').replace(/\bDad\b/g, T).replace(/\u0001/g, 'Dad says yes');
    if (K !== 'Zion') t = t.replace(/\bZion\b/g, K);
    return t;
  };
  Z.e = function (text) { return Z.esc(Z.nm(text)); };

  /* ---------- calendar ---------- */
  var DN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  Z.daysIn = function (w) { return w === 0 ? 4 : 5; };
  Z.dateOf = function (w, d) { return w === 0 ? new Date(2026, 11, 29 + d) : new Date(2027, 0, 4 + 7 * (w - 1) + d); };
  Z.dayInfo = function (w, d) {
    var dt = Z.dateOf(w, d);
    return { w: w, d: d, date: dt, dn: DN[dt.getDay()], short: DN[dt.getDay()].slice(0, 3), label: DN[dt.getDay()] + ', ' + MN[dt.getMonth()] + ' ' + dt.getDate(), key: 'w' + w + 'd' + d, friday: dt.getDay() === 5, monday: dt.getDay() === 1 };
  };
  Z.todayRef = function (now) {
    now = now || new Date(); var t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var p0 = new Date(2026, 11, 29), w1 = new Date(2027, 0, 4), end = new Date(2027, 2, 26);
    if (t < p0) return { w: 0, d: 0, note: 'Placement week starts ' + Z.dayInfo(0, 0).label + '.' };
    if (t <= new Date(2027, 0, 1)) return { w: 0, d: Math.round((t - p0) / 864e5), note: '' };
    if (t < w1) return { w: 1, d: 0, note: 'Weekend. Week 1 starts Monday, January 4.' };
    if (t > end) return { w: 12, d: 4, note: 'The Winter Term is finished. Every day is still here to replay.' };
    var days = Math.round((t - w1) / 864e5), w = Math.floor(days / 7) + 1, wd = days % 7;
    if (wd >= 5) { if (w >= 12) return { w: 12, d: 4, note: 'The Winter Term is finished.' }; return { w: w + 1, d: 0, note: 'Weekend. Optional: 5 car-math problems and a casual chess game. Next up:' }; }
    return { w: w, d: wd, note: '' };
  };
  Z.spellbookPage = function (w, d) { if (w === 0) return d === 0 ? 3 : (d === 1 || d === 2 ? 4 : null); return 5 + (w - 1) * 6 + d; };
  Z.answerKeyPage = function (w) { return w === 0 ? 4 : (w === 12 ? 77 : 5 + (w - 1) * 6 + 5); };
  Z.weekTitle = function (w) {
    if (w === 0) return 'Placement';
    var k = (ZyBook.weeks[w][0].kick || '').split('\u00b7'); return (k[1] || ZyBook.weeks[w][0].title).trim();
  };
  Z.mathDay = function (w, d) { return w === 0 ? null : ZyBook.weeks[w][d]; };

  /* ---------- toast + copy ---------- */
  var toastT;
  Z.toast = function (msg) { var t = Z.$('#toast'); if (!t) return; t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2200); };
  Z.copy = function (text) {
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); Z.toast(ok ? 'Copied' : 'Could not copy. Select the text and copy it.'); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { Z.toast('Copied'); }, fallback); else fallback();
  };
  Z.download = function (name, text, type) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); };

  /* ---------- speech ---------- */
  Z.canSpeak = function () { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; };
  Z.speak = function (text, cb) {
    if (!Z.canSpeak() || !Z.S.settings.voice) { if (cb) cb(); return; }
    try { var u = new SpeechSynthesisUtterance(text); u.rate = 0.9; var fired = false; u.onend = u.onerror = function () { if (!fired) { fired = true; if (cb) cb(); } }; window.speechSynthesis.speak(u); }
    catch (e) { if (cb) cb(); }
  };
  Z.stopSpeech = function () { try { if (Z.canSpeak()) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } };
  Z.sayOp = function (op) { return String(op).replace(TIMES, 'times').replace(DIV, 'divided by').replace(MIN, 'minus').replace(/^\+/, 'plus'); };

  /* ---------- kid view (overlay + second screen) ---------- */
  var kidHTML = '<div class="k-lab">Daily Three</div><div class="k-mid">Ready when you are.</div>';
  var bc = null; try { bc = new BroadcastChannel('zd3-kid'); } catch (e) { bc = null; }
  function postKid() { var msg = { t: 'kid', html: kidHTML, ts: Date.now() }; if (bc) { try { bc.postMessage(msg); } catch (e) { /* ignore */ } } else { try { localStorage.setItem('zd3.kid', JSON.stringify(msg)); } catch (e) { /* ignore */ } } }
  Z.kid = function (html) { kidHTML = html; var st = Z.$('#kidStage'); if (st && !Z.$('#kidOverlay').hidden) st.innerHTML = kidHTML; postKid(); };
  Z.kidOpen = function () { var o = Z.$('#kidOverlay'); Z.$('#kidStage').innerHTML = kidHTML; o.hidden = false; };
  Z.kidClose = function () { var o = Z.$('#kidOverlay'); if (document.body.classList.contains('kidwin')) return; o.hidden = true; };
  Z.kidToggle = function () { if (Z.$('#kidOverlay').hidden) Z.kidOpen(); else Z.kidClose(); };
  Z.openSecondScreen = function () { var w = window.open(location.pathname + location.search + '#/kid', 'zd3kid', 'width=1100,height=760'); if (!w) Z.toast('Pop-up blocked. Allow pop-ups for this page.'); setTimeout(postKid, 900); };
  if (bc) bc.onmessage = function (ev) { var m = ev.data || {}; if (m.t === 'hello' && !document.body.classList.contains('kidwin')) postKid(); if (m.t === 'kid' && document.body.classList.contains('kidwin')) Z.$('#kidStage').innerHTML = m.html; };
  window.addEventListener('storage', function (ev) { if (ev.key === 'zd3.kid' && document.body.classList.contains('kidwin')) { try { Z.$('#kidStage').innerHTML = JSON.parse(ev.newValue).html; } catch (e) { /* ignore */ } } });
  Z.kidWindowMode = function () { document.body.classList.add('kidwin'); Z.$('#kidOverlay').hidden = false; Z.$('#kidExit').hidden = true; Z.$('#kidStage').innerHTML = '<div class="k-lab">Second screen</div><div class="k-mid">Waiting for the lesson...</div><div class="k-sm">Keep the teacher tab open in this same browser.</div>'; if (bc) bc.postMessage({ t: 'hello' }); else { try { var m = JSON.parse(localStorage.getItem('zd3.kid')); if (m) Z.$('#kidStage').innerHTML = m.html; } catch (e) { /* ignore */ } } };

  /* ---------- chess board ---------- */
  var GL = { k: '\u265a', q: '\u265b', r: '\u265c', b: '\u265d', n: '\u265e', p: '\u265f' };
  var PNAME = { k: 'King', q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight', p: 'Pawn' };
  Z.parseFen = function (fen) { var rows = fen.split(' ')[0].split('/'), m = []; rows.forEach(function (row, i) { var r = [], rank = 7 - i; row.split('').forEach(function (c) { if (/\d/.test(c)) for (var k = 0; k < +c; k++) r.push(null); else r.push(c); }); m[rank] = r; }); return { m: m, stm: fen.split(' ')[1] || 'w' }; };
  Z.board = function (fen, flip) {
    var P = Z.parseFen(fen), out = '<div class="board" role="img" aria-label="Chess position">', files = 'abcdefgh';
    for (var dr = 0; dr < 8; dr++) {
      var rank = flip ? dr : 7 - dr;
      out += '<div class="co">' + (rank + 1) + '</div>';
      for (var dc = 0; dc < 8; dc++) {
        var file = flip ? 7 - dc : dc, p = P.m[rank][file], dark = (file + rank) % 2 === 0;
        out += '<div class="sq ' + (dark ? 'd' : 'l') + '">' + (p ? '<span class="' + (p === p.toUpperCase() ? 'pw' : 'pb') + '">' + GL[p.toLowerCase()] + '\ufe0e</span>' : '') + '</div>';
      }
    }
    out += '<div class="co"></div>';
    for (var c = 0; c < 8; c++) out += '<div class="co">' + files[flip ? 7 - c : c] + '</div>';
    return out + '</div>';
  };
  Z.pieceList = function (fen) {
    var P = Z.parseFen(fen), files = 'abcdefgh', order = 'kqrbnp', side = { w: {}, b: {} };
    for (var r = 0; r < 8; r++) for (var f = 0; f < 8; f++) { var p = P.m[r][f]; if (!p) continue; var s = p === p.toUpperCase() ? 'w' : 'b', t = p.toLowerCase(); (side[s][t] = side[s][t] || []).push(files[f] + (r + 1)); }
    function line(s) { return order.split('').filter(function (t) { return side[s][t]; }).map(function (t) { var sq = side[s][t]; return (t === 'p' ? 'Pawns ' : PNAME[t] + (sq.length > 1 ? 's ' : ' ')) + sq.join(', '); }).join('; '); }
    return { w: line('w'), b: line('b'), stm: P.stm };
  };
  Z.lichessAnalysis = function (fen) { return 'https://lichess.org/analysis/standard/' + fen.replace(/ /g, '_'); };
  Z.lichessTheme = function (slug) { return slug === 'mix' ? 'https://lichess.org/training' : 'https://lichess.org/training/' + slug; };

  /* ---------- timers ---------- */
  Z.cleanup = function () { while (Z.cleanups.length) { try { Z.cleanups.pop()(); } catch (e) { /* ignore */ } } };
  Z.timerWidget = function (el, opts) { // opts: {mins, label}
    var total = (opts.mins || 15) * 60000, left = total, running = false, last = 0, iv = null;
    function draw() { el.innerHTML = '<div class="timer">' + Z.fmtTime(left) + '</div><div class="row" style="justify-content:center"><button class="btn small" data-t="go">' + (running ? 'Pause' : (left < total ? 'Resume' : 'Start ' + (opts.label || 'timer'))) + '</button><button class="btn small ghost" data-t="reset">Reset</button></div>'; }
    function tick() { var now = Date.now(); left -= now - last; last = now; if (left <= 0) { left = 0; running = false; clearInterval(iv); Z.toast('Time!'); } draw(); }
    el.addEventListener('click', function (ev) { var b = ev.target.closest('[data-t]'); if (!b) return; if (b.dataset.t === 'go') { if (running) { running = false; clearInterval(iv); } else { running = true; last = Date.now(); iv = setInterval(tick, 250); } } else { running = false; clearInterval(iv); left = total; } draw(); });
    Z.cleanups.push(function () { clearInterval(iv); });
    draw();
  };

  /* ---------- keyboard ---------- */
  Z.keyHandler = null;
  document.addEventListener('keydown', function (ev) {
    var tag = (ev.target && ev.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (ev.key === 'Escape') { Z.kidClose(); return; }
    if (ev.key === 'k' || ev.key === 'K') { Z.kidToggle(); ev.preventDefault(); return; }
    if (Z.keyHandler && Z.keyHandler(ev) === true) { ev.preventDefault(); return; }
    if (Z.player && (ev.key === 'n' || ev.key === 'N')) { Z.player.next(); ev.preventDefault(); }
    if (Z.player && (ev.key === 'b' || ev.key === 'B')) { Z.player.back(); ev.preventDefault(); }
  });

  /* ---------- block status ---------- */
  Z.doneKey = function (block, w, d) { return block + ':w' + w + 'd' + d; };
  Z.isDone = function (block, w, d) { return !!Z.S.done[Z.doneKey(block, w, d)]; };
  Z.started = function (block, w, d) { return Z.S.pos[Z.doneKey(block, w, d)] !== undefined; };

  /* ---------- lesson player ---------- */
  Z.player = null;
  Z.play = function (block, w, d, stepId) {
    var maker = Z.blocks[block]; if (!maker) return Z.go('#/today');
    var spec = maker(w, d), key = Z.doneKey(block, w, d), i = Z.S.pos[key] || 0;
    if (stepId) { var j = spec.steps.findIndex(function (s) { return s.id === stepId; }); if (j >= 0) i = j; }
    if (i >= spec.steps.length) i = 0;
    var P = { block: block, w: w, d: d, key: key, dk: 'w' + w + 'd' + d, spec: spec, i: i, seen: {} };
    P.next = function () { if (P.i < P.spec.steps.length - 1) { P.i++; P.render(); } else P.finish(); };
    P.back = function () { if (P.i > 0) { P.i--; P.render(); } };
    P.goStep = function (j) { P.i = j; P.render(); };
    P.finish = function () { Z.S.done[key] = Date.now(); Z.S.pos[key] = 0; Z.save(); Z.stopSpeech(); Z.kid('<div class="k-lab">' + Z.e(spec.blockName) + '</div><div class="k-big k-ok">Done!</div><div class="k-sm">Great work today.</div>'); Z.toast(spec.blockName + ' finished'); Z.player = null; location.hash = spec.back || ('#/day/' + w + '/' + d); };
    P.render = function () {
      Z.cleanup(); Z.keyHandler = null; Z.stopSpeech();
      Z.S.pos[key] = P.i; Z.save(); P.seen[P.i] = true;
      var info = P.spec.label ? { label: P.spec.label } : Z.dayInfo(w, d), st = P.spec.steps[P.i], app = Z.$('#app');
      var list = P.spec.steps.map(function (s, j) { return '<a data-step="' + j + '" class="' + (j === P.i ? 'on' : (P.seen[j] || j < P.i ? 'done' : '')) + '"><span class="n">' + (j + 1) + '</span><span>' + Z.e(s.title) + (s.mins ? '<small>' + Z.esc(s.mins) + '</small>' : '') + '</span></a>'; }).join('');
      var nextLbl = P.i < P.spec.steps.length - 1 ? 'Next: ' + Z.nm(P.spec.steps[P.i + 1].title) : 'Finish ' + P.spec.blockName.toLowerCase();
      app.innerHTML = '<div class="phead"><div><span class="pill ' + block + '">' + Z.esc(P.spec.blockName) + ' \u00b7 ' + Z.esc(P.spec.mins) + '</span> <small>' + (P.spec.label ? '' : 'Week ' + w + ' \u00b7 ') + Z.esc(info.label) + '</small><h1>' + Z.e(P.spec.title) + '</h1></div><div class="row"><a class="btn small ghost" href="' + (P.spec.back || ('#/day/' + w + '/' + d)) + '">' + Z.esc(P.spec.backText || 'Back to the day') + '</a></div></div>' +
        '<div class="player"><nav class="steps">' + list + '</nav><section><div class="stage" id="stage"></div><div class="pfoot"><button class="btn" id="pBack"' + (P.i === 0 ? ' disabled' : '') + '>Back</button><button class="btn primary" id="pNext">' + Z.esc(nextLbl) + '</button></div></section></div>';
      Z.$$('.steps a', app).forEach(function (a) { a.addEventListener('click', function () { P.goStep(+a.dataset.step); }); });
      Z.$('#pBack').addEventListener('click', P.back); Z.$('#pNext').addEventListener('click', P.next);
      var stage = Z.$('#stage');
      try { st.render(stage, P); } catch (e) { stage.innerHTML = '<div class="warn">Something went wrong drawing this step: ' + Z.esc(e.message) + '</div>'; if (window.console) console.error(e); }
      window.scrollTo(0, 0);
    };
    Z.player = P; P.render(); return P;
  };

  /* ---------- small render helpers ---------- */
  Z.say = function (lines, label) { lines = [].concat(lines).filter(Boolean); if (!lines.length) return ''; return '<div class="say"><b class="lbl">' + Z.esc(label || 'Say this') + '</b>' + lines.map(function (l) { return '<p>' + Z.e(l) + '</p>'; }).join('') + '</div>'; };
  Z.hood = function (text, label) { if (!text) return ''; return '<div class="hood"><b class="lbl">' + Z.esc(label || 'What\u2019s going on (for you)') + '</b><p>' + Z.e(text) + '</p></div>'; };
  Z.kidsays = function (text, label) { if (!text) return ''; return '<div class="kidsays"><b class="lbl">' + Z.e(label || 'Zion does') + '</b><p>' + Z.e(text) + '</p></div>'; };
  Z.list = function (items, ordered) { items = (items || []).filter(Boolean); if (!items.length) return ''; var t = ordered ? 'ol' : 'ul'; return '<' + t + '>' + items.map(function (i) { return '<li>' + Z.e(i) + '</li>'; }).join('') + '</' + t + '>'; };
  Z.det = function (title, inner, open) { return '<details' + (open ? ' open' : '') + '><summary>' + Z.e(title) + '</summary>' + inner + '</details>'; };

  /* ---------- router ---------- */
  Z.go = function (h) { if (location.hash === h) Z.route(); else location.hash = h; };
  Z.route = function () {
    var h = (location.hash || '#/today').replace(/^#\/?/, ''), parts = h.split('/'), page = parts[0] || 'today';
    Z.cleanup(); Z.keyHandler = null;
    if (page !== 'play') { Z.player = null; Z.stopSpeech(); }
    Z.$$('#nav a').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === page || (page === 'day' && a.dataset.nav === 'today') || (page === 'play' && parts[1] !== 'radio' && parts[1] !== 'lab' && a.dataset.nav === 'today') || ((page === 'radio' || page === 'lab' || (page === 'play' && (parts[1] === 'radio' || parts[1] === 'lab'))) && a.dataset.nav === 'labs')); });
    if (page === 'kid') { Z.kidWindowMode(); return; }
    if (page === 'play') { var w = +parts[2], d = +parts[3]; if (isNaN(w) || isNaN(d)) return Z.go('#/today'); Z.play(parts[1], w, d, parts[4]); return; }
    var fn = Z.pages[page] || Z.pages.today;
    var app = Z.$('#app');
    try { fn(app, parts.slice(1)); } catch (e) { app.innerHTML = '<div class="warn">Something went wrong: ' + Z.esc(e.message) + '</div>'; if (window.console) console.error(e); }
    if (page !== 'play') window.scrollTo(0, 0);
  };
  return Z;
})();
