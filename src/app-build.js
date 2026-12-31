/* Build block: the Builder's Loop as a guided 60-minute session (AI Agent Lab, Agent Build days). Zion talks to the agent; the teacher runs the session. */
(function () {
  'use strict';
  var esc = Z.esc, e = Z.e;
  function wk(w) { return ZyBuild.weeks[w]; }
  function rec(P) { return (Z.S.build[P.dk] = Z.S.build[P.dk] || {}); }
  function specRec(w) { var k = 'w' + w + 'spec'; return (Z.S.build[k] = Z.S.build[k] || { what: '', who: '', done: '' }); }
  function isFriday(w, d) { return w === 0 ? d === 3 : d === 4; }
  function dayFocus(w, d) { var B = wk(w); return (B.days && B.days[d]) || ZyBuild.dayFocus[Math.min(d, 4)]; }
  function loopKid(on) { return '<div class="k-lab">The Builder\u2019s Loop</div><ol class="k-list" style="font-size:clamp(20px,3vw,40px)">' + ZyBuild.loop.map(function (l) { return '<li' + (on.indexOf(l[0]) >= 0 ? ' class="on"' : '') + '>' + esc(l[0]) + '</li>'; }).join('') + '</ol>'; }
  function cmds(B) { if (!B.commands || !B.commands.length) return ''; return '<table class="t"><tbody>' + B.commands.map(function (c) { return '<tr><td><span class="cmd">' + esc(c[0]) + '</span></td><td>' + e(c[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function words(B) { return '<table class="t"><tbody>' + (B.words || []).map(function (x) { return '<tr><th style="text-transform:none;font-size:1rem;color:var(--ink)">' + esc(x[0]) + '</th><td>' + e(x[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function copyBox(text, id) { return '<div class="copybox"><button class="btn small gold" data-copy="' + id + '">Copy</button><span id="' + id + '">' + e(text) + '</span></div>'; }
  function wireCopy(stage) { Z.$$('[data-copy]', stage).forEach(function (b) { b.addEventListener('click', function () { Z.copy(Z.$('#' + b.dataset.copy, stage).textContent); }); }); }

  function dadSetup(stage, P) {
    var B = wk(P.w);
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Before you start (you only)</h2><span class="pill build">10 to 20 min</span></div>' + Z.list(B.dadDoes, true) +
      (P.w === 0 ? '<div class="copybox"><button class="btn small gold" data-copy="setupCmd">Copy</button><span id="setupCmd">cd ~/Downloads\n[ -d zion-builds-starter ] || unzip -o zion-builds-starter.zip\ncp -R zion-builds-starter ~/zion-builds\ncd ~/zion-builds\ngit config --global user.name "Zion"\ngit config --global user.email "zion@zion-builds.local"\ngit init && git add . && git commit -m "Start of Zion\'s builds"</span></div><p class="muted">' + 'First download the starter kit: <a href="files/zion-builds-starter.zip" download>zion-builds-starter.zip</a> (AGENTS.md coach rules, CLAUDE.md, MISSIONS.md, LOGBOOK.md, DAD-SETUP.md). It is also attached in the Skool course. Then paste these lines into Terminal on his Mac.' + '</p>' : '') +
      Z.hood(P.w === 8 ? B.hood : 'You own every account, password and key. The agent runs on your sign-in with you in the room. Default mode means it asks before every edit and command, and those approvals are the lesson.', 'Why');
    wireCopy(stage);
    Z.kid('<div class="k-lab">Build time soon</div><div class="k-mid">' + e(Z.teacher() + ' is setting up.') + '</div>');
  }
  function dreamSay(stage, P) {
    var B = wk(P.w), sp = specRec(P.w);
    function kidView() { var lines = [['What are we making?', sp.what], ['Who is it for?', sp.who], ['How will we know it works?', sp.done]]; Z.kid('<div class="k-lab">Say it: ' + e(B.project) + '</div><ol class="k-list" style="font-size:clamp(20px,3vw,40px)">' + lines.map(function (l) { return '<li>' + e(l[0]) + (l[1] ? '<div class="k-sm" style="color:#f3c552">' + esc(l[1]) + '</div>' : '') + '</li>'; }).join('') + '</ol>'); }
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Dream it + Say it</h2><span class="pill build">0 to 5 min</span></div>' +
      '<div class="card flat"><div class="row spread"><b>Week ' + P.w + ' mission: ' + e(B.title) + '</b><span class="pill">' + esc(B.folder) + '</span></div><p style="margin:6px 0 0"><b>Build:</b> ' + e(B.project) + '<br><b>Learn:</b> ' + e(B.learn) + '</p></div>' +
      '<div class="card flat"><b>Today</b><p style="margin:6px 0 0">' + e(dayFocus(P.w, P.d)) + '</p></div>' +
      Z.say(['What are we making? Who is it for? How will we know it works?'], 'Ask him') +
      '<div class="card flat"><b>' + e('Zion\u2019s spec, in his words') + '</b> <small class="muted">(type while he talks; it stays for the week)</small>' +
      '<label class="f" for="sW">What are we making?</label><input type="text" id="sW" value="' + esc(sp.what) + '" placeholder="' + esc(B.spec[0]) + '">' +
      '<label class="f" for="sO">Who is it for?</label><input type="text" id="sO" value="' + esc(sp.who) + '" placeholder="' + esc(B.spec[1]) + '">' +
      '<label class="f" for="sD">How will we know it works? (done when)</label><input type="text" id="sD" value="' + esc(sp.done) + '" placeholder="' + esc(B.spec[2]) + '"></div>' +
      Z.det('The starter spec (if he gets stuck)', '<p><b>What:</b> ' + e(B.spec[0]) + '<br><b>Who:</b> ' + e(B.spec[1]) + '<br><b>Done when:</b> ' + e(B.spec[2]) + '</p>') +
      Z.hood('The "done when" line matters most. It is the test you will both use at the end, so push for something you can see or click ("it shows my score"), not a feeling ("it works good").', 'Why the spec') + Z.det('Busy day? (20-minute version)', Z.list(ZyBuild.busy));
    ['sW', 'sO', 'sD'].forEach(function (id, k) { var el = Z.$('#' + id, stage); el.addEventListener('input', function () { sp[['what', 'who', 'done'][k]] = el.value; Z.save(); kidView(); }); });
    kidView();
  }
  function plan(stage, P) {
    var B = wk(P.w), R = rec(P), ticks = (R.planTicks = R.planTicks || []);
    var items = ['He read the plan (or you read it to him) and can say what step 1 does', 'He changed at least one thing before saying go', 'The plan ends with a way to prove it works'];
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Plan it</h2><span class="pill build">5 to 12 min</span></div>' +
      Z.kidsays('He starts the agent in ~/zion-builds (Terminal: cd ~/zion-builds, then claude or codex) and says this, in his own words:', 'Zion says') + copyBox(B.say, 'sayThis') +
      (B.then ? '<p><b>Then:</b> ' + e(B.then) + '</p>' : '') + (B.rule ? '<div class="say"><b class="lbl">Rule this week</b><p>' + e(B.rule) + '</p></div>' : '') +
      '<div class="card flat"><b>Read the plan together</b><div class="checks">' + items.map(function (t, k) { return '<label><input type="checkbox" data-k="' + k + '"' + (ticks[k] ? ' checked' : '') + '> <span>' + e(t) + '</span></label>'; }).join('') + '</div></div>' +
      Z.say(['What is step 1 going to do?', 'What would you change?', 'How will we know each step worked?'], 'Your questions') +
      Z.hood(P.w >= 2 ? 'Plan mode lets the agent read and think without changing anything. Changing a plan costs nothing; changing code costs time. In Claude Code, Shift+Tab cycles modes until it says plan mode.' : 'Asking the agent to plan first means you both see what it wants to do before anything changes. If the plan has words he doesn\u2019t know, ask the agent: "Say it in kid words, 5 steps max."', 'What\u2019s going on (for you)') + cmds(B);
    Z.$$('input[data-k]', stage).forEach(function (cb) { cb.addEventListener('change', function () { ticks[+cb.dataset.k] = cb.checked; Z.save(); }); });
    wireCopy(stage);
    Z.kid('<div class="k-lab">Plan it</div><div class="k-mid">Read the plan.</div><div class="k-sm">' + e('What would you change? How will we know it works?') + '</div>');
  }
  function buildProve(stage, P) {
    var B = wk(P.w), R = rec(P);
    if (!R.steps) R.steps = 0;
    function draw() {
      stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Build it + Prove it</h2><span class="pill build">12 to 47 min</span></div>' +
        '<div class="grid g2"><div>' +
        '<div class="card flat"><div class="row spread"><b>Loops done</b><span class="score" style="font-size:1.8rem">' + R.steps + '</span></div><p class="muted" style="margin:4px 0 8px">' + e('One loop = one small step built, then proof he can see. Tap after each proof.') + '</p><div class="row"><button class="btn good" id="bStep">\u2713 Step built and proven</button><button class="btn small ghost" id="bUndo">Undo</button></div></div>' +
        '<div class="card flat"><b>Proof this week</b><p style="margin:6px 0 0">' + e(B.proof) + '</p>' + (B.stretch ? '<p class="muted" style="margin:6px 0 0"><b>Stretch:</b> ' + e(B.stretch) + '</p>' : '') + '</div>' +
        '<div id="bTimer" class="card flat"></div></div><div>' +
        '<div class="say"><b class="lbl">When the agent asks permission</b>' + ZyBuild.approvals.map(function (a) { return '<p>' + e(a) + '</p>'; }).join('') + '</div>' +
        '<div class="card flat"><b>Your 4 questions</b>' + Z.list(ZyBuild.questions, true) + '</div></div></div>' +
        Z.hood(B.hood, 'What\u2019s going on (for you)') +
        Z.det('Words for this week', words(B), true) +
        Z.det('If you get stuck', Z.list(ZyBuild.stuck)) +
        Z.det('Watch for', Z.list(B.watch)) +
        Z.det('When to step in', Z.list(ZyBuild.stepIn)) + (B.commands ? Z.det('Commands this week', cmds(B)) : '') +
        (B.examples ? Z.det('Example rules', Z.list(B.examples)) : '') + (B.scorecard ? Z.det('Bake-off scorecard (1 to 5 stars each)', Z.list(B.scorecard)) : '');
      Z.timerWidget(Z.$('#bTimer', stage), { mins: 35, label: '35-minute build timer' });
      Z.$('#bStep', stage).addEventListener('click', function () { R.steps++; Z.save(); draw(); Z.toast('Nice. Save it if it works.'); });
      Z.$('#bUndo', stage).addEventListener('click', function () { if (R.steps > 0) R.steps--; Z.save(); draw(); });
      Z.kid(loopKid(['Build it', 'Prove it']) + '<div class="k-sm">' + e('Done means something you can see.') + '</div>');
    }
    draw();
  }
  function logForm(P, R) {
    var B = wk(P.w), L = (R.log = R.log || {}), sp = specRec(P.w);
    return '<label class="f" for="lB">What we built</label><input type="text" id="lB" value="' + esc(L.built || '') + '">' +
      '<label class="f" for="lP">Proof it works</label><input type="text" id="lP" value="' + esc(L.proof || '') + '" placeholder="' + esc(B.proof) + '">' +
      '<label class="f" for="lW">New word I learned</label><input type="text" id="lW" value="' + esc(L.word || '') + '" placeholder="' + esc(((B.words || [])[0] || [''])[0]) + '">' +
      '<label class="f" for="lN">What\u2019s next</label><input type="text" id="lN" value="' + esc(L.next || '') + '">' +
      '<div class="row" style="margin-top:12px"><button class="btn primary" id="lCopy">Copy for LOGBOOK.md</button><span class="muted">' + e('Or let the agent write it: "Add today to the top of LOGBOOK.md. I\u2019ll tell you what to say."') + '</span></div>';
  }
  function logMarkdown(P, R) {
    var B = wk(P.w), L = R.log || {}, sp = specRec(P.w), info = Z.dayInfo(P.w, P.d);
    return '## ' + info.label + '\n- **Mission:** Week ' + P.w + ', ' + Z.nm(B.title) + ' (' + Z.nm(B.project) + ')\n- **Spec:** What: ' + (sp.what || B.spec[0]) + ' / Who: ' + (sp.who || B.spec[1]) + ' / Done when: ' + (sp.done || B.spec[2]) + '\n- **What we built:** ' + (L.built || '') + '\n- **Proof it works:** ' + (L.proof || '') + '\n- **New word I learned:** ' + (L.word || '') + '\n- **What\u2019s next:** ' + (L.next || '') + (R.commit ? '\n- **Save message:** ' + R.commit : '') + '\n';
  }
  Z.buildLogMarkdown = function (key) { var m = /^w(\d+)d(\d+)$/.exec(key); if (!m) return ''; return logMarkdown({ w: +m[1], d: +m[2], key: key }, Z.S.build[key] || {}); };
  function wireLog(stage, P, R) {
    var L = (R.log = R.log || {});
    [['lB', 'built'], ['lP', 'proof'], ['lW', 'word'], ['lN', 'next']].forEach(function (x) { var el = Z.$('#' + x[0], stage); if (el) el.addEventListener('input', function () { L[x[1]] = el.value; Z.save(); }); });
    var c = Z.$('#lCopy', stage); if (c) c.addEventListener('click', function () { Z.copy(logMarkdown(P, R)); });
  }
  function saveStep(stage, P) {
    var R = rec(P);
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Save it + Logbook</h2><span class="pill build">47 to 55 min</span></div>' +
      Z.say(['It works. Let\u2019s make a save point. What should the save message say, so future you knows what changed?'], 'Ask him') +
      '<label class="f" for="cM">Save message (his words)</label><input type="text" id="cM" value="' + esc(R.commit || '') + '" placeholder="Lightning Math shows my score">' +
      Z.kidsays('He tells the agent: "Save it with the message: ..." The agent runs git commit, and he reads the approval out loud first.', 'Zion says') +
      Z.hood('A commit is a save point for the whole project, like saving a Minecraft world. It lasts forever, and git log lists every one.', 'What\u2019s going on (for you)') +
      '<div class="hr"></div><h3>Logbook (he talks, you or the agent write)</h3>' + logForm(P, R);
    Z.$('#cM', stage).addEventListener('input', function (ev) { R.commit = ev.target.value; Z.save(); });
    wireLog(stage, P, R);
    Z.kid(loopKid(['Save it']) + '<div class="k-sm">' + e('What should the save message say?') + '</div>');
  }
  function teach(stage, P) {
    var B = wk(P.w);
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Teach it</h2><span class="pill build">55 to 60 min</span></div>' +
      Z.say(['Give me a 1-minute demo. What did you build, how do we know it works, and what\u2019s one new word you learned?'], 'Ask him') +
      '<div class="checks">' + ['Showed it working (not just told)', 'Explained one thing in his own words', 'Named a new word and what it means'].map(function (t) { return '<label><input type="checkbox"> <span>' + e(t) + '</span></label>'; }).join('') + '</div>' +
      Z.det('Words for this week', words(B), true) + Z.hood('"If you can\u2019t explain it, you don\u2019t own it yet." The demo is where he finds out what he really understands.', 'Why');
    Z.kid(loopKid(['Teach it']) + '<div class="k-sm">' + e('Show ' + Z.teacher() + ' what you built.') + '</div>');
  }
  function showTell(stage, P) {
    var B = wk(P.w), sp = specRec(P.w);
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">' + (P.w === 12 ? 'Demo Day' : 'Show and Tell') + '</h2><span class="pill build">15 min</span></div>' +
      '<div class="card flat"><b>' + e(B.project) + '</b><p style="margin:6px 0 0"><b>Done when:</b> ' + e(sp.done || B.spec[2]) + '</p></div>' +
      Z.say([P.w === 12 ? 'Welcome to Demo Day! Show us everything you built this term.' : 'Show us what you built this week. Start with your spec, then prove it works.'], 'Say this') +
      (B.demo ? '<ol>' + B.demo.map(function (x) { return '<li style="font-size:1.1rem">' + e(x) + '</li>'; }).join('') + '</ol>' : '') +
      '<div class="card flat"><b>Audience questions (Mom asks 3)</b>' + Z.list(['How do you know it works?', 'What was the hardest bug?', 'What would you add next?']) + '</div>' +
      Z.hood('Showing it to someone else is the Ship it step. He gets better at explaining every Friday, and that is the skill that matters most in agentic work: knowing what you built and why.', 'Why Friday matters');
    Z.kid('<div class="k-lab">' + (P.w === 12 ? 'Demo Day' : 'Show and Tell') + '</div><div class="k-mid">' + e(B.project) + '</div><div class="k-sm">' + e('Spec. Proof. One new word.') + '</div>');
  }
  function logStep(stage, P) {
    var R = rec(P);
    stage.innerHTML = '<div class="row spread"><h2 style="margin:0">Logbook</h2><span class="pill build">5 min</span></div>' + Z.say(['What did we build this week, and how do we know it works?'], 'Ask him') + logForm(P, R);
    wireLog(stage, P, R);
    Z.kid(loopKid(['Teach it']));
  }
  function nextWeek(stage, P) {
    var N = wk(Math.min(12, P.w + 1));
    stage.innerHTML = P.w >= 12 ? '<h2>That\u2019s the term!</h2><p>' + e('He took ideas from one sentence to working, saved, shipped projects. Look back at the logbook together.') + '</p>' :
      '<h2>Next week: ' + e(N.title) + '</h2><div class="card flat"><p><b>Build:</b> ' + e(N.project) + '</p><p><b>Learn:</b> ' + e(N.learn) + '</p><p><b>Done when:</b> ' + e(N.spec[2]) + '</p></div>' + Z.hood(N.hood, 'Read this before Monday (2 minutes)');
    Z.kid('<div class="k-lab">Next week</div><div class="k-mid">' + e(P.w >= 12 ? 'You did it!' : N.title) + '</div>');
  }

  Z.blocks.build = function (w, d) {
    var B = wk(w), steps = [];
    if (B.dadDoes && d === 0) steps.push({ id: 'setup', title: 'Before you start', mins: 'you only', render: dadSetup });
    if (isFriday(w, d)) steps = steps.concat([{ id: 'show', title: w === 12 ? 'Demo Day' : 'Show and Tell', mins: '15 min', render: showTell }, { id: 'log', title: 'Logbook', mins: '5 min', render: logStep }, { id: 'next', title: w >= 12 ? 'The term' : 'Next week', mins: '2 min', render: nextWeek }]);
    else steps = steps.concat([{ id: 'say', title: 'Dream it + Say it', mins: '0 to 5', render: dreamSay }, { id: 'plan', title: 'Plan it', mins: '5 to 12', render: plan }, { id: 'build', title: 'Build it + Prove it', mins: '12 to 47', render: buildProve }, { id: 'save', title: 'Save it + Logbook', mins: '47 to 55', render: saveStep }, { id: 'teach', title: 'Teach it', mins: '55 to 60', render: teach }]);
    return { blockName: 'Agent Lab', mins: isFriday(w, d) ? '20 min' : '60 min', title: B.title + ': ' + B.project, steps: steps };
  };
  Z.buildDayFocus = dayFocus;
})();
