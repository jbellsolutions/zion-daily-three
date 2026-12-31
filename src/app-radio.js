/* Radio Lab: a 2-week Build project with the mesh radio. Pages #/radio and #/radio/N, player #/play/radio/N/D. */
(function () {
  'use strict';
  var esc = Z.esc, e = Z.e, R = ZyRadio;
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  function wk(r) { return R.weeks[Math.max(1, Math.min(R.weeks.length, r)) - 1]; }
  function st() { return (Z.S.radio = Z.S.radio || { spec: {}, log: {}, badge: {} }); }
  function specRec(r) { var S = st(); S.spec = S.spec || {}; return (S.spec['r' + r] = S.spec['r' + r] || { what: '', who: '', done: '' }); }
  function rec(P) { var S = st(); S.log = S.log || {}; return (S.log[P.dk] = S.log[P.dk] || {}); }
  function label(r, d) { return 'Radio Lab ' + r + ' \u00b7 ' + DAYS[d]; }
  function copyBox(text, id) { return '<div class="copybox"><button class="btn small gold" data-copy="' + id + '">Copy</button><span id="' + id + '">' + e(text) + '</span></div>'; }
  function wireCopy(stage) { Z.$$('[data-copy]', stage).forEach(function (b) { b.addEventListener('click', function () { Z.copy(Z.$('#' + b.dataset.copy, stage).textContent); }); }); }
  function words(W) { return '<table class="t"><tbody>' + (W.words || []).map(function (x) { return '<tr><th style="text-transform:none;font-size:1rem;color:var(--ink)">' + esc(x[0]) + '</th><td>' + e(x[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function cmds(list) { if (!list || !list.length) return ''; return '<table class="t"><tbody>' + list.map(function (c) { return '<tr><td><span class="cmd">' + esc(c[0]) + '</span></td><td>' + e(c[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function head(title, mins) { return '<div class="row spread"><h2 style="margin:0">' + e(title) + '</h2><span class="pill build">' + esc(mins) + '</span></div>'; }
  function kidBig(lab, mid, sm) { Z.kid('<div class="k-lab">' + e(lab) + '</div><div class="k-mid">' + e(mid) + '</div>' + (sm ? '<div class="k-sm">' + e(sm) + '</div>' : '')); }

  /* ---------- steps ---------- */
  function setup(stage, P) {
    var D = wk(P.w).days[P.d];
    stage.innerHTML = head('Before you start (you only)', '5 to 15 min') + Z.list(D.radio.dad, true) +
      '<div class="card flat"><b>Safety, every session</b>' + Z.list(R.safety.slice(0, 2)) + '</div>' + Z.hood('You own every account, key and install. The radio jobs that can go wrong (flashing, the battery, the family key) are yours; Zion watches, presses the buttons you hand him, and reads every approval.', 'Why');
    kidBig('Radio time soon', Z.teacher() + ' is setting up.');
  }
  function radioTime(stage, P) {
    var D = wk(P.w).days[P.d], X = D.radio;
    stage.innerHTML = head('Radio time: ' + D.title, X.mins) +
      '<div class="card flat"><b>Today</b><p style="margin:6px 0 0">' + e(D.focus) + '</p></div>' +
      Z.say(X.say) + Z.kidsays(X.zion) +
      (X.activity ? '<div class="say"><b class="lbl">Hands-on</b><p>' + e(X.activity) + '</p></div>' : '') +
      Z.hood(X.hood) + Z.det('Watch for', Z.list(X.watch)) + Z.det('Radio safety rules', Z.list(R.safety, true));
    kidBig('Radio time', X.kid || D.title, P.w === 1 && P.d === 0 ? 'Antenna first. Always.' : '');
  }
  function sayPlan(stage, P) {
    var W = wk(P.w), D = W.days[P.d], sp = specRec(P.w);
    function kidView() { var lines = [['What are we making?', sp.what], ['Who is it for?', sp.who], ['How will we know it works?', sp.done]]; Z.kid('<div class="k-lab">Say it: ' + e(W.title) + '</div><ol class="k-list" style="font-size:clamp(20px,3vw,40px)">' + lines.map(function (l) { return '<li>' + e(l[0]) + (l[1] ? '<div class="k-sm" style="color:#f3c552">' + esc(l[1]) + '</div>' : '') + '</li>'; }).join('') + '</ol>'); }
    stage.innerHTML = head('Say it + Plan it', '5 to 10 min') +
      (P.d === 0 ? '<div class="card flat"><b>' + e(W.part + ': ' + W.title) + '</b><p style="margin:6px 0 0"><b>Build:</b> ' + e(W.project) + '<br><b>Learn:</b> ' + e(W.learn) + '</p></div>' +
        '<div class="card flat"><b>' + e('Zion\u2019s spec for the week, in his words') + '</b> <small class="muted">(type while he talks)</small>' +
        '<label class="f" for="rW">What are we making?</label><input type="text" id="rW" value="' + esc(sp.what) + '" placeholder="' + esc(W.spec[0]) + '">' +
        '<label class="f" for="rO">Who is it for?</label><input type="text" id="rO" value="' + esc(sp.who) + '" placeholder="' + esc(W.spec[1]) + '">' +
        '<label class="f" for="rD">How will we know it works? (done when)</label><input type="text" id="rD" value="' + esc(sp.done) + '" placeholder="' + esc(W.spec[2]) + '"></div>' : '') +
      Z.kidsays('He starts the agent in ~/zion-builds (cd ~/zion-builds, then claude or codex) and says this in his own words:', 'Zion says') + copyBox(D.build.say, 'rSay') +
      Z.say(['What is step 1 going to do?', 'What would you change?', 'How will we know it worked?'], 'Read the plan together') +
      Z.hood(W.hood, 'What\u2019s going on (for you)') + (D.commands ? Z.det('Commands today', cmds(D.commands), true) : '');
    if (P.d === 0) ['rW', 'rO', 'rD'].forEach(function (id, k) { var el = Z.$('#' + id, stage); el.addEventListener('input', function () { sp[['what', 'who', 'done'][k]] = el.value; Z.save(); kidView(); }); });
    wireCopy(stage);
    if (P.d === 0) kidView(); else kidBig('Plan it', 'Read the plan.', 'What would you change? How will we know it works?');
  }
  function buildProve(stage, P) {
    var W = wk(P.w), D = W.days[P.d];
    stage.innerHTML = head('Build it + Prove it', '15 to 25 min') +
      '<div class="grid g2"><div><div class="card flat"><b>Proof today</b><p style="margin:6px 0 0">' + e(D.build.proof) + '</p>' + (D.build.stretch ? '<p class="muted" style="margin:6px 0 0"><b>Stretch:</b> ' + e(D.build.stretch) + '</p>' : '') + '</div><div id="rTimer" class="card flat"></div></div>' +
      '<div><div class="say"><b class="lbl">When the agent asks permission</b>' + ZyBuild.approvals.map(function (a) { return '<p>' + e(a) + '</p>'; }).join('') + '</div><div class="card flat"><b>Your 4 questions</b>' + Z.list(ZyBuild.questions, true) + '</div></div></div>' +
      Z.det('Words for this week', words(W), true) + Z.det('If you get stuck', Z.list(ZyBuild.stuck)) + Z.det('Watch for', Z.list(W.watch)) + Z.det('When to step in', Z.list(ZyBuild.stepIn));
    Z.timerWidget(Z.$('#rTimer', stage), { mins: 20, label: '20-minute build timer' });
    kidBig('Build it + Prove it', 'Done means something you can see.');
  }
  function logForm(P, L, ph) {
    return '<label class="f" for="lB">What we built</label><input type="text" id="lB" value="' + esc(L.built || '') + '">' +
      '<label class="f" for="lP">Proof it works</label><input type="text" id="lP" value="' + esc(L.proof || '') + '" placeholder="' + esc(ph || '') + '">' +
      '<label class="f" for="lR">What the radio showed us (a real reading)</label><input type="text" id="lR" value="' + esc(L.reading || '') + '" placeholder="3 nodes, best SNR \u22126 at the window">' +
      '<label class="f" for="lW">New word I learned</label><input type="text" id="lW" value="' + esc(L.word || '') + '">' +
      '<div class="row" style="margin-top:12px"><button class="btn primary" id="lCopy">Copy for LOGBOOK.md</button></div>';
  }
  function logMd(P, L) { var W = wk(P.w), D = W.days[P.d]; return '## ' + label(P.w, P.d) + ': ' + Z.nm(D.title) + '\n- **Mission:** Radio Lab, ' + Z.nm(W.title) + '\n- **What we built:** ' + (L.built || '') + '\n- **Proof it works:** ' + (L.proof || '') + '\n- **What the radio showed us:** ' + (L.reading || '') + '\n- **New word I learned:** ' + (L.word || '') + (L.commit ? '\n- **Save message:** ' + L.commit : '') + '\n'; }
  function wireLog(stage, P, L) {
    [['lB', 'built'], ['lP', 'proof'], ['lR', 'reading'], ['lW', 'word']].forEach(function (x) { var el = Z.$('#' + x[0], stage); if (el) el.addEventListener('input', function () { L[x[1]] = el.value; Z.save(); }); });
    var c = Z.$('#lCopy', stage); if (c) c.addEventListener('click', function () { Z.copy(logMd(P, L)); });
  }
  function saveLog(stage, P) {
    var D = wk(P.w).days[P.d], L = rec(P);
    stage.innerHTML = head('Save it + Logbook', '5 min') +
      Z.say(['It works. What should the save message say, so future you knows what changed?'], 'Ask him') +
      '<label class="f" for="cM">Save message (his words)</label><input type="text" id="cM" value="' + esc(L.commit || '') + '" placeholder="Radio Station remembers the radios I hear">' +
      Z.kidsays('He tells the agent: "Save it with the message: ..." and reads the approval out loud first.', 'Zion says') +
      '<div class="hr"></div><h3>Logbook</h3>' + logForm(P, L, D.build && D.build.proof);
    Z.$('#cM', stage).addEventListener('input', function (ev) { L.commit = ev.target.value; Z.save(); });
    wireLog(stage, P, L);
    kidBig('Save it', 'What should the save message say?');
  }
  function drill(stage, P) {
    var D = wk(P.w).days[P.d];
    stage.innerHTML = head('Radio Check (he runs it)', '10 min') + Z.say(['You\u2019re the radio operator today. Run the Radio Check. I only help if you ask.'], 'Say this') +
      '<div class="checks">' + D.drill.map(function (t) { return '<label><input type="checkbox"> <span>' + e(t) + '</span></label>'; }).join('') + '</div>' +
      Z.hood('A traceroute goes out to another radio and comes back, listing every radio that passed it along, so it proves two-way contact without chatting to strangers. If no node answers, that\u2019s a real result: note it, and try again with the radio higher.', 'What\u2019s going on (for you)');
    Z.kid('<div class="k-lab">Radio Check</div><ol class="k-list" style="font-size:clamp(18px,2.6vw,34px)">' + D.drill.map(function (t) { return '<li>' + e(t.split('?')[0].split('.')[0]) + '</li>'; }).join('') + '</ol>');
  }
  function showTell(stage, P) {
    var W = wk(P.w), D = W.days[P.d], sp = specRec(P.w);
    stage.innerHTML = head('Show and Tell', '15 min') + '<div class="card flat"><b>' + e(W.project) + '</b><p style="margin:6px 0 0"><b>Done when:</b> ' + e(sp.done || W.spec[2]) + '</p></div>' +
      Z.say(['Show us what you built for our radio this week. Start with your spec, then prove it works.'], 'Say this') +
      '<ol>' + D.demo.map(function (x) { return '<li style="font-size:1.1rem">' + e(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="card flat"><b>Mom asks 3</b>' + Z.list(['How do you know it works?', 'What would you do if the radio stopped working?', 'What would you add next?']) + '</div>';
    kidBig('Show and Tell', W.title, 'Spec. Proof. One new word.');
  }
  function logOnly(stage, P) { var L = rec(P); stage.innerHTML = head('Logbook', '5 min') + Z.say(['What did we build for the radio this week, and how do we know it works?'], 'Ask him') + logForm(P, L, wk(P.w).spec[2]); wireLog(stage, P, L); kidBig('Logbook', 'What did we build?'); }
  function badge(stage, P) {
    var S = st(); S.badge = S.badge || {};
    stage.innerHTML = head(P.w === 2 ? 'Radio Scout badge' : 'Badge check', '5 min') + '<p>' + e(P.w === 2 ? 'Tick what he can show you today. All 10 = Radio Scout. Print the badge page from the Radio Lab printables.' : 'Halfway check. Tick what he can already show you; the rest come next week.') + '</p>' +
      '<div class="checks">' + R.badge.map(function (t, k) { return '<label><input type="checkbox" data-b="' + k + '"' + (S.badge[k] ? ' checked' : '') + '> <span>' + e(t) + '</span></label>'; }).join('') + '</div><p class="muted" id="bCount"></p>';
    function count() { var n = R.badge.filter(function (_, k) { return S.badge[k]; }).length; Z.$('#bCount', stage).textContent = n + ' of ' + R.badge.length + (n === R.badge.length ? ': Radio Scout!' : ''); return n; }
    Z.$$('input[data-b]', stage).forEach(function (cb) { cb.addEventListener('change', function () { S.badge[+cb.dataset.b] = cb.checked; Z.save(); count(); }); });
    var n = count();
    kidBig('Radio Scout', n + ' of ' + R.badge.length, n === R.badge.length ? 'You earned it!' : 'Keep going!');
  }

  Z.blocks.radio = function (r, d) {
    var W = wk(r), D = W.days[Math.max(0, Math.min(4, d))], steps = [];
    if (D.friday) { if (D.drill) steps.push({ id: 'drill', title: 'Radio Check', mins: '10 min', render: drill }); steps.push({ id: 'show', title: 'Show and Tell', mins: '15 min', render: showTell }, { id: 'log', title: 'Logbook', mins: '5 min', render: logOnly }, { id: 'badge', title: r === 2 ? 'Radio Scout badge' : 'Badge check', mins: '5 min', render: badge }); }
    else {
      if (D.radio.dad) steps.push({ id: 'setup', title: 'Before you start', mins: 'you only', render: setup });
      steps.push({ id: 'radio', title: 'Radio time', mins: D.radio.mins, render: radioTime }, { id: 'plan', title: 'Say it + Plan it', mins: '5 to 10', render: sayPlan }, { id: 'build', title: 'Build it + Prove it', mins: '15 to 25', render: buildProve }, { id: 'save', title: 'Save it + Logbook', mins: '5 min', render: saveLog });
    }
    return { blockName: 'Radio Lab', mins: '45 to 50 min', title: D.title, steps: steps, label: label(r, d), back: '#/radio/' + r, backText: 'Back to Radio Lab' };
  };

  /* ---------- pages ---------- */
  function status(r, d) { if (Z.isDone('radio', r, d)) return '<span class="pill ok">\u2713 Done</span>'; if (Z.started('radio', r, d)) return '<span class="pill gold">In progress</span>'; return '<span class="pill">Not started</span>'; }
  function btn(r, d) { var done = Z.isDone('radio', r, d); return '<a class="btn small ' + (done ? '' : 'primary') + '" href="#/play/radio/' + r + '/' + d + '">' + (done ? 'Do it again' : Z.started('radio', r, d) ? 'Resume' : 'Start') + '</a>'; }
  Z.pages.radio = function (app, args) {
    var r = +args[0];
    if (r >= 1 && r <= R.weeks.length) return weekPage(app, r);
    app.innerHTML = '<div class="hero"><div><small class="muted">Build project \u00b7 2 weeks \u00b7 10 sessions</small><h1>' + e(R.title) + '</h1></div><div class="row"><a class="btn small primary" href="#/radio/1">Week 1</a><a class="btn small" href="#/radio/2">Week 2</a><a class="btn small ghost" target="_blank" rel="noopener" href="files/Radio-Lab-Printables.pdf">Printables</a></div></div>' +
      '<div class="card"><h2>What it is</h2><p>' + e(R.pitch) + '</p><p><b>When:</b> ' + e(R.when) + '</p>' + Z.hood(R.hood) + '</div>' +
      '<div class="grid g2">' + R.weeks.map(function (W) { return '<div class="card block build"><span class="pill build">' + esc(W.part) + '</span><h2>Week ' + W.r + ': ' + e(W.title) + '</h2><p>' + e(W.project) + '</p><p class="muted"><b>Done when:</b> ' + e(W.spec[2]) + '</p><ol>' + W.days.map(function (D, k) { return '<li><b>' + DAYS[k] + ':</b> ' + e(D.title) + ' ' + status(W.r, k) + '</li>'; }).join('') + '</ol><a class="btn small primary" href="#/radio/' + W.r + '">Open week ' + W.r + '</a></div>'; }).join('') + '</div>' +
      '<div class="grid g2"><div class="card"><h2>The kit</h2>' + Z.list(R.kit) + '</div><div class="card"><h2>Radio safety rules</h2>' + Z.list(R.safety, true) + '</div></div>' +
      '<div class="card"><h2>A session (45 to 50 min)</h2><table class="t"><tbody><tr><td><b>Radio time</b></td><td>10 to 15 min</td><td>' + e('Hands-on with the real radio: Dad\u2019s script, what Zion does, and what\u2019s going on underneath.') + '</td></tr><tr><td><b>Say it + Plan it</b></td><td>5 to 10 min</td><td>' + e('He tells the agent what to add to his Radio Station. Plan first.') + '</td></tr><tr><td><b>Build it + Prove it</b></td><td>15 to 25 min</td><td>' + e('One step at a time. Proof uses real radio readings.') + '</td></tr><tr><td><b>Save it + Logbook</b></td><td>5 min</td><td>' + e('A commit in his words, plus one real reading in the logbook.') + '</td></tr></tbody></table><p class="muted">' + e('Fridays: Show and Tell, and in Week 2 the Radio Check drill he runs himself, then the Radio Scout badge.') + '</p></div>';
    kidBig('Radio Lab', 'Off-Grid Messenger', 'Antenna first. Always.');
  };
  function weekPage(app, r) {
    var W = wk(r);
    app.innerHTML = '<div class="hero"><div><small class="muted">Radio Lab \u00b7 ' + esc(W.part) + '</small><h1>Week ' + r + ': ' + e(W.title) + '</h1></div><div class="row"><a class="btn small" href="#/radio">Overview</a>' + (r > 1 ? '<a class="btn small" href="#/radio/' + (r - 1) + '">\u2039 Week ' + (r - 1) + '</a>' : '') + (r < R.weeks.length ? '<a class="btn small" href="#/radio/' + (r + 1) + '">Week ' + (r + 1) + ' \u203a</a>' : '') + '</div></div>' +
      '<div class="card"><p><b>Build:</b> ' + e(W.project) + '<br><b>Learn:</b> ' + e(W.learn) + '<br><b>Done when:</b> ' + e(W.spec[2]) + '</p>' + Z.hood(W.hood) + '</div>' +
      '<div class="grid g3">' + W.days.map(function (D, k) { return '<div class="card block build"><span class="pill build">' + DAYS[k] + '</span><h2>' + e(D.title) + '</h2><p class="muted grow">' + e(D.focus) + '</p><div class="status">' + status(r, k) + '</div><div class="row">' + btn(r, k) + '</div></div>'; }).join('') + '</div>' +
      '<div class="card"><h2>Words this week</h2>' + words(W) + Z.det('Watch for', Z.list(W.watch)) + '</div>';
    kidBig('Radio Lab week ' + r, W.title);
  }
})();
