/* Build Lab 01: Mesh Tactic (Off-Grid Radio). Page #/radio, player #/play/radio/1/D (D = 0 or 1). */
(function () {
  'use strict';
  var esc = Z.esc, e = Z.e, R = ZyRadio;
  function day(d) { return R.days[Math.max(0, Math.min(R.days.length - 1, d))]; }
  function st() { var S = (Z.S.radio = Z.S.radio || {}); S.spec = S.spec || {}; S.log = S.log || {}; S.badge = S.badge || {}; S.checks = S.checks || {}; return S; }
  function copyBox(text, id) { return '<div class="copybox"><button class="btn small gold" data-copy="' + id + '">Copy</button><span id="' + id + '">' + e(text) + '</span></div>'; }
  function wireCopy(el) { Z.$$('[data-copy]', el).forEach(function (b) { b.addEventListener('click', function () { Z.copy(Z.$('#' + b.dataset.copy, el).textContent); }); }); }
  function head(t, m) { return '<div class="row spread"><h2 style="margin:0">' + e(t) + '</h2><span class="pill build">' + esc(m) + '</span></div>'; }
  function kid(lab, mid, sm) { Z.kid('<div class="k-lab">' + e(lab) + '</div><div class="k-mid">' + e(mid) + '</div>' + (sm ? '<div class="k-sm">' + e(sm) + '</div>' : '')); }
  function words() { return '<table class="t"><tbody>' + R.words.map(function (x) { return '<tr><th style="text-transform:none;font-size:1rem;color:var(--ink)">' + esc(x[0]) + '</th><td>' + e(x[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }

  function specForm(P) {
    var D = day(P.d), sp = (st().spec['d' + P.d] = st().spec['d' + P.d] || { what: '', who: '', done: '' });
    var html = '<div class="card flat"><b>' + e('Zion\u2019s spec, in his words') + '</b> <small class="muted">(type while he talks)</small>' +
      [['what', 'What are we making?', 0], ['who', 'Who is it for?', 1], ['done', 'How will we know it works? (done when)', 2]].map(function (f) { return '<label class="f" for="sp_' + f[0] + '">' + e(f[1]) + '</label><input type="text" id="sp_' + f[0] + '" value="' + esc(sp[f[0]]) + '" placeholder="' + esc(D.spec[f[2]]) + '">'; }).join('') + '</div>';
    return { html: html, wire: function (stage) { ['what', 'who', 'done'].forEach(function (k) { var el = Z.$('#sp_' + k, stage); el.addEventListener('input', function () { sp[k] = el.value; Z.save(); }); }); } };
  }
  function checksHtml(P, s) { var C = (st().checks['d' + P.d + s.id] = st().checks['d' + P.d + s.id] || {}); return '<div class="card flat"><b>' + (s.id === 'drill' ? 'The Radio Check' : 'Check it') + '</b><div class="checks">' + s.checks.map(function (t, k) { return '<label><input type="checkbox" data-ck="' + k + '"' + (C[k] ? ' checked' : '') + '> <span>' + e(t) + '</span></label>'; }).join('') + '</div></div>'; }
  function wireChecks(stage, P, s) { var C = st().checks['d' + P.d + s.id]; Z.$$('input[data-ck]', stage).forEach(function (cb) { cb.addEventListener('change', function () { C[+cb.dataset.ck] = cb.checked; Z.save(); }); }); }

  function logHtml(P) {
    var L = (st().log['d' + P.d] = st().log['d' + P.d] || {});
    return '<div class="card flat"><b>Logbook</b>' + [['built', 'What we built'], ['proof', 'Proof it works'], ['reading', 'A real reading (nodes, SNR, battery)'], ['word', 'New word I learned'], ['commit', 'Save message (his words)']].map(function (f) { return '<label class="f" for="lg_' + f[0] + '">' + e(f[1]) + '</label><input type="text" id="lg_' + f[0] + '" value="' + esc(L[f[0]] || '') + '">'; }).join('') + '<div class="row" style="margin-top:12px"><button class="btn primary" id="lgCopy">Copy for LOGBOOK.md</button></div></div>';
  }
  function wireLog(stage, P) {
    var L = st().log['d' + P.d], D = day(P.d);
    ['built', 'proof', 'reading', 'word', 'commit'].forEach(function (k) { Z.$('#lg_' + k, stage).addEventListener('input', function (ev) { L[k] = ev.target.value; Z.save(); }); });
    Z.$('#lgCopy', stage).addEventListener('click', function () { Z.copy('## Build Lab 01, Day ' + (P.d + 1) + ': ' + D.title + '\n- **What we built:** ' + (L.built || '') + '\n- **Proof it works:** ' + (L.proof || '') + '\n- **Real reading:** ' + (L.reading || '') + '\n- **New word:** ' + (L.word || '') + (L.commit ? '\n- **Save message:** ' + L.commit : '') + '\n'); });
  }
  function badgeHtml() { var B = st().badge; return '<div class="card flat"><b>Radio Scout badge</b> <small class="muted">(tick what he can show you; all ' + R.badge.length + ' = the badge)</small><div class="checks">' + R.badge.map(function (t, k) { return '<label><input type="checkbox" data-bd="' + k + '"' + (B[k] ? ' checked' : '') + '> <span>' + e(t) + '</span></label>'; }).join('') + '</div><p class="muted" id="bdN"></p></div>'; }
  function wireBadge(stage) { var B = st().badge; function n() { var c = R.badge.filter(function (_, k) { return B[k]; }).length; Z.$('#bdN', stage).textContent = c + ' of ' + R.badge.length + (c === R.badge.length ? ': Radio Scout!' : ''); return c; } Z.$$('input[data-bd]', stage).forEach(function (cb) { cb.addEventListener('change', function () { B[+cb.dataset.bd] = cb.checked; Z.save(); n(); }); }); return n(); }

  function render(s) {
    return function (stage, P) {
      var sf = s.spec ? specForm(P) : null;
      stage.innerHTML = head(s.title, s.mins) +
        (s.id === 'setup' ? '<div class="card flat"><b>' + e(day(P.d).title) + ':</b> ' + e(day(P.d).sub) + '</div>' : '') +
        (s.dad ? '<div class="card flat"><b>' + (s.id === 'setup' ? 'You do' : 'You do (Zion watches and helps)') + '</b>' + Z.list(s.dad, true) + '</div>' : '') +
        (s.id === 'setup' && P.d === 0 ? '<p><b>Radio Guide prompt</b> (paste it into Claude Code or Codex once it starts in ~/zion-builds):</p>' + copyBox(R.helper, 'helperP') : '') +
        (s.id === 'setup' ? '<div class="card flat"><b>Safety, every session</b>' + Z.list(R.safety.slice(0, 2)) + '</div>' : '') +
        Z.say(s.say) + (sf ? sf.html : '') + Z.kidsays(s.zion) +
        (s.agent ? '<p><b>Zion tells the AI helper</b> (in his own words):</p>' + copyBox(s.agent, 'agentP') : '') +
        (s.activity ? '<div class="say"><b class="lbl">Hands-on</b><p>' + e(s.activity) + '</p></div>' : '') +
        (s.checks ? checksHtml(P, s) : '') + (s.type === 'log' ? logHtml(P) : '') + (s.type === 'badge' ? badgeHtml() : '') +
        Z.hood(s.hood) + (s.watch ? Z.det('Watch for', Z.list(s.watch)) : '') +
        (s.id === 'hunt' || s.id === 'pair' || s.id === 'flash' ? Z.det('If you\u2019re blocked', Z.list(R.blocked)) : '') +
        (s.type === 'log' || s.type === 'badge' ? Z.det('Words', words()) : '');
      if (sf) sf.wire(stage); if (s.checks) wireChecks(stage, P, s); if (s.type === 'log') wireLog(stage, P);
      var bn = s.type === 'badge' ? wireBadge(stage) : 0;
      wireCopy(stage);
      if (s.type === 'badge') kid('Radio Scout', bn + ' of ' + R.badge.length, bn === R.badge.length ? 'You earned it!' : 'Show Mom your kit!');
      else if (s.id === 'setup') kid('Build Lab soon', Z.teacher() + ' is setting up.', 'Antenna first. Always.');
      else kid(R.short + ' \u00b7 Day ' + (P.d + 1), s.kid || s.title);
    };
  }
  Z.blocks.radio = function (w, d) {
    var D = day(d);
    return { blockName: 'Build Lab 01', mins: D.mins, title: 'Day ' + (d + 1) + ': ' + D.title, label: R.short + ' \u00b7 Day ' + (d + 1), back: '#/radio', backText: 'Back to the lab',
      steps: D.steps.map(function (s) { return { id: s.id, title: s.title, mins: s.mins, render: render(s) }; }) };
  };

  function status(d) { if (Z.isDone('radio', 1, d)) return '<span class="pill ok">\u2713 Done</span>'; if (Z.started('radio', 1, d)) return '<span class="pill gold">In progress</span>'; return '<span class="pill">Not started</span>'; }
  function btn(d) { var dn = Z.isDone('radio', 1, d); return '<a class="btn ' + (dn ? '' : 'primary') + '" href="#/play/radio/1/' + d + '">' + (dn ? 'Do it again' : Z.started('radio', 1, d) ? 'Resume' : 'Start day ' + (d + 1)) + '</a>'; }
  Z.radioCard = function () { return '<div class="card block build"><span class="pill build">Build Lab 01 \u00b7 2 sessions</span><h2>' + e(R.short) + '</h2><p class="muted">' + e('Get the family\u2019s mesh radio working, box to go-bag. Each session is that day\u2019s whole build block. Start this week; its home is Week 1.') + '</p><div class="row">' + R.days.map(function (D, k) { return '<a class="btn small' + (k === 0 && !Z.isDone('radio', 1, 0) ? ' primary' : '') + '" href="#/play/radio/1/' + k + '">Day ' + (k + 1) + ': ' + esc(D.title) + '</a> ' + status(k); }).join(' ') + '<a class="btn small ghost" href="#/radio">Open the lab</a></div></div>'; };
  Z.jarvisCard = function () { return '<div class="card block build"><span class="pill build">Build Lab 02 \u00b7 Week 2</span><h2>Rabbit-to-Jarvis Walkie-Talkie</h2><p class="muted">Do this lab after Mesh Tactic.</p><a class="btn small" href="https://www.skool.com/zyaiacademy-6081/classroom/3abc0448?md=7f0f9ce56e7f43b083b29e66f49ab553">Open the Jarvis lesson in Skool</a></div>'; };
  Z.pages.radio = function (app) {
    app.innerHTML = '<div class="hero"><div><small class="muted">Build Lab \u00b7 2 sessions, about an hour each</small><h1>' + e(R.title) + '</h1></div><div class="row"><a class="btn small ghost" href="#/labs">All labs</a><a class="btn small ghost" target="_blank" rel="noopener" href="files/Build-Lab-01-Printables.pdf">Printables</a></div></div>' +
      '<div class="card"><h2>The challenge</h2><p>' + e(R.challenge) + '</p><p><b>When:</b> ' + e(R.when) + '</p><p><b>What counts as a win:</b></p>' + Z.list(R.win) + Z.hood(R.hood) + '</div>' +
      '<div class="grid g2">' + R.days.map(function (D, k) { return '<div class="card block build"><span class="pill build">Day ' + (k + 1) + ' \u00b7 ' + esc(D.mins) + '</span><h2>' + e(D.title) + '</h2><p class="muted">' + e(D.sub) + '</p><p><b>Done when:</b> ' + e(D.spec[2]) + '</p><ol>' + D.steps.map(function (s) { return '<li>' + e(s.title) + ' <small class="muted">' + esc(s.mins) + '</small></li>'; }).join('') + '</ol><div class="status">' + status(k) + '</div><div class="row">' + btn(k) + '</div></div>'; }).join('') + '</div>' +
      Z.jarvisCard() +
      '<div class="card"><h2>The Radio Guide prompt</h2><p>' + e('The AI helper is the guide for this lab: it walks you through each tool, explains every step to both of you, and keeps the logbook. Start Claude Code or Codex in ~/zion-builds and paste this:') + '</p>' + copyBox(R.helper, 'helperO') + '</div>' +
      '<div class="grid g2"><div class="card"><h2>The kit</h2>' + Z.list(R.kit) + '</div><div class="card"><h2>Radio safety rules</h2>' + Z.list(R.safety, true) + '</div></div>' +
      '<div class="grid g2"><div class="card"><h2>If you\u2019re blocked</h2>' + Z.list(R.blocked) + '</div><div class="card"><h2>Bonus builds (later, one session each)</h2><ul>' + R.bonus.map(function (b) { return '<li><b>' + esc(b[0]) + ':</b> ' + e(b[1]) + '</li>'; }).join('') + '</ul></div></div>';
    wireCopy(app);
    kid('Build Lab 01', R.short, 'Antenna first. Always.');
  };
})();
