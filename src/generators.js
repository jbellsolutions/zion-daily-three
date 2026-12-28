/* "More like this": fresh problems for any spell, same style as the Spellbook.
   Every answer is computed here AND re-derived by ZyExplain; a problem is only used if both agree. */
var ZyGen = (function () {
  var MIN = '\u2212', TIMES = '\u00d7', DIV = '\u00f7';
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function R() { return Math.random(); }
  function ri(a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(R() * a.length)]; }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function money(c) { return '$' + (c / 100).toFixed(2); }
  var G = {};
  G.add22 = function () { var a, b; do { a = ri(23, 89); b = ri(14, 79); } while ((a % 10 + b % 10 < 10 && R() < 0.75) || a % 10 === 0 || b % 10 === 0); return { q: a + ' + ' + b, a: fmt(a + b) }; };
  G.add32 = function () { var a, b; do { a = ri(124, 879); b = ri(23, 98); } while (a % 10 === 0 || b % 10 === 0); return { q: a + ' + ' + b, a: fmt(a + b) }; };
  G.sub22 = function () { var a, b; do { a = ri(42, 98); b = ri(13, a - 11); } while ((a % 10 >= b % 10 && R() < 0.7) || b % 10 === 0); return { q: a + ' ' + MIN + ' ' + b, a: fmt(a - b) }; };
  G.overshoot = function () { var a, b; do { b = ri(1, 7) * 10 + pick([7, 8, 9]); a = ri(b + 11, 99); } while (a % 10 === 0); return { q: a + ' ' + MIN + ' ' + b, a: fmt(a - b) }; };
  G.comp100 = function () { var x; do { x = ri(11, 89); } while (x % 10 === 0); return { q: '100 ' + MIN + ' ' + x, a: fmt(100 - x) }; };
  G.change = function () { var c; do { c = ri(105, 995); } while (c % 10 === 0 || c % 100 < 10); return { q: '$10.00 ' + MIN + ' ' + money(c), a: money(1000 - c) }; };
  G.add33 = function () { var a, b; do { a = ri(134, 789); b = ri(121, 689); } while (a % 10 === 0 || b % 10 === 0); return { q: a + ' + ' + b, a: fmt(a + b) }; };
  G.sub33 = function () { var a, b; do { a = ri(412, 987); b = ri(118, a - 105); } while (b % 10 === 0); return { q: a + ' ' + MIN + ' ' + b, a: fmt(a - b) }; };
  G.comp1000 = function () { var x; do { x = ri(102, 988); } while (x % 10 === 0); return { q: '1000 ' + MIN + ' ' + x, a: fmt(1000 - x) }; };
  G.x11easy = function () { var n; do { n = ri(12, 81); } while (n % 10 === 0 || (Math.floor(n / 10) + n % 10) >= 10); return { q: n + ' ' + TIMES + ' 11', a: fmt(n * 11) }; };
  G.x11carry = function () { var n; do { n = ri(29, 98); } while (n % 10 === 0 || (Math.floor(n / 10) + n % 10) < 10); return { q: n + ' ' + TIMES + ' 11', a: fmt(n * 11) }; };
  G.sq5 = function () { var n = pick([15, 25, 35, 45, 55, 65, 75, 85, 95]); return { q: n + ' ' + TIMES + ' ' + n, a: fmt(n * n) }; };
  G.sameTens = function () { var t = ri(1, 9), u = pick([1, 2, 3, 4, 6, 7, 8, 9]), a = 10 * t + u, b = 10 * t + (10 - u); return { q: a + ' ' + TIMES + ' ' + b, a: fmt(a * b) }; };
  G.x21 = function () { var n, m; do { n = ri(12, 98); m = ri(3, 9); } while (n % 10 === 0); return { q: n + ' ' + TIMES + ' ' + m, a: fmt(n * m) }; };
  G.x54 = function () { if (R() < 0.5) { var n = ri(12, 98); return { q: n + ' ' + TIMES + ' 5', a: fmt(n * 5) }; } var k = ri(13, 99); return { q: k + ' ' + TIMES + ' 4', a: fmt(k * 4) }; };
  G.x9 = function () { var n = ri(12, 49); return { q: n + ' ' + TIMES + ' 9', a: fmt(n * 9) }; };
  G.x31 = function () { var n, m; do { n = ri(102, 899); m = ri(3, 9); } while (n % 10 === 0); return { q: n + ' ' + TIMES + ' ' + m, a: fmt(n * m) }; };
  G.x25 = function () { var n = R() < 0.6 ? 4 * ri(2, 12) : ri(5, 39); return { q: n + ' ' + TIMES + ' 25', a: fmt(n * 25) }; };
  G.round = function () { var place = pick([10, 100, 1000]), n; do { n = ri(1001, 9999); } while (n % place === 0 || (place >= 100 && n % 10 === 0)); return { q: 'Round ' + fmt(n) + ' to nearest ' + fmt(place), a: fmt(Math.round(n / place) * place) }; };
  G.est = function () {
    if (R() < 0.5) { var a = ri(110, 899), b = ri(110, 899), c = ri(110, 899), r = function (x) { return Math.round(x / 100) * 100; }; return { q: 'About: ' + a + ' + ' + b + ' + ' + c, a: 'about ' + fmt(r(a) + r(b) + r(c)) }; }
    var x, m; do { x = ri(21, 98); m = ri(3, 9); } while (x % 10 === 0 || x % 10 === 5); var rr = Math.round(x / 10) * 10; return { q: 'About: ' + x + ' ' + TIMES + ' ' + m, a: 'about ' + fmt(rr * m) + ' (exact ' + fmt(x * m) + ')' };
  };
  G.checkAdd = function () { var a = ri(123, 899), b = ri(123, 899), s = a + b, wrong = R() < 0.5, shown = wrong ? s + pick([10, -10, 100, -100, 1, -1]) : s; return { q: 'Check: ' + a + ' + ' + b + ' = ' + fmt(shown) + '?', a: wrong ? 'Wrong, it is ' + fmt(s) : 'Right' }; };
  G.checkMul = function () { var a = ri(23, 98), m = ri(3, 9), p = a * m, wrong = R() < 0.5, shown = wrong ? p + pick([10, -10, 100, 1, -1]) : p; return { q: 'Check: ' + a + ' ' + TIMES + ' ' + m + ' = ' + fmt(shown) + '?', a: wrong ? 'Wrong, it is ' + fmt(p) : 'Right' }; };
  function divGen(lo, hi, qlo, qhi) { var d, q, r, n; do { d = ri(3, 9); q = ri(qlo, qhi); r = ri(0, d - 1); n = d * q + r; } while (n > hi || n < lo); return { q: n + ' ' + DIV + ' ' + d, a: r ? fmt(q) + ' R' + r : fmt(q) }; }
  G.div21 = function () { return divGen(20, 99, 4, 19); };
  G.div31 = function () { return divGen(100, 999, 21, 199); };
  G.divRule = function () { var n; if (R() < 0.8) { var d = pick([2, 3, 5, 9, 10, 6, 18, 15, 45]); do { n = d * ri(Math.ceil(102 / d), Math.floor(998 / d)); } while (n < 102 || n > 998); } else n = ri(102, 998);
    var ds = [2, 3, 5, 9, 10].filter(function (x) { return n % x === 0; }); return { q: n + ': which of 2, 3, 5, 9, 10?', a: ds.length ? ds.join(', ') : 'none' }; };
  G.div54 = function () { if (R() < 0.5) { var n = 5 * ri(9, 79); return { q: n + ' ' + DIV + ' 5', a: fmt(n / 5) }; } var k = 4 * ri(12, 99); return { q: k + ' ' + DIV + ' 4', a: fmt(k / 4) }; };
  G.div5dec = function () { var n; do { n = ri(21, 299); } while (n % 5 === 0); return { q: n + ' ' + DIV + ' 5', a: String(n / 5) }; };
  G.fracDec = function () { var f = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 10], [3, 10], [7, 10], [1, 20], [3, 20], [1, 25]]); return { q: f[0] + '/' + f[1] + ' as a decimal', a: String(+(f[0] / f[1]).toFixed(4)) }; };
  G.percent = function () { var p = pick([10, 50, 25, 20, 75, 5]), base; if (p === 10) base = 10 * ri(3, 90); else if (p === 5) base = 20 * ri(2, 45); else if (p === 50) base = 2 * ri(12, 99); else if (p === 25 || p === 75) base = 4 * ri(5, 40); else base = 5 * ri(4, 40); return { q: p + '% of ' + base, a: fmt(base * p / 100) }; };
  G.sevenths = function () { if (R() < 0.5) return G.div5dec(); var k = ri(1, 6), digs = '142857142857', start = { 1: 0, 2: 2, 3: 1, 4: 4, 5: 5, 6: 3 }[k]; return { q: k + '/7 as a decimal (6 digits)', a: '0.' + digs.slice(start, start + 6) + '...' }; };
  G.sq2a = function () { var n; do { n = ri(11, 29); } while (n % 10 === 0 || n % 10 === 5); return { q: n + ' ' + TIMES + ' ' + n, a: fmt(n * n) }; };
  G.sq2b = function () { var n; do { n = ri(31, 59); } while (n % 10 === 0 || n % 10 === 5); return { q: n + ' ' + TIMES + ' ' + n, a: fmt(n * n) }; };
  G.sq2c = function () { var n; do { n = ri(61, 99); } while (n % 10 === 0 || n % 10 === 5); return { q: n + ' ' + TIMES + ' ' + n, a: fmt(n * n) }; };
  G.x22teen = function () { var a, b; do { a = ri(13, 79); b = ri(11, 19); } while (a % 10 === 0); return { q: a + ' ' + TIMES + ' ' + b, a: fmt(a * b) }; };
  G.x22add = function () { var a; do { a = ri(23, 89); } while (a % 10 === 0); var b = pick([21, 31, 41, 12, 22, 32, 13, 23, 51, 61, 71, 81]); return { q: a + ' ' + TIMES + ' ' + b, a: fmt(a * b) }; };
  G.x22fact = function () { var p = pick([[35, 16], [45, 18], [25, 36], [15, 28], [24, 15], [32, 25], [48, 25], [14, 35], [16, 45], [12, 75], [18, 35], [22, 45], [44, 25], [26, 15], [36, 15], [28, 25], [42, 15], [64, 25], [56, 25], [34, 15], [27, 14], [33, 12], [45, 14], [55, 16], [65, 12]]); return { q: p[0] + ' ' + TIMES + ' ' + p[1], a: fmt(p[0] * p[1]) }; };
  G.cal = function () { var m = ri(0, 11), dim = new Date(2027, m + 1, 0).getDate(), d = ri(1, dim); return { q: MON[m] + ' ' + d + ', 2027', a: DAYN[new Date(2027, m, d).getDay()] }; };
  var REVIEW_POOL = ['add22', 'add33', 'sub22', 'sub33', 'comp100', 'comp1000', 'x11carry', 'sq5', 'sameTens', 'x21', 'x31', 'x25', 'checkAdd', 'checkMul', 'divRule', 'div31', 'div54', 'fracDec', 'percent', 'sq2b', 'x22teen', 'x22add', 'cal'];
  G.REVIEW = function () { return G[pick(REVIEW_POOL)](); };
  var HINT = { overshoot: 'overshoot', x21: 'x21', x22fact: 'x22fact', x22add: 'x22add', div21: 'div21', div31: 'div31', sevenths: 'div5dec', div5dec: 'div5dec' };
  function hint(spell) { return HINT[spell] || null; }
  function more(spell, n) {
    var g = G[spell] || G.REVIEW, out = [], seen = {}, tries = 0;
    while (out.length < (n || 5) && tries < 400) { tries++; var p = g(); if (seen[p.q]) continue;
      var e = (typeof ZyExplain !== 'undefined') ? ZyExplain.explain(p.q, hint(spell)) : null;
      if (e && e.value !== p.a) continue; // both methods must agree
      seen[p.q] = 1; out.push(p); }
    return out;
  }
  function chain(steps, level, maxV) {
    maxV = maxV || (level === 1 ? 100 : level === 2 ? 150 : 200);
    var v = ri(3, 12), start = v, ops = [], trail = [v];
    function inverse(a, b) { return b && ((a[0] === 'add' && b[0] === 'sub' && a[1] === b[1]) || (a[0] === 'sub' && b[0] === 'add' && a[1] === b[1]) || (a[0] === 'mul' && b[0] === 'div' && a[1] === b[1]) || (a[0] === 'div' && b[0] === 'mul' && a[1] === b[1]) || (a[0] === 'double' && b[0] === 'half') || (a[0] === 'half' && b[0] === 'double')); }
    for (var i = 0; i < steps; i++) {
      var c = [], kMax = level === 1 ? 12 : level === 2 ? 25 : 40, addK = ri(2, kMax), subK = ri(2, kMax);
      if (v + addK <= maxV) c.push(['add', addK]); if (v - subK >= 2) c.push(['sub', subK]);
      if (v * 2 <= maxV) c.push(['double']); if (v % 2 === 0 && v >= 4) c.push(['half']);
      (level === 1 ? [3, 4, 5] : [3, 4, 5, 6, 7, 8, 9]).forEach(function (m) { if (v * m <= maxV) c.push(['mul', m]); if (v % m === 0 && v / m >= 2) c.push(['div', m]); });
      var prev = ops[ops.length - 1], ch, t = 0; do { ch = pick(c); t++; } while (t < 30 && prev && (ch[0] === prev[0] || inverse(ch, prev)));
      if (ch[0] === 'add') v += ch[1]; else if (ch[0] === 'sub') v -= ch[1]; else if (ch[0] === 'double') v *= 2; else if (ch[0] === 'half') v /= 2; else if (ch[0] === 'mul') v *= ch[1]; else v /= ch[1];
      ops.push(ch); trail.push(v);
    }
    var txt = ops.map(function (o) { return { add: '+ ' + o[1], sub: MIN + ' ' + o[1], double: 'double it', half: 'half it', mul: TIMES + ' ' + o[1], div: DIV + ' ' + o[1] }[o[0]]; });
    return { start: start, steps: txt, trail: trail };
  }
  return { more: more, chain: chain, hint: hint, has: function (s) { return !!G[s]; } };
})();
if (typeof module !== 'undefined') module.exports = ZyGen;
