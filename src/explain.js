/* Zy Teach: step-by-step "show the spell" explainer.
   explain(question, hint) -> { method, steps: [..], value }
   value is formatted exactly like the Spellbook answer keys. */
var ZyExplain = (function () {
  var MIN = '\u2212', TIMES = '\u00d7', DIV = '\u00f7';
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var CODES = [4, 0, 0, 3, 5, 1, 3, 6, 2, 4, 0, 2]; // 2027 month codes

  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function num(s) { return Number(String(s).replace(/[,$\s]/g, '')); }
  function money(c) { return '$' + (c / 100).toFixed(2); }
  function digits(n) { return String(n).split('').map(Number); }
  function dsum(n) { return digits(n).reduce(function (a, b) { return a + b; }, 0); }
  function root(n) { var r = n % 9; return r; } // casting out nines: 9 counts as 0
  function rootTrail(n) { // '6 + 7 + 3 = 16 → 1 + 6 = 7'
    var parts = [], cur = n;
    while (cur >= 10) { var ds = digits(cur), s = ds.reduce(function (a, b) { return a + b; }, 0); parts.push(ds.join(' + ') + ' = ' + s); cur = s; }
    var r = cur === 9 ? 0 : cur;
    return (parts.length ? parts.join(' → ') : String(n)) + (cur === 9 ? ' → 9 counts as 0' : '') + (parts.length || cur === 9 ? '' : '') + '|' + r;
  }
  function places(n) { // [ [value, placeName], ... ] largest first, zeros skipped
    var d = digits(n), out = [];
    for (var i = 0; i < d.length; i++) { var p = Math.pow(10, d.length - 1 - i); if (d[i]) out.push(d[i] * p); }
    return out;
  }
  function times10note(a, round) { // "20 x 26 = 520 (2 x 26 = 52, add a 0)"
    var z = String(round).match(/0+$/)[0].length, lead = round / Math.pow(10, z);
    return fmt(round) + ' ' + TIMES + ' ' + fmt(a) + ' = ' + fmt(round * a) + '  (' + lead + ' ' + TIMES + ' ' + fmt(a) + ' = ' + fmt(lead * a) + ', add ' + (z === 1 ? 'a 0' : z + ' zeros') + ')';
  }
  function R(method, steps, value) { return { method: method, steps: steps, value: value }; }

  // ---------- addition / subtraction ----------
  function add(a, b) {
    if (b < 10) return R('Fact', [], fmt(a + b));
    var run = a, steps = [];
    places(b).forEach(function (p) { steps.push(fmt(run) + ' + ' + fmt(p) + ' = ' + fmt(run + p)); run += p; });
    return R('Left to right', steps, fmt(a + b));
  }
  function complement100(b) {
    var t = Math.floor(b / 10), o = b % 10;
    return R('Complements to 100', [
      'Tens: ' + t + ' needs ' + (9 - t) + ' to make 9',
      'Ones: ' + o + ' needs ' + (10 - o) + ' to make 10',
      'So 100 ' + MIN + ' ' + b + ' = ' + (100 - b)
    ], fmt(100 - b));
  }
  function complement1000(b) {
    var d = digits(b);
    return R('Complements to 1000', [
      'First digit: ' + d[0] + ' needs ' + (9 - d[0]) + ' to make 9',
      'Second digit: ' + d[1] + ' needs ' + (9 - d[1]) + ' to make 9',
      'Last digit: ' + d[2] + ' needs ' + (10 - d[2]) + ' to make 10',
      'So 1000 ' + MIN + ' ' + b + ' = ' + fmt(1000 - b)
    ], fmt(1000 - b));
  }
  function change(c) { // cents, from $10.00
    var dol = Math.floor(c / 100), dim = Math.floor(c / 10) % 10, pen = c % 10;
    return R('Making change', [
      'Dollars: ' + dol + ' needs ' + (9 - dol) + ' to make 9',
      'Dimes: ' + dim + ' needs ' + (9 - dim) + ' to make 9',
      'Pennies: ' + pen + ' needs ' + (10 - pen) + ' to make 10',
      'So the change is ' + money(1000 - c)
    ], money(1000 - c));
  }
  function sub(a, b, hint) {
    if (a === 100 && b >= 10 && b < 100) return complement100(b);
    if (a === 1000 && b >= 100 && b < 1000 && b % 10) return complement1000(b);
    if (b < 10) return R('Fact', [], fmt(a - b));
    var o = b % 10;
    if (b < 100 && (hint === 'overshoot' || o >= 7)) {
      var up = b + (10 - o);
      return R('Overshoot and give back', [
        b + ' is close to ' + up + ', so take away ' + up + ': ' + fmt(a) + ' ' + MIN + ' ' + up + ' = ' + fmt(a - up),
        'You took ' + (10 - o) + ' too many, so give ' + (10 - o) + ' back: ' + fmt(a - up) + ' + ' + (10 - o) + ' = ' + fmt(a - b)
      ], fmt(a - b));
    }
    var run = a, steps = [];
    places(b).forEach(function (p) { steps.push(fmt(run) + ' ' + MIN + ' ' + fmt(p) + ' = ' + fmt(run - p)); run -= p; });
    if (b >= 100 && b % 100 >= 60) {
      var h = Math.ceil(b / 100) * 100;
      steps.push('Pro move: ' + fmt(a) + ' ' + MIN + ' ' + fmt(h) + ' = ' + fmt(a - h) + ', then give back ' + (h - b) + ': ' + fmt(a - b));
    }
    return R('Left to right', steps, fmt(a - b));
  }

  // ---------- multiplication ----------
  function factPair(a, b) { return a <= 12 && b <= 12; }
  function x11(n) {
    var t = Math.floor(n / 10), o = n % 10, s = t + o;
    if (s < 10) return R('The 11s trick', ['Split the digits: ' + t + ' _ ' + o, 'Add them: ' + t + ' + ' + o + ' = ' + s + ', put it in the middle', 'Answer: ' + fmt(n * 11)], fmt(n * 11));
    return R('The 11s trick (with a carry)', [
      'Split the digits: ' + t + ' _ ' + o,
      'Add them: ' + t + ' + ' + o + ' = ' + s + ', so ' + (s % 10) + ' goes in the middle and 1 carries',
      'Front digit: ' + t + ' + 1 = ' + (t + 1),
      'Answer: ' + fmt(n * 11)
    ], fmt(n * 11));
  }
  function sq5(n) {
    var d = Math.floor(n / 10);
    return R('Squares ending in 5', ['First digit ' + d + ' times the next number up (' + (d + 1) + '): ' + d + ' ' + TIMES + ' ' + (d + 1) + ' = ' + d * (d + 1), 'Stick 25 on the end: ' + fmt(n * n)], fmt(n * n));
  }
  function square(n) {
    var o = n % 10, d = o <= 5 ? o : 10 - o, lo = n - d, hi = n + d;
    var round = lo % 10 === 0 ? lo : hi, other = round === lo ? hi : lo;
    return R('Squaring: up and down', [
      'Go ' + (round === lo ? 'down' : 'up') + ' ' + d + ' to ' + round + ' and ' + (round === lo ? 'up' : 'down') + ' ' + d + ' to ' + other,
      times10note(other, round),
      d + ' ' + TIMES + ' ' + d + ' = ' + d * d,
      fmt(round * other) + ' + ' + d * d + ' = ' + fmt(n * n)
    ], fmt(n * n));
  }
  function sameTens(a, b) {
    var t = Math.floor(a / 10), p = (a % 10) * (b % 10);
    return R('Same tens, ones make 10', [
      'Tens digit ' + t + ' times the next number up (' + (t + 1) + '): ' + t + ' ' + TIMES + ' ' + (t + 1) + ' = ' + t * (t + 1),
      'Ones: ' + (a % 10) + ' ' + TIMES + ' ' + (b % 10) + ' = ' + (p < 10 ? '0' + p : p) + ' (always 2 digits)',
      'Put them together: ' + fmt(a * b)
    ], fmt(a * b));
  }
  function by1(a, m, hint) { // a is 2 or 3 digits, m one digit
    if (a < 100 && m === 5 && hint !== 'x21') {
      if (a % 2 === 0) return R('Times 5: half, then times 10', ['Half of ' + a + ' = ' + a / 2, a / 2 + ' ' + TIMES + ' 10 = ' + fmt(a * 5)], fmt(a * 5));
      return R('Times 5: times 10, then half', [a + ' ' + TIMES + ' 10 = ' + a * 10 + ' (odd number, so do times 10 first)', 'Half of ' + a * 10 + ' = ' + fmt(a * 5)], fmt(a * 5));
    }
    if (a < 100 && m === 4 && hint !== 'x21') return R('Times 4: double, double', ['Double ' + a + ' = ' + 2 * a, 'Double ' + 2 * a + ' = ' + fmt(4 * a)], fmt(4 * a));
    if (a < 100 && m === 9 && hint !== 'x21') return R('Times 9: times 10, take one away', [a + ' ' + TIMES + ' 10 = ' + a * 10, fmt(a * 10) + ' ' + MIN + ' ' + a + ' = ' + fmt(a * 9)], fmt(a * 9));
    var run = 0, steps = [];
    places(a).forEach(function (p, i) {
      var part = p * m; run += part;
      steps.push(fmt(p) + ' ' + TIMES + ' ' + m + ' = ' + fmt(part) + (i ? '  (total ' + fmt(run) + ')' : ''));
    });
    return R('Left to right', steps, fmt(a * m));
  }
  function x25(a) {
    if (a % 4 === 0) return R('Times 25: divide by 4, times 100', [a + ' ' + DIV + ' 4 = ' + a / 4, a / 4 + ' ' + TIMES + ' 100 = ' + fmt(a * 25)], fmt(a * 25));
    var q = Math.floor(a / 4) * 4, r = a - q;
    return R('Times 25: think quarters', [
      a + ' quarters: ' + q + ' quarters make ' + q / 4 + ' dollars, so ' + q + ' ' + TIMES + ' 25 = ' + fmt(q * 25),
      r + ' more ' + (r === 1 ? 'quarter' : 'quarters') + ' = ' + r * 25,
      fmt(q * 25) + ' + ' + r * 25 + ' = ' + fmt(a * 25)
    ], fmt(a * 25));
  }
  function teen(a, b) { // b is a teen
    return R('Times a teen: times 10, add the rest', [
      a + ' ' + TIMES + ' 10 = ' + fmt(a * 10),
      a + ' ' + TIMES + ' ' + (b - 10) + ' = ' + fmt(a * (b - 10)),
      fmt(a * 10) + ' + ' + fmt(a * (b - 10)) + ' = ' + fmt(a * b)
    ], fmt(a * b));
  }
  function addMethod(a, b) { // split b into tens and ones
    var t = Math.floor(b / 10) * 10, o = b % 10, steps = [times10note(a, t)];
    if (o) { steps.push(a + ' ' + TIMES + ' ' + o + ' = ' + fmt(a * o)); steps.push(fmt(a * t) + ' + ' + fmt(a * o) + ' = ' + fmt(a * b)); }
    return R('Addition method: split and add', steps, fmt(a * b));
  }
  function factorMethod(a, b) {
    var best = null;
    function consider(x, y) { // factor y = f * g, compute x*f first
      for (var f = 2; f <= 9; f++) {
        if (y % f) continue; var g = y / f; if (g < 2 || g > 12) continue;
        var first = x * f, score = (first % 10 === 0 ? 0 : first % 5 === 0 ? 1 : 2) * 100 + digits(first).filter(Boolean).length;
        if (!best || score < best.score) best = { score: score, x: x, y: y, f: f, g: g };
      }
    }
    consider(a, b); consider(b, a);
    if (!best) return addMethod(a, b);
    var first = best.x * best.f;
    return R('Factoring method', [
      'Break ' + best.y + ' into ' + best.f + ' ' + TIMES + ' ' + best.g,
      best.x + ' ' + TIMES + ' ' + best.f + ' = ' + fmt(first),
      fmt(first) + ' ' + TIMES + ' ' + best.g + ' = ' + fmt(first * best.g)
    ], fmt(a * b));
  }
  function mul(a, b, hint) {
    if (factPair(a, b)) return R('Times table fact', ['Know it cold: ' + a + ' ' + TIMES + ' ' + b + ' = ' + a * b], fmt(a * b));
    if (b === 11 && a >= 10 && a < 100) return x11(a);
    if (a === b && a % 10 === 5 && a < 100) return sq5(a);
    if (a === b && a < 100) return square(a);
    if (a < 100 && b < 100 && a >= 10 && b >= 10 && Math.floor(a / 10) === Math.floor(b / 10) && (a % 10) + (b % 10) === 10) return sameTens(a, b);
    if (b === 25) return x25(a);
    if (b < 10) return by1(a, b, hint);
    if (a < 10) return by1(b, a, hint);
    if (hint === 'x22fact') return factorMethod(a, b);
    if (hint === 'x22add') return addMethod(a, b);
    if (b >= 12 && b <= 19) return teen(a, b);
    if (a >= 12 && a <= 19 && hint !== 'x22add') return teen(b, a);
    return addMethod(a, b);
  }

  // ---------- division ----------
  function shortDiv(n, d) {
    var ds = digits(n), steps = [], i = 0, cur = ds[0], q = '';
    if (cur < d && ds.length > 1) { cur = cur * 10 + ds[1]; i = 1; }
    while (true) {
      var qd = Math.floor(cur / d), r = cur - qd * d; q += String(qd);
      steps.push(d + ' into ' + cur + ' goes ' + qd + (r ? ', ' + r + ' left over' : ', nothing left'));
      i++; if (i >= ds.length) { var Q = Number(q); steps.push('Answer: ' + (r ? Q + ' R' + r : Q)); return R('Divide left to right', steps, r ? Q + ' R' + r : String(Q)); }
      cur = r * 10 + ds[i];
    }
  }
  function div(n, d, hint) {
    var q = n / d;
    if (n % d === 0 && d <= 12 && q <= 12) return R('Times table fact', ['Think: ' + d + ' ' + TIMES + ' ' + q + ' = ' + n], String(q));
    if (hint === 'div21' || hint === 'div31') return shortDiv(n, d);
    if (d === 2 && n % 2 === 0) {
      var T = Math.floor(n / 10) * 10, O = n % 10, steps = ['Half of ' + fmt(T) + ' = ' + fmt(T / 2)];
      if (O) { steps.push('Half of ' + O + ' = ' + O / 2); steps.push(fmt(T / 2) + ' + ' + O / 2 + ' = ' + fmt(n / 2)); }
      return R('Halving left to right', steps, fmt(n / 2));
    }
    if (d === 5 && (n % 5 === 0 || hint === 'div5dec')) {
      var v = n * 2 / 10;
      return R('Divide by 5: double, then divide by 10', ['Double ' + fmt(n) + ' = ' + fmt(2 * n), fmt(2 * n) + ' ' + DIV + ' 10 = ' + String(v)], String(v));
    }
    if (d === 4 && n % 4 === 0) return R('Divide by 4: half, then half again', ['Half of ' + fmt(n) + ' = ' + fmt(n / 2), 'Half of ' + fmt(n / 2) + ' = ' + fmt(n / 4)], fmt(n / 4));
    return shortDiv(n, d);
  }

  // ---------- fractions, percents ----------
  var UNIT = {
    2: ['1/2 is half a dollar: 0.5', 0.5], 4: ['1/4 is a quarter: 0.25', 0.25], 5: ['1/5 is 20 cents: 0.2', 0.2],
    8: ['1/8 is half of a quarter: 0.125', 0.125], 10: ['1/10 is a dime: 0.1', 0.1], 20: ['1/20 is a nickel: 0.05', 0.05], 25: ['1/25 is 4 cents: 0.04', 0.04]
  };
  function fracDec(a, b, plain) {
    if (b === 7) {
      var circle = '142857', start = { 1: 0, 2: 2, 3: 1, 4: 4, 5: 5, 6: 3 }[a], ds = circle.slice(start) + circle.slice(0, start);
      var smallest = ['1', '2', '4', '5', '7', '8'][a - 1];
      return R('The 7ths circle', ['1/7 = 0.142857... and the six digits go around in a circle', a + '/7 starts at the ' + ['1st', '2nd', '3rd', '4th', '5th', '6th'][a - 1] + ' smallest digit (1, 2, 4, 5, 7, 8): ' + smallest, 'Go around from ' + smallest + ': 0.' + ds + '...'], '0.' + ds + '...');
    }
    var u = UNIT[b], v = +(a / b).toFixed(4), val = plain ? String(a / b) : String(v);
    if (!u) return R('Divide', [a + ' ' + DIV + ' ' + b + ' = ' + val], val);
    var steps = [u[0]];
    if (a > 1) steps.push(a + ' ' + TIMES + ' ' + u[1] + ' = ' + val);
    return R('Fractions as money', steps, val);
  }
  function percent(p, n) {
    var v = n * p / 100, ten = n / 10, steps;
    if (p === 10) steps = ['10% means divide by 10: ' + fmt(n) + ' ' + DIV + ' 10 = ' + fmt(v)];
    else if (p === 50) steps = ['50% means half: half of ' + fmt(n) + ' = ' + fmt(v)];
    else if (p === 25) steps = ['25% means half of half', 'Half of ' + fmt(n) + ' = ' + fmt(n / 2), 'Half of ' + fmt(n / 2) + ' = ' + fmt(v)];
    else if (p === 75) steps = ['75% is three quarters', 'One quarter (half of half) = ' + fmt(n / 4), '3 ' + TIMES + ' ' + fmt(n / 4) + ' = ' + fmt(v)];
    else if (p === 20) steps = ['20% is double 10%', '10% of ' + fmt(n) + ' = ' + fmt(ten), 'Double ' + fmt(ten) + ' = ' + fmt(v)];
    else if (p === 5) steps = ['5% is half of 10%', '10% of ' + fmt(n) + ' = ' + fmt(ten), 'Half of ' + fmt(ten) + ' = ' + fmt(v)];
    else steps = [p + '% of ' + n + ' = ' + v];
    return R('Percents', steps, fmt(v));
  }

  // ---------- the rest ----------
  function divisibility(n) {
    var last = n % 10, s = dsum(n), yes = [2, 3, 5, 9, 10].filter(function (d) { return n % d === 0; });
    return R('Divisibility detective', [
      'Last digit ' + last + ': ' + (last % 2 === 0 ? 'even, so 2 works' : 'odd, so not 2') + (last === 0 ? '; ends in 0, so 5 and 10 work' : last === 5 ? '; ends in 5, so 5 works (not 10)' : '; not 0 or 5, so not 5 or 10'),
      'Digit sum ' + digits(n).join(' + ') + ' = ' + s + ': ' + (s % 9 === 0 ? 'in the 9s table, so 3 and 9 work' : s % 3 === 0 ? 'in the 3s table, so 3 works (not 9)' : 'not in the 3s table, so not 3 or 9'),
      'Answer: ' + (yes.length ? yes.join(', ') : 'none')
    ], yes.length ? yes.join(', ') : 'none');
  }
  function round(n, place) {
    var name = place === 10 ? 'ones' : place === 100 ? 'tens' : 'hundreds';
    var look = Math.floor(n / (place / 10)) % 10, r = Math.round(n / place) * place;
    return R('Rounding', ['Look one place to the right, at the ' + name + ' digit: ' + look, look >= 5 ? '5 or more, so round up' : '4 or less, so it stays', 'Answer: ' + fmt(r)], fmt(r));
  }
  function aboutSum(xs) {
    var r = xs.map(function (x) { return Math.round(x / 100) * 100; }), s = r.reduce(function (a, b) { return a + b; }, 0);
    return R('Guesstimate: round first', ['Round each to the nearest hundred: ' + xs.map(function (x, i) { return x + ' \u2192 ' + r[i]; }).join(', '), r.join(' + ') + ' = ' + fmt(s)], 'about ' + fmt(s));
  }
  function aboutProd(a, m) {
    var r = Math.round(a / 10) * 10;
    return R('Guesstimate: round first', ['Round ' + a + ' to the nearest ten: ' + r, r + ' ' + TIMES + ' ' + m + ' = ' + fmt(r * m), 'Exact answer (bonus): ' + fmt(a * m)], 'about ' + fmt(r * m) + ' (exact ' + fmt(a * m) + ')');
  }
  function check(a, op, b, shown) {
    function rt(n) { var t = rootTrail(n).split('|'); return { txt: t[0], r: Number(t[1]) }; }
    var A = rt(a), B = rt(b), comb = op === '+' ? A.r + B.r : A.r * B.r, C = rt(comb), S = rt(shown), real = op === '+' ? a + b : a * b;
    var ok = C.r === S.r;
    var steps = [
      fmt(a) + ': ' + A.txt + '  (keeps ' + A.r + ')',
      fmt(b) + ': ' + B.txt + '  (keeps ' + B.r + ')',
      (op === '+' ? A.r + ' + ' + B.r : A.r + ' ' + TIMES + ' ' + B.r) + ' = ' + comb + (comb >= 10 || comb === 9 ? ': ' + C.txt : '') + '  (keeps ' + C.r + ')',
      'The answer ' + fmt(shown) + ': ' + S.txt + '  (keeps ' + S.r + ')',
      ok ? C.r + ' and ' + S.r + ' match, so it checks out: Right' : C.r + ' and ' + S.r + ' do not match, so it is wrong. Real answer: ' + fmt(real)
    ];
    return R('Digit-sum check', steps, ok ? 'Right' : 'Wrong, it is ' + fmt(real));
  }
  function calendar(month, day) {
    var m = MONTHS.indexOf(month), code = CODES[m], s = code + day, r = s % 7;
    return R('Calendar trick (2027)', [month + ' code = ' + code, code + ' + ' + day + ' = ' + s, s >= 7 ? 'Take away 7s: ' + r : 'Less than 7, keep ' + r, r + ' = ' + DAYS[r] + ' (0 Sun, 1 Mon, 2 Tue, 3 Wed, 4 Thu, 5 Fri, 6 Sat)'], DAYS[r]);
  }
  function double(n) {
    var T = Math.floor(n / 10) * 10, O = n % 10;
    if (!O) return R('Doubling', ['Double ' + n + ' = ' + 2 * n], fmt(2 * n));
    return R('Doubling left to right', ['Double ' + T + ' = ' + 2 * T, 'Double ' + O + ' = ' + 2 * O, 2 * T + ' + ' + 2 * O + ' = ' + fmt(2 * n)], fmt(2 * n));
  }

  function explain(q, hint) {
    var s = String(q).replace(/\u2212/g, '-').replace(/\u00d7/g, '*').replace(/\u00f7/g, '/').replace(/\s+/g, ' ').trim(), m;
    if ((m = s.match(/^([\d,]+): which of 2, 3, 5, 9, 10\?$/)) || (m = s.match(/^Which of 2, 3, 5, 9, 10 go into ([\d,]+)\?$/))) return divisibility(num(m[1]));
    if ((m = s.match(/^Round ([\d,]+) to (?:the )?nearest (10|100|1,000|ten|hundred|thousand)$/))) return round(num(m[1]), { '10': 10, '100': 100, '1,000': 1000, ten: 10, hundred: 100, thousand: 1000 }[m[2]]);
    if ((m = s.match(/^About: (\d+) \+ (\d+) \+ (\d+)$/))) return aboutSum([+m[1], +m[2], +m[3]]);
    if ((m = s.match(/^About: (\d+) \* (\d+)$/))) return aboutProd(+m[1], +m[2]);
    if ((m = s.match(/^Check: ([\d,]+) ([+*]) ([\d,]+) = ([\d,]+)\?$/))) return check(num(m[1]), m[2], num(m[3]), num(m[4]));
    if ((m = s.match(/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d+), 2027$/))) return calendar(m[1], +m[2]);
    if ((m = s.match(/^(\d+)\/(\d+) as a decimal/))) return fracDec(+m[1], +m[2], false);
    if ((m = s.match(/^(\d+)\/(\d+) = 0\.\?$/))) return fracDec(+m[1], +m[2], true);
    if ((m = s.match(/^(\d+)% of ([\d,]+)$/))) return percent(+m[1], num(m[2]));
    if ((m = s.match(/^double (\d+)$/))) return double(+m[1]);
    if ((m = s.match(/^half of (\d+)$/))) return div(+m[1], 2, hint);
    if ((m = s.match(/^(\d+) \+ \? = 100$/))) return complement100(+m[1]);
    if ((m = s.match(/^\$10\.00 - \$(\d+)\.(\d\d)$/))) return change(+m[1] * 100 + +m[2]);
    if ((m = s.match(/^([\d,]+) \/ (\d+)$/))) return div(num(m[1]), +m[2], hint);
    if ((m = s.match(/^([\d,]+) \+ ([\d,]+)$/))) return add(num(m[1]), num(m[2]));
    if ((m = s.match(/^([\d,]+) - ([\d,]+)$/))) return sub(num(m[1]), num(m[2]), hint);
    if ((m = s.match(/^([\d,]+) \* ([\d,]+)$/))) return mul(num(m[1]), num(m[2]), hint);
    return R('Unknown', [], '');
  }
  return { explain: explain, fmt: fmt };
})();
if (typeof module !== 'undefined') module.exports = ZyExplain;
