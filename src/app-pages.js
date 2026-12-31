/* Pages: Today/Day, Week, Progress, Guide, Settings. Boot. */
(function () {
  'use strict';
  var esc = Z.esc, e = Z.e;
  var FILES = { book: 'files/Zion-Mental-Math-Spellbook-Winter-2027.pdf', print: 'files/Zion-Daily-Three-Printables.pdf', kit: 'files/zion-builds-starter.zip', plan: 'https://github.com/jbellsolutions/zion-daily-three/blob/main/files/Zion-Daily-Three-Curriculum.md', tutor: 'https://github.com/jbellsolutions/zion-daily-three/blob/main/files/Co-Teacher-Prompt.md' };
  Z.FILES = FILES;
  function firstSentences(t, n) { var m = String(t || '').match(/[^.!?]+[.!?]+/g) || [t]; return m.slice(0, n || 1).map(function (x) { return String(x).trim(); }).join(' '); }
  function stepCount(block, w, d) { try { return Z.blocks[block](w, d).steps.length; } catch (er) { return 0; } }
  function status(block, w, d) {
    if (Z.isDone(block, w, d)) return '<span class="pill ok">\u2713 Done</span>';
    if (Z.started(block, w, d)) { var i = Z.S.pos[Z.doneKey(block, w, d)] || 0; return '<span class="pill gold">In progress: step ' + (i + 1) + ' of ' + stepCount(block, w, d) + '</span>'; }
    return '<span class="pill">Not started</span>';
  }
  function playBtn(block, w, d) { var lbl = Z.isDone(block, w, d) ? 'Do it again' : Z.started(block, w, d) ? 'Resume' : 'Start'; return '<a class="btn ' + (Z.isDone(block, w, d) ? '' : 'primary') + '" href="#/play/' + block + '/' + w + '/' + d + '">' + lbl + '</a>'; }
  function dots(w, d) { return '<span class="dots"><i class="' + (Z.isDone('math', w, d) ? 'm' : '') + '"></i><i class="' + (Z.isDone('chess', w, d) ? 'c' : '') + '"></i><i class="' + (Z.isDone('build', w, d) ? 'b' : '') + '"></i></span>'; }
  function clampDay(w, d) { w = Math.max(0, Math.min(12, w)); d = Math.max(0, Math.min(Z.daysIn(w) - 1, d)); return [w, d]; }
  function shift(w, d, by) { d += by; if (d < 0) { w--; if (w < 0) return [0, 0]; d = Z.daysIn(w) - 1; } else if (d >= Z.daysIn(w)) { w++; if (w > 12) return [12, 4]; d = 0; } return [w, d]; }
  function mathInfo(w, d) {
    if (w === 0) { var t = ['Placement A: adding and subtracting', 'Placement B: multiplying and dividing', 'HOLD IT + the chain ladder', 'Placement results + the plan'][d]; return { title: t, sub: Z.spellbookPage(0, d) ? 'Spellbook p. ' + Z.spellbookPage(0, d) : 'Results page in the app', prep: 'Placement: don\u2019t teach, watch how he solves each problem. Left to right counts as the spell way.' }; }
    var day = ZyBook.weeks[w][d], sp = ZySpells[day.spell];
    if (day.friday) return { title: day.title, sub: 'Spellbook p. ' + Z.spellbookPage(w, d) + ' \u00b7 answers p. ' + Z.answerKeyPage(w), prep: 'Friday: Wizard Test (pass = ' + (day.test.length > 10 ? '18 of 22' : '8 of 10') + ' plus one problem explained), record chain, and the memory corner.' };
    return { title: (day.intro ? 'New spell: ' : '') + (sp ? sp.name : day.title), sub: 'Spellbook p. ' + Z.spellbookPage(w, d) + ' \u00b7 answers p. ' + Z.answerKeyPage(w), prep: (sp ? sp.name + ': ' + firstSentences(sp.why, 2) : day.title) };
  }
  function chessInfo(w, d) {
    var G = ZyChess.weeks[w];
    if (w === 0) return { title: 'Placement', sub: G.days[d], prep: firstSentences(G.dadKnow, 2) };
    return { title: G.title, sub: d === 0 ? 'Mini-lesson: ' + G.lesson.title : G.days[d - 1], prep: G.title + ': ' + firstSentences(G.dadKnow, 2) };
  }
  function buildInfo(w, d) { var B = ZyBuild.weeks[w]; return { title: B.title + ': ' + B.project, sub: Z.buildDayFocus(w, d), prep: B.title + ': ' + firstSentences(B.hood, 2) }; }

  /* ---------- Today / Day ---------- */
  Z.pages.today = function (app) { var t = Z.todayRef(); dayPage(app, t.w, t.d, t.note, true); };
  Z.pages.day = function (app, args) { var c = clampDay(+args[0] || 0, +args[1] || 0); dayPage(app, c[0], c[1], '', false); };
  function dayPage(app, w, d, note, isToday) {
    var info = Z.dayInfo(w, d), M = mathInfo(w, d), C = chessInfo(w, d), B = buildInfo(w, d), prev = shift(w, d, -1), next = shift(w, d, 1);
    var strip = []; for (var k = 0; k < Z.daysIn(w); k++) { var di = Z.dayInfo(w, k); strip.push('<a class="daychip' + (k === d ? ' on' : '') + '" href="#/day/' + w + '/' + k + '">' + di.short + ' ' + di.date.getDate() + ' ' + dots(w, k) + '</a>'); }
    var weekSel = '<select id="wkSel" aria-label="Week" style="width:auto">' + Array.from({ length: 13 }, function (_, i) { return '<option value="' + i + '"' + (i === w ? ' selected' : '') + '>Week ' + i + ': ' + esc(Z.weekTitle(i)) + '</option>'; }).join('') + '</select>';
    var startNote = (w === 0 && d === 0 && new Date() < new Date(2026, 11, 29)) ? '<div class="say"><b class="lbl">Tonight</b><p>' + e('Placement starts tomorrow. Print Spellbook pages 3 and 4 and the Printables, set up a chess board, and read the Guide tab (5 minutes).') + '</p></div>' : '';
    app.innerHTML = '<div class="hero"><div><small class="muted">' + (isToday ? 'Today \u00b7 ' : '') + 'Week ' + w + ': ' + esc(Z.weekTitle(w)) + '</small><h1>' + esc(info.label) + '</h1>' + (note ? '<p class="muted" style="margin:4px 0 0">' + e(note) + '</p>' : '') + '</div>' +
      '<div class="row"><a class="btn small" href="#/day/' + prev[0] + '/' + prev[1] + '">\u2039 Previous day</a><a class="btn small" href="#/today">Today</a><a class="btn small" href="#/day/' + next[0] + '/' + next[1] + '">Next day \u203a</a></div></div>' +
      '<div class="row spread"><div class="daystrip">' + strip.join('') + '</div>' + weekSel + '</div>' + startNote +
      '<div class="grid g3">' +
      card('math', 'Math', '15 min', M, w, d) + card('chess', 'Chess', '25 to 30 min', C, w, d) + card('build', 'Agent Lab', (w === 0 ? d === 3 : d === 4) ? '20 min' : '60 min', B, w, d) + '</div>' +
      (w <= 1 && Z.radioCard ? Z.radioCard() : '') + (w <= 1 && Z.labCard ? Z.labCard(3) : '') + (w === 2 && Z.jarvisCard ? Z.jarvisCard() : '') + (w >= 1 && w <= 2 && Z.labCard ? Z.labCard(4) : '') +
      '<div class="card prep"><h2>Your 2-minute prep</h2><ul><li><span class="pill math">Math</span> ' + e(M.prep) + '</li><li><span class="pill chess">Chess</span> ' + e(C.prep) + '</li><li><span class="pill build">Agent Lab</span> ' + e(B.prep) + '</li></ul><div class="row"><a class="btn small" href="#/week/' + w + '">Read the whole week</a><a class="btn small ghost" href="#/guide">How this works</a></div></div>' +
      '<div class="card"><h3>Before you start</h3><ul><li>' + (w === 0 && d === 3 ? 'Nothing to print today.' : 'Spellbook ' + (Z.spellbookPage(w, d) ? '<a target="_blank" rel="noopener" href="' + FILES.book + '#page=' + Z.spellbookPage(w, d) + '">page ' + Z.spellbookPage(w, d) + '</a> printed, a pencil for scores' : '')) + '</li><li>A real chess board, and the <a target="_blank" rel="noopener" href="' + FILES.print + '#page=2">chess journal</a> if you like paper</li><li>' + e('His Mac with Claude Code or Codex, signed in with your account') + '</li><li>' + e('Kid view: press K (or the gold button) to show him a big, clean screen with no answers. Settings has a second-screen mode for a TV or second monitor.') + '</li></ul></div>';
    Z.$('#wkSel', app).addEventListener('change', function (ev) { location.hash = '#/day/' + ev.target.value + '/0'; });
    Z.kid('<div class="k-lab">' + esc(info.label) + '</div><div class="k-mid">Math \u00b7 Chess \u00b7 Agent Lab</div><div class="k-sm">' + e(M.title) + '</div>');
  }
  function card(block, name, mins, I, w, d) {
    return '<div class="card block ' + block + '"><span class="pill ' + block + '">' + name + ' \u00b7 ' + mins + '</span><h2>' + e(I.title) + '</h2><p class="muted grow">' + e(I.sub) + '</p><div class="status">' + status(block, w, d) + '</div><div class="row">' + playBtn(block, w, d) + '</div></div>';
  }

  /* ---------- Week ---------- */
  Z.pages.week = function (app, args) {
    var w = args[0] !== undefined && args[0] !== '' ? Math.max(0, Math.min(12, +args[0])) : Z.todayRef().w;
    var G = ZyChess.weeks[w], B = ZyBuild.weeks[w], d0 = Z.dayInfo(w, 0), dl = Z.dayInfo(w, Z.daysIn(w) - 1);
    var mathDays = [], spells = [];
    for (var d = 0; d < Z.daysIn(w); d++) { var MI = mathInfo(w, d); mathDays.push('<li><a href="#/day/' + w + '/' + d + '">' + Z.dayInfo(w, d).short + '</a>: ' + e(MI.title) + '</li>'); if (w > 0) { var sk = ZyBook.weeks[w][d].spell; if (sk && spells.indexOf(sk) < 0) spells.push(sk); } }
    var spellDet = spells.map(function (k) { var s = ZySpells[k]; return Z.det(s.name, '<p><b>The move:</b> ' + e(s.what) + '</p>' + Z.hood(s.why, 'Why it works') + Z.say(s.teach, 'How to teach it') + '<p><b>Mistakes:</b></p>' + Z.list(s.mistakes) + '<p><b>He can say:</b></p>' + Z.list(s.gotIt, true)); }).join('');
    var chessDays = (w === 0 ? G.days : ['Mini-lesson: ' + G.lesson.title].concat(G.days)).map(function (t, k) { return '<li><b>' + Z.dayInfo(w, k).short + ':</b> ' + e(t) + '</li>'; }).join('');
    var buildDays = (B.days || []).map(function (t, k) { return '<li><b>' + Z.dayInfo(w, k).short + ':</b> ' + e(t) + '</li>'; }).join('');
    app.innerHTML = '<div class="hero"><div><small class="muted">' + esc(d0.label) + ' to ' + esc(dl.label) + '</small><h1>Week ' + w + ': ' + esc(Z.weekTitle(w)) + '</h1></div><div class="row">' + (w > 0 ? '<a class="btn small" href="#/week/' + (w - 1) + '">\u2039 Week ' + (w - 1) + '</a>' : '') + (w < 12 ? '<a class="btn small" href="#/week/' + (w + 1) + '">Week ' + (w + 1) + ' \u203a</a>' : '') + '<a class="btn small primary" href="#/day/' + w + '/0">Go to ' + d0.short + '</a></div></div>' +
      '<div class="grid g3">' +
      '<div class="card block math"><span class="pill math">Math</span><h2>' + esc(Z.weekTitle(w)) + '</h2><ol>' + mathDays.join('') + '</ol>' + (w > 0 ? '<p class="muted">Spellbook pages ' + Z.spellbookPage(w, 0) + ' to ' + Z.spellbookPage(w, 4) + ', answers p. ' + Z.answerKeyPage(w) + '.</p>' : '<p class="muted">Spellbook pages 3 and 4.</p>') + '</div>' +
      '<div class="card block chess"><span class="pill chess">Chess</span><h2>' + e(G.title) + '</h2><p><b>Goal:</b> ' + e(G.goal) + '</p><ul>' + chessDays + '</ul></div>' +
      '<div class="card block build"><span class="pill build">Build</span><h2>' + e(B.title) + '</h2><p><b>Build:</b> ' + e(B.project) + '<br><b>Done when:</b> ' + e(B.spec[2]) + '</p><ul>' + buildDays + '</ul></div></div>' +
      (w <= 1 && Z.radioCard ? Z.radioCard() : '') + (w === 2 && Z.jarvisCard ? Z.jarvisCard() : '') + '<div class="card"><h2>Your guide for the week</h2>' +
      (spells.length ? '<h3><span class="pill math">Math</span> The spells</h3>' + spellDet : '<h3><span class="pill math">Math</span> Placement</h3><p>' + e('Two placement pages and a chain ladder decide the speed of Weeks 1 to 6. Watch how he solves, don\u2019t teach.') + '</p>') +
      '<h3 style="margin-top:16px"><span class="pill chess">Chess</span> ' + e(G.theme) + '</h3>' + Z.hood(G.dadKnow) +
      '<div class="grid g2"><div class="boardwrap">' + Z.board(G.lesson.fen, (G.lesson.fen.split(' ')[1] === 'b')) + '<small>' + e(G.lesson.title) + ': ' + esc(G.lesson.answer) + '</small></div><div>' + Z.say(G.thinkLines, 'Your think-aloud lines') + G.watch.map(function (x) { return '<p><b>' + e(x[0]) + '.</b> ' + e(x[1]) + '</p>'; }).join('') + '<p><b>Drill:</b> ' + e(G.drill) + '</p></div></div>' +
      '<h3 style="margin-top:16px"><span class="pill build">Build</span> ' + e(B.title) + '</h3>' + Z.hood(B.hood) + '<p><b>Zion says:</b> ' + e(B.say) + '</p><p><b>Proof:</b> ' + e(B.proof) + '</p>' + Z.det('Words', '<ul>' + (B.words || []).map(function (x) { return '<li><b>' + esc(x[0]) + '</b>: ' + e(x[1]) + '</li>'; }).join('') + '</ul>') + Z.det('Watch for', Z.list(B.watch)) + '</div>';
    Z.kid('<div class="k-lab">Week ' + w + '</div><div class="k-mid">' + esc(Z.weekTitle(w)) + '</div><div class="k-sm">' + e(G.title + ' \u00b7 ' + B.project) + '</div>');
  };

  /* ---------- Progress ---------- */
  Z.pages.progress = function (app) {
    var S = Z.S, passed = 0, chainRec = 0, bestL = null, daysAll = 0, buildN = 0, rows = [];
    for (var w = 0; w <= 12; w++) {
      var mdone = 0, bdone = 0, test = '';
      for (var d = 0; d < Z.daysIn(w); d++) {
        if (Z.isDone('math', w, d)) mdone++; if (Z.isDone('build', w, d)) { bdone++; buildN++; }
        if (Z.isDone('math', w, d) && Z.isDone('chess', w, d) && Z.isDone('build', w, d)) daysAll++;
        var R = S.math['w' + w + 'd' + d] || {};
        if (R.chain && R.chain.result === 'r' && w > 0) chainRec = Math.max(chainRec, ZyBook.weeks[w][d].chain.steps.length);
        if (w === 0 && R.ladderBest) chainRec = Math.max(chainRec, R.ladderBest);
        if (R.light && R.light.runs) R.light.runs.forEach(function (r) { if (r.score === r.of && (!bestL || r.ms < bestL)) bestL = r.ms; });
        if (R.testResult && R.testResult.of) { test = R.testResult.score + '/' + R.testResult.of + (R.testResult.pass ? ' \u2713 passed' : ''); if (R.testResult.pass) passed++; }
      }
      var g = S.chess.games.filter(function (x) { return x.w === w; }), wins = g.filter(function (x) { return x.result === 'W'; }).length, losses = g.filter(function (x) { return x.result === 'L'; }).length, draws = g.length - wins - losses;
      rows.push('<tr><td><a href="#/week/' + w + '">Week ' + w + '</a><br><small>' + esc(Z.weekTitle(w)) + '</small></td><td>' + mdone + '/' + Z.daysIn(w) + '</td><td>' + (test || (w === 0 ? 'placement' : '')) + '</td><td>' + (g.length ? wins + '-' + losses + '-' + draws : '') + '</td><td>' + bdone + '/' + Z.daysIn(w) + '</td></tr>');
    }
    var G = S.chess.games, W = G.filter(function (x) { return x.result === 'W'; }).length, L = G.filter(function (x) { return x.result === 'L'; }).length, D = G.length - W - L;
    var tiles = [['Wizard Tests passed', passed + ' / 12'], ['Chain record', chainRec ? chainRec + ' steps' : '\u2013'], ['Best perfect Lightning 10', bestL ? Z.fmtSecs(bestL) : '\u2013'], ['Chess (' + Z.kidName() + ' W-L-D)', W + '-' + L + '-' + D], ['Handicap now', ZyChess.ladder[S.chess.ladder || 0]], ['Build sessions', String(buildN)], ['Full days (all three)', String(daysAll)]];
    var logs = Object.keys(S.build).filter(function (k) { return /^w\d+d\d+$/.test(k) && S.build[k].log && (S.build[k].log.built || S.build[k].log.proof); }).sort(function (a, b) { var A = a.match(/\d+/g).map(Number), B = b.match(/\d+/g).map(Number); return B[0] - A[0] || B[1] - A[1]; });
    app.innerHTML = '<div class="hero"><h1>Progress</h1><span class="muted">' + (Z.storageOK() ? 'Saved in this browser on this device.' : 'This browser blocks saving. Progress lasts until you close the tab; use Export.') + '</span></div>' +
      '<div class="grid g3">' + tiles.map(function (t) { return '<div class="card"><small class="muted">' + e(t[0]) + '</small><div class="score" style="text-align:left;font-size:1.7rem">' + e(t[1]) + '</div></div>'; }).join('') + '</div>' +
      '<div class="card"><h2>Week by week</h2><table class="t"><thead><tr><th>Week</th><th>Math days</th><th>Wizard Test</th><th>Chess W-L-D</th><th>Build days</th></tr></thead><tbody>' + rows.join('') + '</tbody></table></div>' +
      '<div class="card"><h2>Chess journal</h2>' + (G.length ? '<table class="t"><thead><tr><th>Day</th><th>Result</th><th>Turning point</th><th>Best move</th><th>Next time</th></tr></thead><tbody>' + G.slice().reverse().map(function (g) { return '<tr><td>W' + g.w + ' ' + esc(Z.dayInfo(g.w, g.d).short) + '</td><td>' + Z.chessResultText(g) + '</td><td>' + esc(g.turning || '') + '</td><td>' + esc(g.best || '') + '</td><td>' + esc(g.different || '') + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="muted">No games saved yet.</p>') + '</div>' +
      '<div class="card"><div class="row spread"><h2 style="margin:0">Builder logbook</h2>' + (logs.length ? '<button class="btn small" id="cpLogs">Copy all for LOGBOOK.md</button>' : '') + '</div>' + (logs.length ? logs.map(function (k) { return '<pre class="copybox" style="padding-right:16px">' + esc(Z.buildLogMarkdown(k)) + '</pre>'; }).join('') : '<p class="muted">No logbook entries yet.</p>') + '</div>' +
      '<div class="card"><h2>Backup</h2><p class="muted">' + e('Progress lives in this browser. Export a backup now and then, or to move to another device.') + '</p><div class="row"><button class="btn" id="exp">Export backup</button><label class="btn">Import backup<input type="file" id="imp" accept="application/json" hidden></label><button class="btn bad" id="rst">Reset everything</button></div></div>';
    var cp = Z.$('#cpLogs', app); if (cp) cp.addEventListener('click', function () { Z.copy(logs.map(function (k) { return Z.buildLogMarkdown(k); }).join('\n')); });
    wireBackup(app);
  };
  function wireBackup(app) {
    var ex = Z.$('#exp', app); if (ex) ex.addEventListener('click', function () { Z.download('daily-three-backup-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(Z.S, null, 1)); });
    var im = Z.$('#imp', app); if (im) im.addEventListener('change', function () { var f = im.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { var obj = JSON.parse(r.result); if (!obj || typeof obj !== 'object') throw new Error('bad'); Z.replaceState(obj); Z.toast('Backup restored'); Z.route(); } catch (er) { Z.toast('That file is not a Daily Three backup'); } }; r.readAsText(f); });
    var rs = Z.$('#rst', app); if (rs) rs.addEventListener('click', function () { if (window.confirm('Erase all progress in this browser? Export a backup first if you want to keep it.')) { var keep = Z.S.settings; Z.replaceState({ settings: keep }); Z.toast('Reset done'); Z.route(); } });
  }

  /* ---------- Guide ---------- */
  Z.pages.guide = function (app, args) {
    var tab = args[0] || 'how', tabs = [['how', 'How it works'], ['spells', 'All spells'], ['chess', 'Chess lessons'], ['build', 'Agent Lab missions'], ['files', 'Printables + files']];
    var head = '<div class="hero"><h1>Teacher\u2019s guide</h1><div class="row">' + tabs.map(function (t) { return '<a class="btn small' + (t[0] === tab ? ' primary' : '') + '" href="#/guide/' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</div></div>';
    var body = '';
    if (tab === 'how') body = guideHow();
    else if (tab === 'spells') { for (var w = 1; w <= 12; w++) { var seen = []; ZyBook.weeks[w].forEach(function (d) { if (d.spell && seen.indexOf(d.spell) < 0) seen.push(d.spell); }); body += '<div class="card"><h2>Week ' + w + ': ' + esc(Z.weekTitle(w)) + '</h2>' + seen.map(function (k) { var s = ZySpells[k]; return Z.det(s.name, '<p><b>The move:</b> ' + e(s.what) + '</p>' + Z.hood(s.why, 'Why it works') + Z.say(s.teach, 'How to teach it') + '<p><b>Mistakes and fixes</b></p>' + Z.list(s.mistakes) + '<p><b>He can say</b></p>' + Z.list(s.gotIt, true)); }).join('') + '</div>'; } }
    else if (tab === 'chess') body = ZyChess.weeks.map(function (G) { var L = G.lesson; return '<div class="card"><h2>Week ' + G.w + ': ' + e(G.title) + '</h2><div class="grid g2"><div class="boardwrap">' + Z.board(L.fen, L.fen.split(' ')[1] === 'b') + '<small>' + (L.fen.split(' ')[1] === 'b' ? 'Black' : 'White') + ' to move \u00b7 <a target="_blank" rel="noopener" href="' + Z.lichessAnalysis(L.fen) + '">Lichess</a></small></div><div><p><b>' + e(L.title) + '</b></p>' + L.qa.map(function (x) { return '<p><b>' + e(x[0]) + '</b><br>' + e(x[1]) + '</p>'; }).join('') + '<p class="muted">' + e(L.why) + '</p></div></div>' + Z.det('What\u2019s going on (for you)', '<p>' + e(G.dadKnow) + '</p>') + '</div>'; }).join('');
    else if (tab === 'build') body = ZyBuild.weeks.map(function (B) { return '<div class="card"><h2>Week ' + B.w + ': ' + e(B.title) + '</h2><p><b>Build:</b> ' + e(B.project) + ' <span class="pill">' + esc(B.folder) + '</span><br><b>Learn:</b> ' + e(B.learn) + '</p><p><b>Spec:</b> ' + e(B.spec[0]) + ' / ' + e(B.spec[1]) + ' / Done when: ' + e(B.spec[2]) + '</p><p><b>Zion says:</b> ' + e(B.say) + '</p>' + Z.hood(B.hood) + '</div>'; }).join('');
    else body = '<div class="card"><h2>Printables and files</h2><ul>' +
      '<li><a target="_blank" rel="noopener" href="' + FILES.book + '">Mental Math Spellbook (PDF, 77 pages)</a>: placement p. 3 to 4, Week 1 starts p. 5, each week is 5 daily pages plus an answer key, show program p. 76.</li>' +
      '<li><a target="_blank" rel="noopener" href="' + FILES.print + '">Daily Three Printables (PDF, 5 pages)</a>: daily checklist, chess journal, term scoreboard, Builder\u2019s Code poster, bake-off scorecard.</li>' +
      '<li><a href="' + FILES.kit + '">zion-builds starter kit (zip)</a>: AGENTS.md coach rules, CLAUDE.md, MISSIONS.md, LOGBOOK.md, DAD-SETUP.md. Unzip it to ~/zion-builds on his Mac.</li>' +
      '<li><a target="_blank" rel="noopener" href="' + FILES.plan + '">The full term plan (Markdown)</a></li>' +
      '<li><a target="_blank" rel="noopener" href="https://github.com/jbellsolutions/zion-daily-three/blob/main/files/Build-Lab-03-Starbase-Mac-Server.md">Build Lab 03: Starbase (Markdown)</a> and <a target="_blank" rel="noopener" href="https://github.com/jbellsolutions/zion-daily-three/blob/main/files/Build-Lab-04-Cargo-Bay-PC-Server.md">Build Lab 04: Cargo Bay (Markdown)</a>: the two home-server labs, step by step, for printing.</li>' +
      '<li><a target="_blank" rel="noopener" href="' + FILES.tutor + '">Co-teacher prompt (Markdown)</a>: paste it into a ChatGPT project or a Claude Project to get a helper that explains spells, makes extra problems and checks them, for you.</li></ul></div>';
    app.innerHTML = head + body;
    Z.kid('<div class="k-lab">Daily Three</div><div class="k-mid">Math \u00b7 Chess \u00b7 Agent Lab</div>');
  };
  function guideHow() {
    var day = [['Math', '15 min', 'Chain, review, the spell, Lightning 10, explain-back'], ['Chess', '25 to 30 min', '3 puzzles, one game played out loud, 3 questions and the journal'], ['AI Agent Lab', '60 min (Fri 20)', 'Agent Build days: one space or Minecraft mission step in Claude Code or Codex, ending with proof, a save and the logbook. Hardware Lab days: a real machine, one session, the AI helper guides.']];
    var week = [['Mon', 'New spell', 'New theme: mini-lesson on a board', 'New mission: he writes the 3-line spec'], ['Tue', 'Practice', 'Game + review', 'Plan, then build'], ['Wed', 'Practice or second spell', 'Game + review', 'Build, then prove'], ['Thu', 'Mixed practice', 'Game + review', 'Polish, save, ship if ready'], ['Fri', 'Wizard Test + memory corner', 'Game + best game of the week', 'Show and Tell']];
    return '<div class="card"><h2>You teach, he does</h2><p>' + e('Every lesson in this app is a script for you. Each step tells you what to say, what Zion does, and what is really going on underneath, so you understand the idea well enough to explain it two different ways. Work through the steps on your phone, tablet or laptop. When he should see something (a problem, a board, the 3 questions), press K or the gold Kid view button: it shows a big clean screen with no answers. With a second monitor or TV, use the second-screen mode in Settings and keep your screen to yourself.') + '</p>' +
      '<table class="t"><thead><tr><th>Block</th><th>Time</th><th>What happens</th></tr></thead><tbody>' + day.map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + e(r[2]) + '</td></tr>'; }).join('') + '</tbody></table><p class="muted">' + e('Order that works best: math first (fresh brain), chess second, building last (most fun, so it is the reward). Blocks can be split across the day. Busy day: run the 20-minute Agent Lab (one step, one proof, one save). Hardware Labs and the time rules are in the Agent Lab tab.') + '</p></div>' +
      '<div class="card"><h2>The week</h2><table class="t"><thead><tr><th>Day</th><th>Math</th><th>Chess</th><th>Agent Lab</th></tr></thead><tbody>' + week.map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + e(r[1]) + '</td><td>' + e(r[2]) + '</td><td>' + e(r[3]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="grid g2"><div class="card"><h2><span class="pill math">Math</span> How to run it</h2><ul><li><b>HOLD IT:</b> ' + e('see it, place it, feel it. The running total sits on his thumb.') + '</li><li><b>' + e('He talks, you listen.') + '</b> ' + e('Problems 1 to 4 he says every step out loud. 5 to 8 he can go silent.') + '</li><li><b>' + e('Stuck?') + '</b> ' + e('"Show the steps" reveals one step at a time. Show one, ask him for the next.') + '</li><li><b>' + e('The method is the point.') + '</b> ' + e('A right answer done the paper way gets praise, then a redo the spell way. Mark it "Right, old way".') + '</li><li><b>Friday:</b> ' + e('pass is 8 of 10 plus one problem explained. Not yet? Thursday-style practice on Monday and retest.') + '</li><li><b>' + e('Too easy or too hard?') + '</b> ' + e('All right and fast: two pages in one sitting. 3 misses in a row: stop, re-teach, 3 easier ones, end on a win.') + '</li></ul></div>' +
      '<div class="card"><h2><span class="pill chess">Chess</span> How to run it</h2><p><b>' + e('Before every move (at least the first 10):') + '</b></p>' + Z.list(ZyChess.think, true) + '<p><b>After the game:</b></p>' + Z.list(ZyChess.after) + '<p>' + e('Say your own reasons out loud on your moves. That is where the strategy talk happens. Keep it close to 50/50 with the handicap ladder (the journal tracks it).') + '</p></div></div>' +
      '<div class="grid g2"><div class="card"><h2><span class="pill build">Agent Lab</span> The Builder\u2019s Loop</h2><ol>' + ZyBuild.loop.map(function (l) { return '<li><b>' + esc(l[0]) + ':</b> ' + e(l[1]) + '</li>'; }).join('') + '</ol><p><b>' + e('Your 4 questions:') + '</b> ' + ZyBuild.questions.map(function (q) { return e(q); }).join(' \u00b7 ') + '</p></div>' +
      '<div class="card"><h2>The Builder\u2019s Code</h2>' + Z.list(ZyBuild.code, true) + '<p><b>Permissions:</b> ' + e('Weeks 0 to 4 default mode (asks before edits and commands); from Week 5 accept-edits inside his folder is fine; never bypass mode. Your accounts, with you in the room (Anthropic requires users to be 18+).') + '</p></div></div>' +
      '<div class="card"><h2>Keyboard shortcuts</h2><p><span class="kbd">K</span> kid view \u00b7 <span class="kbd">Esc</span> close kid view \u00b7 <span class="kbd">N</span>/<span class="kbd">B</span> next or back step \u00b7 Problems: <span class="kbd">1</span> right, <span class="kbd">2</span> right old way, <span class="kbd">3</span> not yet, <span class="kbd">S</span> show a step, <span class="kbd">H</span> peek \u00b7 Chain: <span class="kbd">space</span> next step</p></div>';
  }

  /* ---------- Settings ---------- */
  Z.pages.settings = function (app) {
    var st = Z.S.settings;
    app.innerHTML = '<div class="hero"><h1>Settings</h1></div><div class="grid g2"><div class="card"><h2>Who\u2019s here</h2><label class="f" for="sK">Student\u2019s name</label><input type="text" id="sK" value="' + esc(st.kid) + '"><label class="f" for="sT">Teacher (what he calls you)</label><input type="text" id="sT" value="' + esc(st.teacher) + '"><label class="f" for="sA">Age</label><input type="text" id="sA" value="' + esc(st.age) + '" inputmode="numeric"><p class="muted" style="margin-top:8px">' + e('Names are used in the scripts. Other families can type their own.') + '</p></div>' +
      '<div class="card"><h2>Voice and screens</h2><div class="checks"><label><input type="checkbox" id="sV"' + (st.voice ? ' checked' : '') + '> <span>' + e('Let the app read chains out loud') + (Z.canSpeak() ? '' : ' (this browser can\u2019t speak)') + '</span></label></div><label class="f" for="sP">Pause between chain steps: <b id="sPv">' + st.pace + 's</b></label><input type="range" id="sP" min="2" max="9" value="' + st.pace + '" style="width:100%"><div class="row" style="margin-top:12px"><button class="btn small" id="sTest">Test the voice</button><button class="btn small gold" id="s2">Open second screen</button></div><p class="muted" style="margin-top:8px">' + e('Second screen: opens a window that shows only what he should see. Drag it to the TV or second monitor and make it full screen. It follows your lesson as long as both are in this same browser.') + '</p></div></div>' +
      '<div class="card"><h2>Backup</h2><div class="row"><button class="btn" id="exp">Export backup</button><label class="btn">Import backup<input type="file" id="imp" accept="application/json" hidden></label><button class="btn bad" id="rst">Reset everything</button></div><p class="muted" style="margin-top:8px">' + (Z.storageOK() ? 'Saving works in this browser.' : 'This browser is blocking storage, so progress is temporary. Use Export.') + '</p></div>' +
      '<div class="card"><h2>About</h2><p>' + e('Daily Three Teach Mode, Winter Term 2027. Every math answer in the app and the Spellbook was computed twice by two independent methods. Every chess lesson position was checked with a move generator. Nothing leaves this browser: no accounts, no tracking.') + '</p></div>';
    function bind(id, k, num) { var el = Z.$('#' + id, app); el.addEventListener('input', function () { st[k] = num ? (+el.value || st[k]) : el.value; Z.save(); }); }
    bind('sK', 'kid'); bind('sT', 'teacher'); bind('sA', 'age', true);
    Z.$('#sV', app).addEventListener('change', function (ev) { st.voice = ev.target.checked; Z.save(); });
    var p = Z.$('#sP', app); p.addEventListener('input', function () { st.pace = +p.value; Z.$('#sPv', app).textContent = p.value + 's'; Z.save(); });
    Z.$('#sTest', app).addEventListener('click', function () { if (!Z.canSpeak()) { Z.toast('This browser can\u2019t speak'); return; } var was = st.voice; st.voice = true; Z.speak('Start with 12. Double it. Plus 6.'); st.voice = was; });
    Z.$('#s2', app).addEventListener('click', Z.openSecondScreen);
    wireBackup(app);
    Z.kid('<div class="k-lab">Daily Three</div><div class="k-mid">Ready when you are.</div>');
  };

  /* ---------- boot ---------- */
  function boot() {
    Z.$('#kidBtn').addEventListener('click', Z.kidToggle);
    Z.$('#kidExit').addEventListener('click', Z.kidClose);
    window.addEventListener('hashchange', Z.route);
    Z.route();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
