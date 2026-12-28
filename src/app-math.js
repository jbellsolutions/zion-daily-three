/* Math block: chain, review, teach the spell, practice, Lightning 10, explain-back, Friday Wizard Test, placement. */
(function () {
  'use strict';
  var esc = Z.esc, e = Z.e;
  var HOLD = 'See it (picture the number big and bright), place it (put it on a finger), feel it (press that finger). When the number changes, move it to the next finger. In left-to-right problems the running total sits on the thumb.';

  function rec(P) { return (Z.S.math[P.dk] = Z.S.math[P.dk] || {}); }
  function spellOf(day) { return ZySpells[day.spell] || null; }
  function bigClass(q) { return String(q).length > 16 ? 'q long' : 'q'; }
  Z.aiPrompt = function (spellKey, q, a) {
    var sp = ZySpells[spellKey] || {}, age = Z.S.settings.age || 6;
    return 'I am teaching my ' + age + '-year-old mental math with Arthur Benjamin\u2019s method (Secrets of Mental Math). Today\u2019s spell is "' + (sp.name || 'mental math') + '": ' + (sp.what || '') + '\n\nHe is stuck on: ' + q + (a ? ' (answer: ' + a + ')' : '') + '\n\nGive me 2 different ways to explain this out loud, 3 short sentences each, using things a ' + age + '-year-old can picture (money, Lego, Minecraft). Then give me 3 easier warm-up problems that build up to it, with answers. No paper methods, everything left to right in his head.';
  };

  /* ---------- problem runner ---------- */
  function runner(stage, P, cfg) {
    var R = rec(P), st = (R[cfg.id] = R[cfg.id] || { marks: [], i: 0, extra: [] });
    if (!st.extra) st.extra = [];
    var list = cfg.list.concat(st.extra), stepShown = 0, flash = null;
    var test = cfg.mode === 'test', place = cfg.mode === 'placement';
    function allMarked() { for (var k = 0; k < list.length; k++) if (!st.marks[k]) return false; return true; }
    function counts() { var c = { r: 0, o: 0, x: 0 }; st.marks.forEach(function (m) { if (m) c[m]++; }); return c; }
    function label(i) { return cfg.label ? cfg.label(i, list.length) : ''; }
    var flashT = null;
    function kidView() {
      if (flash) { Z.kid('<div class="k-big ' + (flash === 'x' ? 'k-no' : 'k-ok') + '">' + (flash === 'x' ? 'Not yet' : '\u2713') + '</div>'); flash = null; clearTimeout(flashT); flashT = setTimeout(kidView, 650); return; }
      if (st.i >= list.length || (allMarked() && st.i >= list.length - 1 && st.marks[st.i])) { Z.kid('<div class="k-lab">' + e(cfg.title) + '</div><div class="k-mid">All done!</div>'); return; }
      var p = list[st.i];
      Z.kid('<div class="k-lab">' + e(label(st.i)) + ' \u00b7 ' + (st.i + 1) + ' of ' + list.length + '</div><div class="k-big">' + esc(p.q) + '</div>');
    }
    function draw() {
      var c = counts(), done = allMarked(), p = list[Math.min(st.i, list.length - 1)];
      var tally = list.map(function (_, k) { return '<span data-j="' + k + '" class="' + (st.marks[k] || '') + (k === st.i ? ' cur' : '') + '" title="Problem ' + (k + 1) + '">' + (k + 1) + '</span>'; }).join('');
      var ex = (!test || st.marks[st.i]) && !place ? ZyExplain.explain(p.q, cfg.hint || ZyGen.hint(cfg.spell)) : null;
      var h = '<div class="row spread"><h2 style="margin:0">' + e(cfg.title) + '</h2><span class="pill">' + (c.r + c.o) + ' right of ' + list.length + (c.o ? ' \u00b7 ' + c.o + ' old way' : '') + '</span></div>' + (cfg.intro || '') +
        '<div class="tally">' + tally + '</div>' +
        '<div class="prob"><div class="lab">' + e(label(st.i)) + '</div><div class="' + bigClass(p.q) + '">' + esc(p.q) + '</div><div class="ans hide" id="ans">' + esc(p.a) + '</div></div>' +
        '<div class="row" style="justify-content:center"><button class="btn small peek" id="peek" title="Hold to see the answer (H)">Hold to peek</button>' + (ex && ex.steps.length ? '<button class="btn small" id="showStep" title="Reveal one step at a time (S)">' + (stepShown ? 'Next step' : 'Show the steps') + '</button>' : '') + (cfg.spell && !place ? '<button class="btn small ghost" id="aiBtn" title="Copy a prompt for ChatGPT or Claude">Ask AI another way</button>' : '') + '</div>' +
        '<div class="stepsbox" id="stepsbox">' + stepsHTML(ex) + '</div>' +
        '<div class="marks"><button class="btn good" data-m="r">\u2713 Right <span class="kbd">1</span></button><button class="btn okay" data-m="o">\u2713 Right, old way <span class="kbd">2</span></button><button class="btn bad" data-m="x">Not yet <span class="kbd">3</span></button></div>' +
        '<div class="row" style="justify-content:center"><button class="btn small ghost" id="prevP"' + (st.i === 0 ? ' disabled' : '') + '>\u2039 Previous</button><button class="btn small ghost" id="nextP"' + (st.i >= list.length - 1 ? ' disabled' : '') + '>Next \u203a</button>' + (cfg.spell && ZyGen.has(cfg.spell) && !test && !place ? '<button class="btn small" id="moreP" title="3 fresh problems of the same spell, answers double-checked">More like this</button>' : '') + '</div>' +
        (done ? summaryHTML(c) : '') + (cfg.after || '');
      stage.innerHTML = h;
      wire(); kidView();
    }
    function stepsHTML(ex) {
      if (!ex || !stepShown) return '';
      return '<div class="muted" style="text-align:center;font-weight:700">' + esc(ex.method) + '</div><ol>' + ex.steps.slice(0, stepShown).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';
    }
    function summaryHTML(c) {
      var n = list.length, right = c.r + c.o, h = '<div class="hr"></div><div class="score">' + right + ' / ' + n + '</div>';
      if (cfg.summary) return h + cfg.summary(c, n, st, list);
      var streak = 0, worst = 0; st.marks.forEach(function (m) { if (m === 'x') { streak++; worst = Math.max(worst, streak); } else streak = 0; });
      if (worst >= 3) h += '<div class="warn"><b>3 misses in a row.</b> ' + e('Stop, re-teach the spell box, do 3 easier ones (use More like this), and end on a win.') + '</div>';
      else if (right === n && !c.o) h += '<div class="kidsays"><b class="lbl">All right, all the spell way</b><p>' + e('If it was fast and he can explain it, it may be too easy: do two days\u2019 pages in one sitting and test early.') + '</p></div>';
      else if (c.o) h += '<div class="say"><b class="lbl">Old way answers</b><p>' + e('Praise the right answers, then redo ' + (c.o === 1 ? 'that one' : 'those ' + c.o) + ' the spell way together. The method is the point.') + '</p></div>';
      return h;
    }
    function mark(m) {
      st.marks[st.i] = m; stepShown = 0;
      var nxt = -1; for (var k = st.i + 1; k < list.length; k++) if (!st.marks[k]) { nxt = k; break; }
      if (nxt < 0) for (var k2 = 0; k2 < list.length; k2++) if (!st.marks[k2]) { nxt = k2; break; }
      if (nxt >= 0) st.i = nxt; Z.save();
      flash = m; draw();
      if (allMarked() && cfg.onDone) cfg.onDone(counts(), list.length);
    }
    function wire() {
      Z.$$('[data-m]', stage).forEach(function (b) { b.addEventListener('click', function () { mark(b.dataset.m); }); });
      Z.$$('.tally span', stage).forEach(function (s) { s.addEventListener('click', function () { st.i = +s.dataset.j; stepShown = 0; Z.save(); draw(); }); });
      var pk = Z.$('#peek', stage), ans = Z.$('#ans', stage);
      function show() { ans.classList.remove('hide'); } function hide() { ans.classList.add('hide'); }
      pk.addEventListener('pointerdown', function (ev) { ev.preventDefault(); show(); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { pk.addEventListener(t, hide); });
      var ss = Z.$('#showStep', stage); if (ss) ss.addEventListener('click', revealStep);
      var pv = Z.$('#prevP', stage); if (pv) pv.addEventListener('click', function () { if (st.i > 0) { st.i--; stepShown = 0; draw(); } });
      var nx = Z.$('#nextP', stage); if (nx) nx.addEventListener('click', function () { if (st.i < list.length - 1) { st.i++; stepShown = 0; draw(); } });
      var mo = Z.$('#moreP', stage); if (mo) mo.addEventListener('click', function () { var add = ZyGen.more(cfg.spell, 3); st.extra = st.extra.concat(add); list = cfg.list.concat(st.extra); st.i = list.length - add.length; Z.save(); draw(); Z.toast('Added 3 more (answers double-checked)'); });
      var ai = Z.$('#aiBtn', stage); if (ai) ai.addEventListener('click', function () { var p = list[st.i]; Z.copy(Z.aiPrompt(cfg.spell, p.q, p.a)); Z.toast('Prompt copied. Paste it into ChatGPT or Claude.'); });
      Z.keyHandler = function (ev) {
        if (ev.key === '1') { mark('r'); return true; } if (ev.key === '2') { mark('o'); return true; } if (ev.key === '3' || ev.key === 'x') { mark('x'); return true; }
        if (ev.key === 's' && Z.$('#showStep', stage)) { revealStep(); return true; }
        if (ev.key === 'h') { show(); setTimeout(hide, 1400); return true; }
        if (ev.key === 'ArrowRight' && st.i < list.length - 1) { st.i++; stepShown = 0; draw(); return true; }
        if (ev.key === 'ArrowLeft' && st.i > 0) { st.i--; stepShown = 0; draw(); return true; }
        return false;
      };
    }
    function revealStep() {
      var p = list[st.i], ex = ZyExplain.explain(p.q, cfg.hint || ZyGen.hint(cfg.spell)); if (!ex.steps.length) return;
      stepShown = Math.min(ex.steps.length, stepShown + 1);
      Z.$('#stepsbox', stage).innerHTML = stepsHTML(ex);
      var b = Z.$('#showStep', stage); if (b) b.textContent = stepShown >= ex.steps.length ? 'All steps shown' : 'Next step';
      Z.kid('<div class="k-lab">' + e('Let\u2019s do it together') + '</div><div class="k-mid">' + esc(p.q) + '</div><ol class="k-list">' + ex.steps.slice(0, stepShown).map(function (s, k) { return '<li' + (k === stepShown - 1 ? ' class="on"' : '') + '>' + esc(s) + '</li>'; }).join('') + '</ol>');
    }
    if (st.i >= list.length) st.i = 0;
    Z.cleanups.push(function () { clearTimeout(flashT); });
    draw();
  }
  Z.runner = runner;

  /* ---------- chain runner ---------- */
  function chainRunner(stage, P, cfg) {
    var R = rec(P), st = (R[cfg.id] = R[cfg.id] || {}), ch = cfg.chain, pos = -1, timer = null, auto = false, showTrail = false;
    var n = ch.steps.length;
    function cur() { return pos < 0 ? 'Ready?' : pos === 0 ? 'Start with ' + ch.start : pos <= n ? ch.steps[pos - 1] : 'What\u2019s your number?'; }
    function kidView() {
      if (pos < 0) Z.kid('<div class="k-lab">' + e(cfg.title) + '</div><div class="k-mid">' + e('Eyes closed. Listen.') + '</div><div class="k-sm">' + e(HOLD) + '</div>');
      else if (pos <= n) Z.kid('<div class="k-lab">' + (pos === 0 ? 'Start' : 'Step ' + pos + ' of ' + n) + '</div><div class="k-mid">See it. Place it. Feel it.</div>');
      else Z.kid('<div class="k-lab">Chain finished</div><div class="k-big">?</div><div class="k-mid">' + e('What\u2019s your number?') + '</div>');
    }
    function draw() {
      var end = pos > n, res = st.result;
      var trail = ch.trail.map(function (v, k) { return '<span class="' + (k === Math.min(pos, n) && pos >= 0 ? 'cur' : '') + '">' + (k === 0 ? 'start ' : esc(ch.steps[k - 1]) + ' \u2192 ') + esc(v) + '</span>'; }).join('');
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">' + e(cfg.title) + '</h2><span class="pill">' + n + ' steps' + (res ? ' \u00b7 ' + (res === 'r' ? 'got it' : 'missed') : '') + '</span></div>' + (cfg.intro || '') +
        '<div class="chainbig">' + esc(cur()) + '</div>' +
        (end ? '<div class="prob"><div class="lab">The answer</div><div class="ans">' + esc(ch.trail[n]) + '</div></div><div class="marks"><button class="btn good" data-c="r">\u2713 Got it <span class="kbd">1</span></button><button class="btn bad" data-c="x">Not this time <span class="kbd">3</span></button></div>' : '') +
        '<div class="row" style="justify-content:center">' + (!end ? '<button class="btn primary big" id="cNext">' + (pos < 0 ? 'Start the chain' : 'Next step') + ' <span class="kbd">space</span></button>' : '') + '<button class="btn" id="cAuto">' + (auto ? 'Stop reading' : 'Read it to him') + '</button><button class="btn ghost" id="cReset">Restart</button></div>' +
        '<div class="row" style="justify-content:center;margin-top:8px"><label class="muted">Pause between steps: <input type="range" id="cPace" min="2" max="9" value="' + (Z.S.settings.pace || 5) + '"> <b id="cPaceV">' + (Z.S.settings.pace || 5) + 's</b></label></div>' +
        '<details' + (showTrail ? ' open' : '') + ' id="cTrail"><summary>Running totals (for you, not for him)</summary><div class="trail">' + trail + '</div></details>' +
        (res === 'x' ? '<div class="say"><b class="lbl">Missed it?</b><p>' + e('Ask for his number, then find where it split from the running totals. Usually it is a step where the number crossed 100 or a halving. Try a shorter chain next time and end on a win.') + '</p></div>' : '') + (cfg.after || '');
      wire(); kidView();
    }
    function say(text) { if (auto || cfg.speakAlways) Z.speak(text); }
    function step() { if (pos > n) return; pos++; draw(); if (auto) Z.speak(pos === 0 ? 'Start with ' + ch.start + '.' : pos <= n ? Z.sayOp(ch.steps[pos - 1]) + '.' : 'What\u2019s your number?'); }
    function runAuto() { clearTimeout(timer); if (!auto) return; if (pos > n) { auto = false; draw(); return; } step(); if (pos <= n) timer = setTimeout(runAuto, (Z.S.settings.pace || 5) * 1000); else { auto = false; draw(); } }
    function wire() {
      var nx = Z.$('#cNext', stage); if (nx) nx.addEventListener('click', function () { auto = false; clearTimeout(timer); step(); });
      Z.$('#cAuto', stage).addEventListener('click', function () { if (auto) { auto = false; clearTimeout(timer); Z.stopSpeech(); draw(); return; } if (!Z.canSpeak()) Z.toast('This browser can\u2019t speak. Read the steps yourself.'); auto = true; if (pos > n) pos = -1; runAuto(); });
      Z.$('#cReset', stage).addEventListener('click', function () { auto = false; clearTimeout(timer); Z.stopSpeech(); pos = -1; draw(); });
      var pace = Z.$('#cPace', stage); pace.addEventListener('input', function () { Z.S.settings.pace = +pace.value; Z.$('#cPaceV', stage).textContent = pace.value + 's'; Z.save(); });
      Z.$('#cTrail', stage).addEventListener('toggle', function (ev) { showTrail = ev.target.open; });
      Z.$$('[data-c]', stage).forEach(function (b) { b.addEventListener('click', function () { st.result = b.dataset.c; Z.save(); if (cfg.onResult) cfg.onResult(st.result); Z.kid('<div class="k-big ' + (st.result === 'r' ? 'k-ok' : 'k-no') + '">' + (st.result === 'r' ? '\u2713 ' + esc(ch.trail[n]) : esc(ch.trail[n])) + '</div>'); draw(); }); });
      Z.keyHandler = function (ev) { if (ev.key === ' ' && pos <= n) { auto = false; clearTimeout(timer); step(); return true; } if (pos > n && (ev.key === '1' || ev.key === '3')) { var b = Z.$('[data-c="' + (ev.key === '1' ? 'r' : 'x') + '"]', stage); if (b) b.click(); return true; } return false; };
    }
    Z.cleanups.push(function () { clearTimeout(timer); auto = false; });
    draw();
  }
  Z.chainRunner = chainRunner;

  /* ---------- Lightning 10 ---------- */
  function lightning(stage, P, list, title) {
    var R = rec(P), st = (R.light = R.light || { runs: [] }), run = null, iv = null;
    function best(arr) { var b = null; arr.forEach(function (x) { if (x.score === x.of && (!b || x.ms < b.ms)) b = x; }); return b; }
    function allRuns() { var a = []; Object.keys(Z.S.math).forEach(function (k) { var L = Z.S.math[k].light; if (L && L.runs) L.runs.forEach(function (r) { a.push(r); }); }); return a; }
    function draw() {
      var b = best(st.runs), ab = best(allRuns());
      if (!run) {
        var last = st.runs[st.runs.length - 1];
        stage.innerHTML = '<h2>' + e(title || 'Lightning 10') + '</h2>' + Z.say(['Lightning round! 10 quick ones. Say the answer out loud as fast as you can.'], 'Say this') +
          '<p class="muted">' + e('You tap \u2713 or \u2717 the moment he answers. Keyboard: 1 or Enter = right, 3 or x = wrong.') + '</p>' +
          (last ? '<div class="score">' + last.score + ' / ' + last.of + ' in ' + Z.fmtSecs(last.ms) + '</div>' : '') +
          '<p style="text-align:center">' + (b ? 'Best perfect run today: <b>' + Z.fmtSecs(b.ms) + '</b>. ' : '') + (ab ? 'Best ever: <b>' + Z.fmtSecs(ab.ms) + '</b>.' : '') + '</p>' +
          '<div class="row" style="justify-content:center"><button class="btn gold big" id="lGo">' + (st.runs.length ? 'Go again' : 'Start Lightning 10') + '</button></div>' +
          '<p class="muted" style="text-align:center;margin-top:10px">' + e('Write the time and score on the Spellbook page.') + '</p>';
        Z.$('#lGo', stage).addEventListener('click', start);
        Z.kid('<div class="k-lab">Lightning 10</div><div class="k-mid">Ready?</div>' + (b ? '<div class="k-sm">Best today: ' + Z.fmtSecs(b.ms) + '</div>' : ''));
        Z.keyHandler = function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { start(); return true; } return false; };
        return;
      }
      var p = list[run.i];
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Lightning 10</h2><span class="timer" id="lT" style="font-size:1.6rem">0:00</span></div><div class="prob"><div class="lab">' + (run.i + 1) + ' of ' + list.length + '</div><div class="' + bigClass(p.q) + '">' + esc(p.q) + '</div><div class="ans">' + esc(p.a) + '</div></div>' +
        '<div class="marks"><button class="btn good big" data-l="1">\u2713 Right</button><button class="btn bad big" data-l="0">\u2717 Wrong</button></div>';
      Z.$$('[data-l]', stage).forEach(function (bt) { bt.addEventListener('click', function () { answer(bt.dataset.l === '1'); }); });
      Z.kid('<div class="k-lab">Lightning \u00b7 ' + (run.i + 1) + ' of ' + list.length + '</div><div class="k-big">' + esc(p.q) + '</div>');
      Z.keyHandler = function (ev) { if (ev.key === '1' || ev.key === 'Enter' || ev.key === 'ArrowRight') { answer(true); return true; } if (ev.key === '3' || ev.key === 'x' || ev.key === 'ArrowLeft') { answer(false); return true; } return false; };
    }
    function start() { run = { i: 0, score: 0, t0: Date.now() }; clearInterval(iv); iv = setInterval(function () { var t = Z.$('#lT', stage); if (t && run) t.textContent = Z.fmtTime(Date.now() - run.t0); }, 200); draw(); }
    function answer(ok) { if (!run) return; if (ok) run.score++; run.i++; if (run.i >= list.length) { clearInterval(iv); st.runs.push({ score: run.score, of: list.length, ms: Date.now() - run.t0, at: Date.now() }); Z.save(); var r = st.runs[st.runs.length - 1]; run = null; draw(); Z.kid('<div class="k-lab">Lightning 10</div><div class="k-big k-ok">' + r.score + '/' + r.of + '</div><div class="k-mid">' + Z.fmtSecs(r.ms) + '</div>'); return; } draw(); }
    Z.cleanups.push(function () { clearInterval(iv); });
    draw();
  }

  /* ---------- explain-back ---------- */
  function explainBack(stage, P, sp, title) {
    var R = rec(P), st = (R.explain = R.explain || { ticks: [] });
    var steps = (sp && sp.gotIt) || ['Name the spell', 'Say the steps', 'Do one example'];
    stage.innerHTML = '<h2>' + e(title || 'Explain-back') + '</h2>' + Z.say(['Now you be the teacher. Teach me ' + (sp ? sp.name.toLowerCase() : 'the spell') + ' in 3 steps.'], 'Say this') +
      Z.kidsays('He explains it in his own words. Tick each step he says. Words don\u2019t have to match.', 'Zion does') +
      '<div class="checks">' + steps.map(function (s, k) { return '<label><input type="checkbox" data-k="' + k + '"' + (st.ticks[k] ? ' checked' : '') + '> <span>' + e(s) + '</span></label>'; }).join('') + '</div>' +
      Z.hood('Explaining back is the real test. If he can teach it, he owns it. If he gets stuck, ask "What do you do first?" and let him find the rest.', 'Why this matters');
    Z.$$('input[data-k]', stage).forEach(function (cb) { cb.addEventListener('change', function () { st.ticks[+cb.dataset.k] = cb.checked; Z.save(); }); });
    Z.kid('<div class="k-lab">' + e('Your turn to teach') + '</div><div class="k-mid">' + esc(sp ? sp.name : 'The spell') + '</div><div class="k-sm">' + e('Teach Dad in 3 steps.') + '</div>');
  }

  /* ---------- teach the spell ---------- */
  function teachSpell(stage, P, day) {
    var sp = spellOf(day) || {}, box = day.spellbox || {}, hint = ZyGen.hint(day.spell), exQ = String(box.ex || '').split(':')[0].trim(), ex = exQ ? ZyExplain.explain(exQ, hint) : null, shown = 0;
    if (!ex || !ex.steps.length) { exQ = day.probs[0].q; ex = ZyExplain.explain(exQ, hint); if (!ex.steps.length) ex = null; }
    function kidView() {
      if (!ex || !ex.steps.length) { Z.kid('<div class="k-lab">New spell</div><div class="k-mid">' + esc(sp.name || box.nm) + '</div><div class="k-sm">' + esc(box.how || '') + '</div>'); return; }
      Z.kid('<div class="k-lab">New spell: ' + esc(sp.name || box.nm) + '</div><div class="k-mid">' + esc(exQ) + '</div>' + (shown ? '<ol class="k-list">' + ex.steps.slice(0, shown).map(function (s, k) { return '<li' + (k === shown - 1 ? ' class="on"' : '') + '>' + esc(s) + '</li>'; }).join('') + '</ol>' : '<div class="k-sm">' + esc(box.how || '') + '</div>'));
    }
    function draw() {
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">New spell: ' + e(sp.name || box.nm) + '</h2><span class="pill math">Spellbook p. ' + Z.spellbookPage(P.w, P.d) + '</span></div>' +
        '<p style="font-size:1.1rem;margin-top:10px"><b>The move:</b> ' + e(sp.what || box.how) + '</p>' + (box.ex ? '<p><b>Book example:</b> ' + esc(box.ex) + '</p>' : '') +
        Z.hood(sp.why, 'Why it works (for you)') +
        Z.say(sp.teach || [], 'How to teach it') +
        (ex ? '<div class="card flat"><div class="row spread"><b>Do the example together: ' + esc(exQ) + '</b><button class="btn small primary" id="tStep">' + (shown ? (shown >= ex.steps.length ? 'Start over' : 'Next step') : 'Show step 1') + '</button></div><div class="stepsbox" style="margin:6px 0 0;max-width:none"><ol>' + ex.steps.slice(0, shown).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div><p class="muted" style="margin:6px 0 0">' + e('Reveal a step, then ask him for the next one before you show it. Turn on Kid view so he sees it big.') + '</p></div>' : '') +
        Z.det('Common mistakes and fixes', Z.list(sp.mistakes)) +
        Z.det('He should be able to say these 3 steps by Friday', Z.list(sp.gotIt, true));
      var b = Z.$('#tStep', stage); if (b) b.addEventListener('click', function () { shown = shown >= ex.steps.length ? 0 : shown + 1; draw(); });
      Z.keyHandler = function (ev) { if (ev.key === 's' && b) { b.click(); return true; } return false; };
      kidView();
    }
    draw();
  }
  function recapSpell(stage, P, day) {
    var sp = spellOf(day) || {}, box = day.spellbox || {};
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Spell recap: ' + e(sp.name || box.nm || day.title) + '</h2><span class="pill math">Spellbook p. ' + Z.spellbookPage(P.w, P.d) + '</span></div>' +
      Z.say(['Quick: what are the 3 steps of ' + (sp.name || 'our spell').toLowerCase() + '?'], 'Say this') +
      '<div class="checks">' + (sp.gotIt || []).map(function (s) { return '<label><input type="checkbox"> <span>' + e(s) + '</span></label>'; }).join('') + '</div>' +
      (box.ex ? '<p><b>Example:</b> ' + esc(box.ex) + '</p>' : '') + Z.hood(sp.why, 'Why it works (for you)') + Z.det('Common mistakes and fixes', Z.list(sp.mistakes));
    Z.kid('<div class="k-lab">Today\u2019s spell</div><div class="k-mid">' + esc(sp.name || box.nm || '') + '</div><div class="k-sm">' + e('What are the 3 steps?') + '</div>');
  }

  /* ---------- wrap-up ---------- */
  function wrap(stage, P, day) {
    var R = rec(P), rows = [];
    function line(lbl, st) { if (!st || !st.marks) return; var c = { r: 0, o: 0, x: 0 }; st.marks.forEach(function (m) { if (m) c[m]++; }); rows.push([lbl, (c.r + c.o) + ' right' + (c.o ? ' (' + c.o + ' old way)' : '') + (c.x ? ', ' + c.x + ' not yet' : '')]); }
    if (R.chain) rows.push(['Chain', R.chain.result === 'r' ? 'Got it' : R.chain.result === 'x' ? 'Missed' : 'Not done']);
    line('Review', R.review); line('Spell practice', R.probs); line('Wizard Test', R.test);
    if (R.light && R.light.runs && R.light.runs.length) { var l = R.light.runs[R.light.runs.length - 1]; rows.push(['Lightning 10', l.score + '/' + l.of + ' in ' + Z.fmtSecs(l.ms)]); }
    if (R.explain) rows.push(['Explain-back', (R.explain.ticks || []).filter(Boolean).length + ' of 3 steps']);
    stage.innerHTML = '<h2>Wrap-up</h2><table class="t"><tbody>' + rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>' +
      Z.say(['Tell him one thing he did well today. Be specific: "You kept the running total on your thumb the whole time."'], 'End on a win') +
      '<div class="hood"><b class="lbl">Mastery rules</b><p>' + e('Too easy (all right, fast, explained): do two days\u2019 pages in one sitting and test early. Too hard (3 misses in a row): stop, re-teach the box, do 3 easier ones, end on a win. Friday pass: 8 of 10 plus one problem explained out loud.') + '</p></div>' +
      '<p class="muted">' + e('Write the scores on Spellbook page ' + (Z.spellbookPage(P.w, P.d) || '') + '. Answers are on page ' + Z.answerKeyPage(P.w) + '.') + '</p>';
    Z.kid('<div class="k-lab">Math done</div><div class="k-big k-ok">\u2713</div><div class="k-sm">' + e('Next up: chess.') + '</div>');
  }

  /* ---------- Friday: test, memory corner, show ---------- */
  function wizardTest(stage, P, day) {
    var n = day.test.length, need = n === 10 ? 8 : Math.ceil(n * 0.8), R = rec(P);
    runner(stage, P, { id: 'test', list: day.test, mode: 'test', title: n > 10 ? 'Grand Wizard Test' : 'Wizard Test', spell: null,
      intro: '<p class="muted">' + e('No help during the test: no steps, no hints. Read or show each problem, he answers out loud, you mark it. Pass = ' + need + ' of ' + n + ' right plus one problem explained out loud.') + '</p>',
      label: function () { return n > 10 ? 'Grand Wizard Test' : 'Wizard Test'; },
      summary: function (c, total, st, list) {
        var right = c.r + c.o, T = (R.testResult = R.testResult || {});
        var missed = list.map(function (p, k) { return st.marks[k] === 'x' ? p : null; }).filter(Boolean);
        var h = '<div class="checks"><label><input type="checkbox" id="explained"' + (T.explained ? ' checked' : '') + '> <span>' + e('He explained one problem out loud (his pick, or one he missed).') + '</span></label></div>';
        var pass = right >= need && T.explained;
        h += pass ? '<div class="kidsays"><b class="lbl">Passed</b><p>' + e('Spell mastered! Mark it on the term scoreboard (Printables page 3).') + '</p></div>' : (right >= need ? '<div class="say"><b class="lbl">Almost</b><p>' + e('Score is a pass. Now the explain-back to finish it.') + '</p></div>' : '<div class="warn"><b>Not yet.</b> ' + e('Do Thursday-style practice on Monday and retest. No skipping ahead.') + '</div>');
        if (missed.length) h += Z.det('Go over the misses together (' + missed.length + ')', missed.map(function (p) { var ex = ZyExplain.explain(p.q, null); return '<p><b>' + esc(p.q) + ' = ' + esc(p.a) + '</b><br><small>' + esc(ex.method) + ': ' + esc(ex.steps.join(' \u2192 ')) + '</small></p>'; }).join(''));
        T.score = right; T.of = total; T.pass = !!pass; Z.save();
        setTimeout(function () { var cb = Z.$('#explained', stage); if (cb) cb.addEventListener('change', function () { T.explained = cb.checked; T.pass = right >= need && cb.checked; Z.save(); Z.player && Z.player.render(); }); }, 0);
        return h;
      } });
  }
  function memoryCorner(stage, P, day) {
    var items = (day.corners || []).slice(); if (day.show && day.show.memory) items.push(day.show.memory);
    stage.innerHTML = '<h2>Memory corner</h2>' + (items.length ? items.map(function (c) { return '<div class="card flat"><p style="font-size:1.15rem">' + e(c.text) + '</p></div>'; }).join('') : '<p>No memory corner this week.</p>') +
      Z.hood('Benjamin\u2019s phonetic code turns digits into sounds, sounds into words, and words into pictures. 1 = t/d, 2 = n, 3 = m, 4 = r, 5 = L, 6 = j/sh/ch, 7 = k/hard g, 8 = f/v, 9 = p/b, 0 = s/z. It is the same skill as HOLD IT: making numbers into things you can see.', 'What\u2019s going on (for you)') +
      Z.say(['Say them with me 5 times. Then I\u2019ll quiz you, mixed up.'], 'Say this');
    Z.kid('<div class="k-lab">Memory corner</div>' + items.map(function (c) { return '<div class="k-sm" style="font-size:clamp(22px,3.2vw,40px);color:#fff">' + e(c.text) + '</div>'; }).join(''));
  }
  function showProgram(stage, P, day) {
    var prog = (day.show && day.show.program) || [];
    stage.innerHTML = '<h2>The Mathemagic Show</h2>' + Z.say(['Ladies and gentlemen, the Mathemagic Show!'], 'Open the show') + '<ol>' + prog.map(function (x) { return '<li style="font-size:1.1rem;margin:.5em 0">' + e(x) + '</li>'; }).join('') + '</ol>' +
      Z.hood('Film it if you want it for the Zy channel. Let him pick the order. Practice the 1089 trick once before the show: any 3-digit number with first and last digits at least 2 apart, reverse it, subtract, reverse the answer, add. It always makes 1089.', 'Tips') + '<p class="muted">Show program: Spellbook page 76.</p>';
    Z.kid('<div class="k-lab">Tonight</div><div class="k-mid">The Mathemagic Show</div><ol class="k-list" style="font-size:clamp(20px,2.6vw,34px)">' + prog.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ol>');
  }

  /* ---------- placement (Week 0) ---------- */
  function placementIntro(stage, P, which) {
    var pages = { A: 'Placement A: adding and subtracting', B: 'Placement B: multiplying and dividing' };
    stage.innerHTML = '<h2>' + e(pages[which]) + '</h2><span class="pill math">Spellbook p. ' + (which === 'A' ? 3 : 4) + '</span>' +
      Z.say(['Today you show me how you do math in your head. There\u2019s no grade. Just do what you normally do.', 'Tell me how you got each one.'], 'Say this') +
      '<div class="hood"><b class="lbl">Your job today</b><p>' + e('Don\u2019t teach. Watch HOW he solves each one. Left to right (biggest part first, like "47 + 35: 77, then 82") counts as the spell way. Doing it like paper in his head (ones first, carrying) is the old way. Mark each problem, and note anything interesting.') + '</p></div>' +
      '<p class="muted">' + e('12 problems. No timer pressure, but note roughly how long it takes.') + '</p>';
    Z.kid('<div class="k-lab">Placement ' + which + '</div><div class="k-mid">' + e('Show me how you think!') + '</div>');
  }
  function placementResults(stage, P) {
    function cnt(k, id) { var r = (Z.S.math[k] || {})[id]; var c = { r: 0, o: 0, x: 0, n: 0 }; if (r && r.marks) r.marks.forEach(function (m) { if (m) { c[m]++; c.n++; } }); return c; }
    var A = cnt('w0d0', 'placeA'), B = cnt('w0d1', 'placeB'), L = (Z.S.math.w0d2 || {}).ladderBest || 0, recs = [];
    if (!A.n) recs.push('Placement A isn\u2019t marked yet (Tuesday).');
    else if (A.r + A.o >= 10 && A.r >= 8) recs.push('A: ' + (A.r + A.o) + ' of 12, mostly left to right. Run Weeks 1 to 3 at double speed: two Spellbook pages per sitting, and test early.');
    else if (A.r + A.o >= 10) recs.push('A: ' + (A.r + A.o) + ' of 12, but mostly the paper way. Run Weeks 1 to 3 as written: he has the answers, now he learns the spells.');
    else recs.push('A: ' + (A.r + A.o) + ' of 12. Run Weeks 1 to 3 as written, and use More like this for extra practice when a day feels shaky.');
    if (!B.n) recs.push('Placement B isn\u2019t marked yet (Wednesday).');
    else if (B.r + B.o >= 10) recs.push('B: ' + (B.r + B.o) + ' of 12. Weeks 4 to 6 will go fast. Still take every Friday test.');
    else recs.push('B: ' + (B.r + B.o) + ' of 12. Run Weeks 4 to 6 as written.');
    recs.push(L ? 'Chains: he held ' + (L === 8 || L === 11 || L === 18 ? 'an ' : 'a ') + L + '-step chain. The daily chains start at 6 steps and grow to 12; Friday is a record attempt with 3 extra.' : 'Chain ladder not done yet (Thursday).');
    stage.innerHTML = '<h2>Placement results</h2><table class="t"><tbody><tr><th>Placement A</th><td>' + (A.r + A.o) + ' / 12 right (' + A.r + ' left to right)</td></tr><tr><th>Placement B</th><td>' + (B.r + B.o) + ' / 12 right (' + B.r + ' left to right)</td></tr><tr><th>Chain ladder</th><td>' + (L ? L + ' steps' : 'not done') + '</td></tr></tbody></table>' +
      '<div class="kidsays"><b class="lbl">The plan</b>' + recs.map(function (r) { return '<p>' + e(r) + '</p>'; }).join('') + '</div>' +
      Z.hood('Placement only decides speed, not content. Every week still ends with the Friday test, and the method is the point: a right answer the paper way gets praise, then a redo the spell way.', 'Reading the placement') +
      '<p class="muted">Write the plan on Spellbook page 4.</p>';
    Z.kid('<div class="k-lab">Placement week</div><div class="k-big k-ok">Done!</div><div class="k-sm">' + e('Week 1 starts Monday: left-to-right addition.') + '</div>');
  }
  function holdIt(stage) {
    stage.innerHTML = '<h2>HOLD IT</h2>' + Z.hood('This is your technique from your own practice with him, made official: see the number, put it on your finger, feel it. Benjamin\u2019s whole method depends on holding one number steady while you change it, so this is the foundation for the chains and every left-to-right problem.', 'What\u2019s going on (for you)') +
      Z.say(['See it: picture the number big and bright.', 'Place it: put it on a finger.', 'Feel it: press that finger.', 'When the number changes, move it to the next finger. For long problems, the running total lives on your thumb.'], 'Say this') +
      Z.kidsays('He closes his eyes, you say a number ("47"), he sees it, places it, feels it. Then "plus 10": he moves it to the next finger as 57. Do 3 of these before the chain ladder.', 'Do it together');
    Z.kid('<div class="k-lab">HOLD IT</div><ol class="k-list"><li>See it</li><li>Place it</li><li>Feel it</li></ol>');
  }
  function chainLadder(stage, P) {
    var R = rec(P), chains = ZyBook.placement.chains, st = (R.ladder = R.ladder || { idx: 0, res: [] });
    function draw() {
      var i = Math.min(st.idx, chains.length - 1);
      var head = '<div class="tally">' + chains.map(function (c, k) { return '<span data-j="' + k + '" class="' + (st.res[k] === 'r' ? 'r' : st.res[k] === 'x' ? 'x' : '') + (k === i ? ' cur' : '') + '">' + c.steps.length + '</span>'; }).join('') + '</div>';
      chainRunner(stage, P, { id: 'ladder' + i, chain: chains[i], title: 'Chain ladder: ' + chains[i].steps.length + ' steps',
        intro: '<p class="muted">' + e('4 chains: 6, 8, 10 and 12 steps. Stop at the first miss. His level is the longest chain he got right.') + '</p>' + head,
        after: st.res[i] ? '<div class="row" style="justify-content:center;margin-top:12px">' + (st.res[i] === 'r' && i < chains.length - 1 ? '<button class="btn primary" id="lNext">Next chain (' + chains[i + 1].steps.length + ' steps)</button>' : '<span class="pill ok">Ladder finished: best ' + (R.ladderBest || 0) + ' steps</span>') + '</div>' : '',
        onResult: function (res) { st.res[i] = res; if (res === 'r') R.ladderBest = Math.max(R.ladderBest || 0, chains[i].steps.length); Z.save(); setTimeout(draw, 300); } });
      var nb = Z.$('#lNext', stage); if (nb) nb.addEventListener('click', function () { st.idx = i + 1; Z.save(); draw(); });
      Z.$$('.tally span', stage).forEach(function (s) { s.addEventListener('click', function () { st.idx = +s.dataset.j; Z.save(); draw(); }); });
    }
    draw();
  }

  /* ---------- the block ---------- */
  Z.blocks.math = function (w, d) {
    var steps = [], info = Z.dayInfo(w, d);
    if (w === 0) {
      var A = ZyBook.placement.A, B = ZyBook.placement.B;
      var plabel = function () { return 'Placement'; };
      if (d === 0) steps = [{ id: 'intro', title: 'How placement works', mins: '2 min', render: function (s, P) { placementIntro(s, P, 'A'); } }, { id: 'placeA', title: 'Placement A (12)', mins: '10 min', render: function (s, P) { runner(s, P, { id: 'placeA', list: A, mode: 'placement', title: 'Placement A', label: plabel }); } }];
      else if (d === 1) steps = [{ id: 'intro', title: 'How placement works', mins: '2 min', render: function (s, P) { placementIntro(s, P, 'B'); } }, { id: 'placeB', title: 'Placement B (12)', mins: '10 min', render: function (s, P) { runner(s, P, { id: 'placeB', list: B, mode: 'placement', title: 'Placement B', label: plabel }); } }];
      else if (d === 2) steps = [{ id: 'hold', title: 'HOLD IT', mins: '3 min', render: holdIt }, { id: 'ladder', title: 'Chain ladder', mins: '10 min', render: chainLadder }];
      else steps = [{ id: 'results', title: 'Results and the plan', mins: '5 min', render: placementResults }, { id: 'hold', title: 'HOLD IT practice', mins: '3 min', render: function (s, P) { var R = rec(P); if (!R.practiceChain) { R.practiceChain = ZyGen.chain(6, 1); Z.save(); } chainRunner(s, P, { id: 'chain', chain: R.practiceChain, title: 'A 6-step chain, just for fun' }); } }];
      return { blockName: 'Math', mins: '15 min', title: ['Placement A', 'Placement B', 'Chain ladder', 'Placement results'][d] || 'Placement', steps: steps };
    }
    var day = ZyBook.weeks[w][d], sp = spellOf(day);
    steps.push({ id: 'chain', title: day.friday ? 'Record chain' : 'Warm-up chain', mins: '2 min', render: function (s, P) { chainRunner(s, P, { id: 'chain', chain: day.chain, title: (day.friday ? 'Record chain: ' : 'Warm-up chain: ') + day.chain.steps.length + ' steps', intro: Z.say([day.friday ? 'Record attempt! ' + day.chain.steps.length + ' steps. Eyes closed.' : 'Eyes closed. I\u2019ll say a number and then some steps. Hold it.'], 'Say this') + '<p class="muted">' + e('Read each step, about 3 to 5 seconds apart, or tap "Read it to him". No looking, no writing. HOLD IT: see it, place it, feel it.') + '</p>' }); } });
    if (day.friday) {
      steps.push({ id: 'test', title: day.test.length > 10 ? 'Grand Wizard Test' : 'Wizard Test', mins: '8 min', render: function (s, P) { wizardTest(s, P, day); } });
      steps.push({ id: 'memory', title: 'Memory corner', mins: '3 min', render: function (s, P) { memoryCorner(s, P, day); } });
      if (day.show) steps.push({ id: 'show', title: 'Mathemagic Show', mins: 'show time', render: function (s, P) { showProgram(s, P, day); } });
    } else {
      if (day.review && day.review.length) steps.push({ id: 'review', title: 'Review (' + day.review.length + ')', mins: '2 min', render: function (s, P) { runner(s, P, { id: 'review', list: day.review, title: 'Review', label: function () { return 'Review: an older spell'; }, intro: '<p class="muted">' + e('Problems from earlier spells. Ask "Which spell is this?" before he answers.') + '</p>' }); } });
      steps.push({ id: 'spell', title: day.intro ? 'Teach the spell' : 'Spell recap', mins: day.intro ? '3 min' : '1 min', render: function (s, P) { if (day.intro) teachSpell(s, P, day); else recapSpell(s, P, day); } });
      steps.push({ id: 'probs', title: 'Spell practice (' + day.probs.length + ')', mins: '6 min', render: function (s, P) { runner(s, P, { id: 'probs', list: day.probs, spell: day.spell, title: 'Spell practice: ' + (sp ? sp.name : day.title), label: function (i, n) { return i >= day.probs.length ? 'Extra practice' : i < 4 ? 'Together: say every step out loud' : 'Solo: just the answer'; }, intro: '<p class="muted">' + e('Problems 1 to 4: he says every step out loud. 5 to 8: he can go silent. Stuck? "Show the steps" reveals one step at a time: show one, ask him for the next.') + '</p>' }); } });
      steps.push({ id: 'light', title: 'Lightning 10', mins: '2 min', render: function (s, P) { lightning(s, P, day.light); } });
      steps.push({ id: 'explain', title: 'Explain-back', mins: '1 min', render: function (s, P) { explainBack(s, P, sp); } });
    }
    steps.push({ id: 'wrap', title: 'Wrap-up', mins: '1 min', render: function (s, P) { wrap(s, P, day); } });
    return { blockName: 'Math', mins: '15 min', title: day.friday ? day.title : (sp ? sp.name : day.title), steps: steps };
  };
})();
