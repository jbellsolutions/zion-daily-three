/* Chess block: Monday mini-lesson, recall, puzzles, the game (think out loud), talk + journal, best game, placement. */
(function () {
  'use strict';
  var esc = Z.esc, e = Z.e;
  function wk(w) { return ZyChess.weeks[w]; }
  function stmText(fen) { return (fen.split(' ')[1] || 'w') === 'b' ? 'Black to move' : 'White to move'; }
  function flipOf(fen) { return (fen.split(' ')[1] || 'w') === 'b'; }
  function kidBoard(fen, label, sub) { return '<div class="k-lab">' + e(label || stmText(fen)) + '</div>' + Z.board(fen, flipOf(fen)) + (sub ? '<div class="k-sm">' + e(sub) + '</div>' : ''); }
  function ladder() { return Z.S.chess.ladder || 0; }

  /* ---------- mini-lesson ---------- */
  function lesson(stage, P, opts) {
    var G = wk(P.w), L = G.lesson, shown = 0, pl = Z.pieceList(L.fen);
    function draw() {
      var qa = L.qa.map(function (x, k) { return '<div class="qa"><b>' + (k + 1) + '. ' + e(x[0]) + '</b>' + (k < shown ? '<div class="a">' + e(x[1]) + '</div>' : '') + '</div>'; }).join('');
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">' + e((opts && opts.title) || 'Mini-lesson: ' + L.title) + '</h2><span class="pill chess">5 min</span></div>' + Z.hood(G.dadKnow, 'What\u2019s going on (for you)') +
        '<div class="grid g2" style="margin-top:12px"><div class="boardwrap">' + Z.board(L.fen, flipOf(L.fen)) + '<div class="tomove">' + stmText(L.fen) + (L.moves ? ' \u00b7 after ' + esc(L.moves) : '') + '</div><a class="btn small" target="_blank" rel="noopener" href="' + Z.lichessAnalysis(L.fen) + '">Open on Lichess</a></div>' +
        '<div>' + Z.say(L.say, 'Say this') + qa + '<div class="row"><button class="btn primary" id="qNext">' + (shown < L.qa.length ? 'Show answer ' + (shown + 1) : 'Start over') + '</button></div>' +
        (shown >= L.qa.length ? '<div class="kidsays"><b class="lbl">The answer: ' + esc(L.answer) + '</b><p>' + e(L.why) + '</p></div>' : '') + '</div></div>' +
        Z.det('Set it up on your real board', '<p><b>White:</b> ' + esc(pl.w) + '</p><p><b>Black:</b> ' + esc(pl.b) + '</p><p class="muted">' + esc(stmText(L.fen)) + '. Ask each question, wait for his answer, then reveal yours.</p>');
      Z.$('#qNext', stage).addEventListener('click', function () { shown = shown >= L.qa.length ? 0 : shown + 1; draw(); });
      Z.keyHandler = function (ev) { if (ev.key === ' ' || ev.key === 's') { Z.$('#qNext', stage).click(); return true; } return false; };
      var q = L.qa[Math.min(shown, L.qa.length - 1)];
      Z.kid(kidBoard(L.fen, stmText(L.fen), shown === 0 ? L.say[0] : shown < L.qa.length ? q[0] : 'Answer: ' + L.answer));
    }
    draw();
  }
  function recall(stage, P) {
    var G = wk(P.w), L = G.lesson, open = false;
    function draw() {
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Remember Monday?</h2><span class="pill chess">1 min</span></div>' + Z.say(['Remember this one from Monday? ' + stmText(L.fen) + '. What\u2019s the move, and why?'], 'Say this') +
        '<div class="boardwrap">' + Z.board(L.fen, flipOf(L.fen)) + '</div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn primary" id="rShow">' + (open ? 'Hide answer' : 'Show answer') + '</button></div>' +
        (open ? '<div class="kidsays"><b class="lbl">' + esc(L.answer) + '</b><p>' + e(L.why) + '</p></div>' : '') +
        Z.hood('Pulling an idea back out of memory a day later is what makes it stick (it\u2019s called retrieval practice). If he has to think, that\u2019s good.', 'Why do this');
      Z.$('#rShow', stage).addEventListener('click', function () { open = !open; draw(); });
      Z.kid(kidBoard(L.fen, stmText(L.fen), open ? 'Answer: ' + L.answer : 'Find the best move.'));
    }
    draw();
  }

  /* ---------- puzzles ---------- */
  function puzzles(stage, P, opts) {
    var G = wk(P.w), st = (Z.S.chess.puzzles[P.dk] = Z.S.chess.puzzles[P.dk] || { solved: 0, tried: 0 }), target = (opts && opts.target) || 3;
    function draw() {
      var links = G.puzzles.map(function (p) { return '<a class="btn" target="_blank" rel="noopener" href="' + Z.lichessTheme(p[0]) + '">' + esc(p[1]) + ' puzzles \u2197</a>'; }).join('');
      var extra = G.extra ? '<p class="muted">' + e(G.extra[0]) + ' <a target="_blank" rel="noopener" href="' + ZyChess.links[G.extra[1]] + '">Open it \u2197</a></p>' : '';
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Puzzles: ' + e(G.theme) + '</h2><span class="pill chess">5 min</span></div>' +
        Z.say([target + ' puzzles on this week\u2019s idea. Before you move, say what you see: checks, captures, threats.'], 'Say this') +
        '<div class="row" style="margin:10px 0">' + links + '<a class="btn ghost" target="_blank" rel="noopener" href="' + ZyChess.links.chesskid + '">ChessKid lessons \u2197</a></div>' + extra +
        '<div class="card flat"><div class="row spread"><b>Tally</b><span class="pill">' + st.solved + ' solved of ' + st.tried + ' tried</span></div><div class="row" style="margin-top:8px"><button class="btn good" data-p="s">\u2713 Solved</button><button class="btn bad" data-p="m">\u2717 Missed</button><button class="btn small ghost" data-p="u">Undo</button></div></div>' +
        Z.hood('Lichess puzzles are free and need no account. Signed out, use the difficulty menu on the puzzle page and pick an easier level if they\u2019re too hard. He moves the pieces himself; you ask "Why that move?" before he plays it.', 'Tips') +
        Z.det('2-minute visualization drill (any time)', '<p>' + e(G.drill) + '</p>');
      Z.$$('[data-p]', stage).forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.p; if (k === 's') { st.solved++; st.tried++; } else if (k === 'm') st.tried++; else { if (st.tried > 0) st.tried--; if (st.solved > st.tried) st.solved = st.tried; } Z.save(); draw(); }); });
      Z.kid('<div class="k-lab">Puzzle time</div><div class="k-mid">' + e(G.theme) + '</div><div class="k-big">' + st.solved + ' / ' + target + '</div><div class="k-sm">Checks, captures, threats.</div>');
    }
    draw();
  }

  /* ---------- the game ---------- */
  function game(stage, P, focus) {
    var G = wk(P.w), lv = ladder();
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">The game</h2><span class="pill chess">15 min</span></div>' +
      '<div class="grid g2"><div>' + '<div class="card flat"><b>Today\u2019s focus</b><p style="margin:6px 0 0">' + e(focus) + '</p></div>' +
      '<div class="card flat"><div class="row spread"><b>Handicap</b><span class="pill gold">' + e(ZyChess.ladder[lv]) + '</span></div><p class="muted" style="margin:6px 0 0">' + e('Keep it close to 50/50. If he loses 3 in a row, you play without a piece (knight, then bishop, rook, queen). If he wins 3 in a row, take one back. The journal does this for you.') + '</p></div>' +
      '<div id="gTimer" class="card flat"></div></div><div>' +
      '<div class="kidsays"><b class="lbl">' + e('Zion says these before every move (at least the first 10 moves)') + '</b><ol>' + ZyChess.think.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ol></div>' +
      Z.say(G.thinkLines, 'Your think-aloud lines this week (say them on your moves)') + '</div></div>' +
      Z.det('Watch for', G.watch.map(function (x) { return '<p><b>' + e(x[0]) + '.</b> ' + e(x[1]) + '</p>'; }).join(''), true) +
      Z.hood('Over a real board if you can. No clock, or a loose 15 minutes each. The strategy talk happens while you play: when you say your own reasons out loud, he learns how a player thinks, not just what to play.', 'How to run it');
    Z.timerWidget(Z.$('#gTimer', stage), { mins: 15, label: '15-minute game timer' });
    Z.kid('<div class="k-lab">Before every move</div><ol class="k-list">' + ZyChess.think.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ol>');
  }

  /* ---------- talk + journal ---------- */
  function updateLadder() {
    var C = Z.S.chess, since = C.ladderAt || 0, recent = C.games.slice(since).map(function (g) { return g.result; });
    var last3 = recent.slice(-3), msg = '';
    if (last3.length === 3 && last3.every(function (r) { return r === 'L'; }) && C.ladder < 4) { C.ladder++; C.ladderAt = C.games.length; msg = 'Three losses in a row. Next game: ' + Z.nm(ZyChess.ladder[C.ladder]) + '.'; }
    else if (last3.length === 3 && last3.every(function (r) { return r === 'W'; }) && C.ladder > 0) { C.ladder--; C.ladderAt = C.games.length; msg = 'Three wins in a row: take a piece back. Next game: ' + Z.nm(ZyChess.ladder[C.ladder]) + '.'; }
    Z.save(); return msg;
  }
  Z.chessUpdateLadder = updateLadder;
  function talk(stage, P) {
    var C = Z.S.chess, mine = C.games.filter(function (g) { return g.key === P.dk; }), draft = { result: '', color: '', turning: '', best: '', different: '' };
    function draw(msg) {
      mine = C.games.filter(function (g) { return g.key === P.dk; });
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Strategy talk + journal</h2><span class="pill chess">5 to 10 min</span></div>' +
        Z.say(ZyChess.after, 'Ask these 3 questions, then the replay') +
        (msg ? '<div class="kidsays"><b class="lbl">Handicap ladder</b><p>' + e(msg) + '</p></div>' : '') +
        (mine.length ? '<div class="card flat"><b>Saved today</b>' + mine.map(function (g) { return '<p style="margin:6px 0">' + resultText(g) + (g.turning ? ' \u00b7 Turning point: ' + esc(g.turning) : '') + ' <button class="btn small ghost" data-del="' + g.id + '">Delete</button></p>'; }).join('') + '</div>' : '') +
        '<div class="card flat"><b>Journal this game</b> <small class="muted">(same as the chess journal printable)</small>' +
        '<label class="f">Result</label><div class="row" id="jRes">' + [['W', Z.kidName() + ' won'], ['L', Z.teacher() + ' won'], ['D', 'Draw']].map(function (r) { return '<button class="btn small' + (draft.result === r[0] ? ' primary' : '') + '" data-r="' + r[0] + '">' + esc(r[1]) + '</button>'; }).join('') + '</div>' +
        '<label class="f">' + esc(Z.kidName()) + ' played</label><div class="row" id="jCol">' + ['White', 'Black'].map(function (c) { return '<button class="btn small' + (draft.color === c ? ' primary' : '') + '" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
        '<label class="f" for="jT">Where did the game turn?</label><input type="text" id="jT" value="' + esc(draft.turning) + '" placeholder="Move 14, I left my bishop hanging">' +
        '<label class="f" for="jB">Best move, and why</label><input type="text" id="jB" value="' + esc(draft.best) + '" placeholder="Nc7+ fork, it hit the king and rook">' +
        '<label class="f" for="jD">One thing to do differently</label><input type="text" id="jD" value="' + esc(draft.different) + '" placeholder="Blunder check before every move">' +
        '<div class="row" style="margin-top:12px"><button class="btn primary" id="jSave">Save this game</button><span class="muted">Handicap this game: ' + e(ZyChess.ladder[ladder()]) + '</span></div></div>';
      Z.$$('[data-r]', stage).forEach(function (b) { b.addEventListener('click', function () { keep(); draft.result = b.dataset.r; draw(); }); });
      Z.$$('[data-c]', stage).forEach(function (b) { b.addEventListener('click', function () { keep(); draft.color = b.dataset.c; draw(); }); });
      Z.$$('[data-del]', stage).forEach(function (b) { b.addEventListener('click', function () { C.games = C.games.filter(function (g) { return g.id !== b.dataset.del; }); if (C.ladderAt > C.games.length) C.ladderAt = C.games.length; Z.save(); draw(); }); });
      Z.$('#jSave', stage).addEventListener('click', function () { keep(); if (!draft.result) { Z.toast('Pick the result first'); return; } C.games.push({ id: Z.uid(), key: P.dk, w: P.w, d: P.d, at: Date.now(), result: draft.result, color: draft.color, handicap: ladder(), turning: draft.turning, best: draft.best, different: draft.different }); var m = updateLadder(); draft = { result: '', color: '', turning: '', best: '', different: '' }; Z.toast('Game saved'); draw(m); });
      Z.kid('<div class="k-lab">After the game</div><ol class="k-list" style="font-size:clamp(20px,3vw,38px)">' + ZyChess.after.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ol>');
    }
    function keep() { var t = Z.$('#jT', stage), b = Z.$('#jB', stage), d = Z.$('#jD', stage); if (t) draft.turning = t.value; if (b) draft.best = b.value; if (d) draft.different = d.value; }
    draw();
  }
  function resultText(g) { return '<b>' + (g.result === 'W' ? esc(Z.kidName()) + ' won' : g.result === 'L' ? esc(Z.teacher()) + ' won' : 'Draw') + '</b>' + (g.color ? ' (' + esc(Z.kidName()) + ' ' + esc(g.color) + ')' : '') + (g.handicap ? ' \u00b7 ' + e(ZyChess.ladder[g.handicap]) : ''); }
  Z.chessResultText = resultText;

  /* ---------- best game of the week ---------- */
  function bestGame(stage, P) {
    var C = Z.S.chess, games = C.games.filter(function (g) { return g.w === P.w; }), bk = 'w' + P.w;
    function draw() {
      var best = C.best[bk], g = games.find(function (x) { return x.id === best; });
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Best game of the week</h2><span class="pill chess">5 min</span></div>' +
        Z.say(['Which game this week was your best? Let\u2019s replay the key moment.'], 'Say this') +
        (games.length ? '<div class="checks">' + games.map(function (x) { return '<label><input type="radio" name="bg" value="' + x.id + '"' + (x.id === best ? ' checked' : '') + '> <span>' + esc(Z.dayInfo(x.w, x.d).short) + ': ' + resultText(x) + (x.turning ? ' \u00b7 ' + esc(x.turning) : '') + '</span></label>'; }).join('') + '</div>' : '<p class="muted">No games saved this week yet. Save games in the journal step and they show up here.</p>') +
        (g ? '<div class="card flat"><label class="f" for="bgEx">One great move (!) and why</label><input type="text" id="bgEx" value="' + esc(g.excl || '') + '"><label class="f" for="bgQ">One mistake (?) and the better move</label><input type="text" id="bgQ" value="' + esc(g.ques || '') + '"><div class="row" style="margin-top:10px"><button class="btn primary" id="bgSave">Save notes</button></div></div>' : '') +
        Z.hood('Annotating (! for great, ? for a mistake, one sentence of why) is how players learn from their own games. Set the turning point up on the board and let him show you, not tell you.', 'Why do this');
      Z.$$('input[name=bg]', stage).forEach(function (r) { r.addEventListener('change', function () { C.best[bk] = r.value; Z.save(); draw(); }); });
      var sv = Z.$('#bgSave', stage); if (sv) sv.addEventListener('click', function () { g.excl = Z.$('#bgEx', stage).value; g.ques = Z.$('#bgQ', stage).value; Z.save(); Z.toast('Saved'); });
      Z.kid('<div class="k-lab">Best game of the week</div><div class="k-mid">Show me the key moment.</div><div class="k-sm">! = great move \u00b7 ? = mistake</div>');
    }
    draw();
  }

  /* ---------- placement (Week 0) ---------- */
  function placementWatch(stage, P, n) {
    var G = wk(0), st = (Z.S.chess.placement = Z.S.chess.placement || {}), checks = (st.checks = st.checks || []);
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Placement game ' + n + '</h2><span class="pill chess">20 min</span></div>' + Z.hood(G.dadKnow, 'What\u2019s going on (for you)') +
      Z.say(['Let\u2019s play a game. Play your best, take your time.'], 'Say this') +
      '<div class="card flat"><b>Tick what you see (it carries over between days)</b><div class="checks">' + G.checklist.map(function (c, k) { return '<label><input type="checkbox" data-k="' + k + '"' + (checks[k] ? ' checked' : '') + '> <span>' + e(c) + '</span></label>'; }).join('') + '</div></div>' +
      '<div id="gTimer" class="card flat"></div>';
    Z.$$('input[data-k]', stage).forEach(function (cb) { cb.addEventListener('change', function () { checks[+cb.dataset.k] = cb.checked; Z.save(); }); });
    Z.timerWidget(Z.$('#gTimer', stage), { mins: 20, label: 'game timer' });
    Z.kid('<div class="k-lab">Chess</div><div class="k-mid">Game ' + n + '</div><div class="k-sm">Play your best. Take your time.</div>');
  }
  function placementResults(stage) {
    var G = wk(0), checks = ((Z.S.chess.placement || {}).checks) || [], games = Z.S.chess.games.filter(function (g) { return g.w === 0; }), pz = 0;
    Object.keys(Z.S.chess.puzzles).forEach(function (k) { if (k.indexOf('w0') === 0) pz += Z.S.chess.puzzles[k].solved || 0; });
    var free = !checks[2], forks = !!checks[4], plan = free ? 'He still gives pieces away: spend 2 weeks on Weeks 1 and 2.' : forks ? 'Solid and he spots forks: squeeze Weeks 1 to 3 into one week.' : 'Run Weeks 1 to 3 as written.';
    stage.innerHTML = '<h2>Chess placement results</h2><table class="t"><tbody>' + G.checklist.map(function (c, k) { return '<tr><td>' + (checks[k] ? '<span class="pill ok">yes</span>' : '<span class="pill">not yet</span>') + '</td><td>' + e(c) + '</td></tr>'; }).join('') + '<tr><td><b>' + pz + '</b></td><td>mate-in-1 puzzles solved</td></tr><tr><td><b>' + games.length + '</b></td><td>games in the journal</td></tr></tbody></table>' +
      '<div class="kidsays"><b class="lbl">Suggested plan</b><p>' + e(plan) + '</p></div>' + Z.hood(G.rule, 'The rule');
    Z.kid('<div class="k-lab">Chess placement</div><div class="k-big k-ok">Done!</div><div class="k-sm">Week 1: piece values and hanging pieces.</div>');
  }

  /* ---------- the block ---------- */
  Z.blocks.chess = function (w, d) {
    var G = wk(w), steps = [];
    if (w === 0) {
      if (d <= 1) steps = [{ id: 'watch', title: 'Placement game ' + (d + 1), mins: '20 min', render: function (s, P) { placementWatch(s, P, d + 1); } }, { id: 'talk', title: 'Journal', mins: '5 min', render: talk }];
      else if (d === 2) steps = [{ id: 'lesson', title: 'Back-rank puzzle', mins: '3 min', render: function (s, P) { lesson(s, P, { title: 'Warm-up: ' + G.lesson.title }); } }, { id: 'puzzles', title: '5 mate-in-1 puzzles', mins: '10 min', render: function (s, P) { puzzles(s, P, { target: 5 }); } }, { id: 'game', title: 'Casual game', mins: '15 min', render: function (s, P) { game(s, P, 'Casual game. Keep noticing what he sees on his own, and fill in the checklist.'); } }, { id: 'talk', title: 'Journal', mins: '5 min', render: talk }];
      else steps = [{ id: 'results', title: 'Placement results', mins: '5 min', render: placementResults }, { id: 'game', title: 'Casual game', mins: '15 min', render: function (s, P) { game(s, P, G.days[3]); } }, { id: 'talk', title: 'Journal', mins: '5 min', render: talk }];
      return { blockName: 'Chess', mins: '25 to 30 min', title: 'Placement', steps: steps };
    }
    var focus = d === 0 ? 'Use Monday\u2019s idea in the game: ' + G.lesson.title + '. ' + G.goal : G.days[d - 1];
    if (d === 0) steps.push({ id: 'lesson', title: 'Mini-lesson', mins: '5 min', render: function (s, P) { lesson(s, P); } });
    else if (d < 4) steps.push({ id: 'recall', title: 'Remember Monday?', mins: '1 min', render: recall });
    steps.push({ id: 'puzzles', title: 'Puzzles', mins: '5 min', render: function (s, P) { puzzles(s, P); } });
    steps.push({ id: 'game', title: 'The game', mins: '15 min', render: function (s, P) { game(s, P, focus); } });
    steps.push({ id: 'talk', title: 'Talk + journal', mins: '5 to 10 min', render: talk });
    if (d === 4) steps.push({ id: 'best', title: 'Best game of the week', mins: '5 min', render: bestGame });
    return { blockName: 'Chess', mins: '25 to 30 min', title: G.title, steps: steps };
  };
})();
