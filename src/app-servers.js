/* AI Agent Lab hub (#/labs) and Hardware Labs 03 + 04 (#/lab/N, player #/play/lab/N/0). Data in guide-servers.js. */
(function () {
  'use strict';
  var esc = Z.esc, e = Z.e, S = ZyServers, L = ZyLab;
  function lab(n) { return S.labs[n] || S.labs[3]; }
  function st() { var s = (Z.S.lab = Z.S.lab || {}); s.spec = s.spec || {}; s.log = s.log || {}; s.checks = s.checks || {}; s.badge = s.badge || {}; return s; }
  function copyBox(text, id) { return '<div class="copybox"><button class="btn small gold" data-copy="' + id + '">Copy</button><span id="' + id + '">' + e(text) + '</span></div>'; }
  function wireCopy(el) { Z.$$('[data-copy]', el).forEach(function (b) { b.addEventListener('click', function () { Z.copy(Z.$('#' + b.dataset.copy, el).textContent); }); }); }
  function head(t, m) { return '<div class="row spread"><h2 style="margin:0">' + e(t) + '</h2><span class="pill build">' + esc(m) + '</span></div>'; }
  function kid(a, b, c) { Z.kid('<div class="k-lab">' + e(a) + '</div><div class="k-mid">' + e(b) + '</div>' + (c ? '<div class="k-sm">' + e(c) + '</div>' : '')); }
  function words() { return '<table class="t"><tbody>' + S.words.map(function (x) { return '<tr><th style="text-transform:none;font-size:1rem;color:var(--ink)">' + esc(x[0]) + '</th><td>' + e(x[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function fleet() { return '<table class="t"><tbody>' + S.fleet.map(function (x) { return '<tr><th style="text-transform:none;font-size:1rem;color:var(--ink)">' + esc(x[0]) + '</th><td>' + e(x[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }

  function specForm(n) {
    var Lb = lab(n), sp = (st().spec['l' + n] = st().spec['l' + n] || { what: '', who: '', done: '' });
    var html = '<div class="card flat"><b>' + e('Zion\u2019s spec, in his words') + '</b> <small class="muted">(type while he talks)</small>' +
      [['what', 'What are we making?', 0], ['who', 'Who is it for?', 1], ['done', 'How will we know it works? (done when)', 2]].map(function (f) { return '<label class="f" for="lsp_' + f[0] + '">' + e(f[1]) + '</label><input type="text" id="lsp_' + f[0] + '" value="' + esc(sp[f[0]]) + '" placeholder="' + esc(Lb.spec[f[2]]) + '">'; }).join('') + '</div>';
    return { html: html, wire: function (stage) { ['what', 'who', 'done'].forEach(function (k) { var el = Z.$('#lsp_' + k, stage); el.addEventListener('input', function () { sp[k] = el.value; Z.save(); }); }); } };
  }
  function checksHtml(n, s) { var C = (st().checks['l' + n + s.id] = st().checks['l' + n + s.id] || {}); return '<div class="card flat"><b>Check it</b><div class="checks">' + s.checks.map(function (t, k) { return '<label><input type="checkbox" data-ck="' + k + '"' + (C[k] ? ' checked' : '') + '> <span>' + e(t) + '</span></label>'; }).join('') + '</div></div>'; }
  function wireChecks(stage, n, s) { var C = st().checks['l' + n + s.id]; Z.$$('input[data-ck]', stage).forEach(function (cb) { cb.addEventListener('change', function () { C[+cb.dataset.ck] = cb.checked; Z.save(); }); }); }
  var LOGF = [['built', 'What we built'], ['proof', 'Proof it works (the ping result)'], ['job', 'Its job in the fleet'], ['word', 'New word I learned'], ['next', 'What\u2019s next']];
  function logHtml(n) { var G = (st().log['l' + n] = st().log['l' + n] || {}); return '<div class="card flat"><b>Logbook</b>' + LOGF.map(function (f) { return '<label class="f" for="llg_' + f[0] + '">' + e(f[1]) + '</label><input type="text" id="llg_' + f[0] + '" value="' + esc(G[f[0]] || '') + '">'; }).join('') + '<div class="row" style="margin-top:12px"><button class="btn primary" id="llgCopy">Copy for LOGBOOK.md</button></div></div>'; }
  function wireLog(stage, n) {
    var G = st().log['l' + n], Lb = lab(n);
    LOGF.forEach(function (f) { Z.$('#llg_' + f[0], stage).addEventListener('input', function (ev) { G[f[0]] = ev.target.value; Z.save(); }); });
    Z.$('#llgCopy', stage).addEventListener('click', function () { Z.copy('## Build Lab 0' + n + ': ' + Lb.short + '\n' + LOGF.map(function (f) { return '- **' + f[1] + ':** ' + (G[f[0]] || ''); }).join('\n') + '\n'); });
  }
  function badgeHtml() { var B = st().badge; return '<div class="card flat"><b>Server Commander badge</b> <small class="muted">(across Labs 03 and 04; tick what he can show you)</small><div class="checks">' + S.badge.map(function (t, k) { return '<label><input type="checkbox" data-bd="' + k + '"' + (B[k] ? ' checked' : '') + '> <span>' + e(t) + '</span></label>'; }).join('') + '</div><p class="muted" id="lbdN"></p></div>'; }
  function wireBadge(stage) { var B = st().badge; function n() { var c = S.badge.filter(function (_, k) { return B[k]; }).length; Z.$('#lbdN', stage).textContent = c + ' of ' + S.badge.length + (c === S.badge.length ? ': Server Commander!' : ''); return c; } Z.$$('input[data-bd]', stage).forEach(function (cb) { cb.addEventListener('change', function () { B[+cb.dataset.bd] = cb.checked; Z.save(); n(); }); }); return n(); }

  function render(n, s, first) {
    return function (stage) {
      var Lb = lab(n), sf = s.spec ? specForm(n) : null;
      stage.innerHTML = head(s.title, s.mins) +
        (first ? '<div class="card flat"><b>' + e(Lb.short) + ':</b> ' + e(Lb.machine) + '</div>' + Z.det('You did this last night (check it)', Z.list(Lb.before, true)) + '<p><b>Server Guide prompt</b> (paste it into Claude Code or Codex in ~/zion-builds, if you haven\u2019t):</p>' + copyBox(S.helper, 'svHelp') + '<div class="card flat"><b>Safety, every session</b>' + Z.list(S.safety.slice(0, 3)) + '</div>' : '') +
        Z.say(s.say) + (sf ? sf.html : '') + Z.kidsays(s.zion) +
        (s.dad ? '<div class="card flat"><b>You do (Zion watches and helps)</b>' + Z.list(s.dad, true) + '</div>' : '') +
        (s.agent ? '<p><b>Zion tells the Server Guide</b> (in his own words):</p>' + copyBox(s.agent, 'svAgent') : '') +
        (s.activity ? '<div class="say"><b class="lbl">While you wait</b><p>' + e(s.activity) + '</p></div>' : '') +
        (s.checks ? checksHtml(n, s) : '') + (s.type === 'log' ? logHtml(n) : '') + (s.type === 'badge' ? logHtml(n) + badgeHtml() : '') +
        Z.hood(s.hood) + (s.watch ? Z.det('Watch for', Z.list(s.watch)) : '') +
        Z.det('If you\u2019re blocked', Z.list(Lb.blocked)) +
        (s.type ? Z.det('Words', words()) + Z.det('What happens after the lab (not you, not tonight)', Z.list(Lb.after)) : '');
      if (sf) sf.wire(stage); if (s.checks) wireChecks(stage, n, s); if (s.type) wireLog(stage, n);
      var bn = s.type === 'badge' ? wireBadge(stage) : 0;
      wireCopy(stage);
      if (s.type === 'badge') kid('Server Commander', bn + ' of ' + S.badge.length, bn === S.badge.length ? 'You earned it!' : 'Show Mom the fleet map!');
      else kid(Lb.short + ' \u00b7 Build Lab 0' + n, s.kid || s.title);
    };
  }
  Z.blocks.lab = function (n) {
    var Lb = lab(n);
    return { blockName: 'Build Lab 0' + Lb.n, mins: Lb.mins, title: Lb.short + ': ' + Lb.machine.split('.')[0], label: 'Hardware Lab', back: '#/lab/' + Lb.n, backText: 'Back to the lab',
      steps: Lb.steps.map(function (s, k) { return { id: s.id, title: s.title, mins: s.mins, render: render(Lb.n, s, k === 0) }; }) };
  };

  function status(n) { if (Z.isDone('lab', n, 0)) return '<span class="pill ok">\u2713 Done</span>'; if (Z.started('lab', n, 0)) return '<span class="pill gold">In progress</span>'; return '<span class="pill">Not started</span>'; }
  function startBtn(n) { var dn = Z.isDone('lab', n, 0); return '<a class="btn ' + (dn ? '' : 'primary') + '" href="#/play/lab/' + n + '/0">' + (dn ? 'Do it again' : Z.started('lab', n, 0) ? 'Resume' : 'Start the lab') + '</a>'; }
  Z.labCard = function (n) {
    var Lb = lab(n), H = L.labs.filter(function (x) { return x.n === n; })[0];
    return '<div class="card block build"><span class="pill build">Build Lab 0' + n + ' \u00b7 1 session, about an hour</span><h2>' + e(Lb.short) + '</h2><p class="muted">' + e(H.what) + '</p><p><b>When:</b> ' + e(H.when) + '</p><div class="row">' + startBtn(n) + ' ' + status(n) + '<a class="btn small ghost" href="#/lab/' + n + '">Open the lab (night-before prep)</a></div></div>';
  };

  Z.pages.lab = function (app, args) {
    var n = +args[0] === 4 ? 4 : 3, Lb = lab(n);
    app.innerHTML = '<div class="hero"><div><small class="muted">' + e(L.name) + ' \u00b7 Hardware Lab \u00b7 1 session, about an hour</small><h1>' + e(Lb.title) + '</h1></div><div class="row"><a class="btn small ghost" href="#/labs">All labs</a></div></div>' +
      '<div class="card"><h2>The challenge</h2><p>' + e(Lb.challenge) + '</p><p><b>The machine:</b> ' + e(Lb.machine) + '</p><p><b>When:</b> ' + e(Lb.when) + '</p><p><b>Done when:</b> ' + e(Lb.spec[2]) + '</p>' + Z.hood(Lb.hood) + '</div>' +
      '<div class="grid g2"><div class="card block build"><span class="pill build">The night before (you, 15 to 20 min)</span>' + Z.list(Lb.before, true) + '</div>' +
      '<div class="card block build"><span class="pill build">The lab \u00b7 ' + esc(Lb.mins) + '</span><ol>' + Lb.steps.map(function (s) { return '<li>' + e(s.title) + ' <small class="muted">' + esc(s.mins) + '</small></li>'; }).join('') + '</ol><div class="status">' + status(n) + '</div><div class="row">' + startBtn(n) + '</div></div></div>' +
      '<div class="grid g2"><div class="card"><h2>The kit</h2>' + Z.list(Lb.kit) + '</div><div class="card"><h2>Safety rules</h2>' + Z.list(S.safety, true) + '</div></div>' +
      '<div class="card"><h2>The Server Guide prompt</h2><p>' + e('The AI helper is the guide for this lab. It explains each step to both of you, keeps the logbook, and only ever pings. Start Claude Code or Codex in ~/zion-builds and paste this:') + '</p>' + copyBox(S.helper, 'svHelpO') + '</div>' +
      '<div class="grid g2"><div class="card"><h2>If you\u2019re blocked</h2>' + Z.list(Lb.blocked) + '</div><div class="card"><h2>After the lab (not you, not tonight)</h2>' + Z.list(Lb.after) + '<h3>The fleet</h3>' + fleet() + '</div></div>' +
      '<div class="card"><h2>Words</h2>' + words() + '</div>';
    wireCopy(app);
    kid('Build Lab 0' + n, Lb.short, n === 3 ? 'Backup first. Always.' : 'Brain. Desk. Shelves.');
  };

  Z.pages.labs = function (app) {
    function labStatus(x) { if (x.n === 1) return Z.isDone('radio', 1, 1) ? '<span class="pill ok">\u2713 Done</span>' : Z.isDone('radio', 1, 0) ? '<span class="pill gold">Day 1 done</span>' : '<span class="pill">Not started</span>'; if (x.n === 2) return ''; return status(x.n); }
    app.innerHTML = '<div class="hero"><div><small class="muted">' + e(L.academy) + '</small><h1>' + e(L.name) + '</h1></div><div class="row"><a class="btn small ghost" href="#/guide/build">All agent missions</a></div></div>' +
      '<div class="card"><p>' + e(L.pitch) + '</p><table class="t"><tbody>' + L.kinds.map(function (k) { return '<tr><th style="text-transform:none;font-size:1rem;color:var(--ink)">' + esc(k[0]) + '</th><td>' + e(k[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="card prep"><h2>Keep it realistic (you have a business to run)</h2>' + Z.list(L.rules, true) + '</div>' +
      '<h2 style="margin:18px 0 8px">Hardware Labs</h2><div class="grid g2">' + L.labs.map(function (x) {
        var ext = /^https?:/.test(x.href);
        return '<div class="card block build"><span class="pill build">Build Lab 0' + x.n + ' \u00b7 ' + esc(x.sessions) + '</span><h2>' + e(x.short) + '</h2><p class="muted">' + e(x.what) + '</p><p><b>When:</b> ' + e(x.when) + '</p><div class="row"><a class="btn small primary" href="' + esc(x.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + (ext ? 'Open the lesson in Skool' : 'Open the lab') + '</a> ' + labStatus(x) + '</div></div>'; }).join('') + '</div>' +
      '<div class="card"><h2>The fleet (what each computer does)</h2>' + fleet() + '</div>';
    kid(L.name, 'Build something real today.', 'Space. Minecraft. Real machines.');
  };
})();
