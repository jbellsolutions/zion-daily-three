/* Dad's notes for every mental math spell. what = the move, why = why it works,
   teach = what to say/do, mistakes = what goes wrong + the fix, gotIt = the 3-step explain-back. */
var ZySpells = {
  add22: {
    name: "Left-to-right addition",
    what: "Add the big parts first: keep the first number, add the tens, then add the ones. Only one number (the running total) lives in your head.",
    why: "Paper math goes right to left because of carrying. Your brain hears numbers big part first ('forty-seven'), so left to right means you never hold a stack of carries, just one running total, and you can start saying the answer early. This is Benjamin's number one rule.",
    teach: ["Model one out loud: '47 + 35. Keep 47. Add 30: 77. Add 5: 82.'", "Problems 1 to 4: he says every step out loud. 5 to 8: he can go silent.", "HOLD IT: the running total sits on his thumb. When it changes, he updates the thumb."],
    mistakes: ["Adding the ones first (school habit). Praise the answer, then: 'Now the spell way, tens first.'", "Losing the running total. Slow down: say it, put it on the thumb, then do the next step.", "Crossing 100 (55 + 50 = 105) feels scary. Name it: 'Going over 100 is fine, keep going.'"],
    gotIt: ["Keep the first number", "Add the tens", "Add the ones"]
  },
  add32: {
    name: "Left-to-right addition, bigger numbers",
    what: "Same spell with a 3-digit first number: keep it, add the tens of the second number, then its ones.",
    why: "Nothing new mathematically. The challenge is holding a 3-digit running total, which is exactly what HOLD IT trains.",
    teach: ["'268 + 47. Keep 268. Add 40: 308. Add 7: 315.'", "When the tens push past a hundred (268 + 40), think in tens: 26 tens + 4 tens = 30 tens = 300, plus the 8."],
    mistakes: ["Dropping the hundreds when the tens cross over (saying 208 instead of 308). Fix: say the whole running total out loud every time."],
    gotIt: ["Keep the big number", "Add the tens", "Add the ones"]
  },
  sub22: {
    name: "Left-to-right subtraction",
    what: "Start with the big number, take away the tens, then take away the ones.",
    why: "Same idea as adding: one running number, biggest parts first. No borrowing on paper; the second step just counts back.",
    teach: ["'86 \u2212 25: take away 20, 66. Take away 5, 61.'", "When the ones are bigger (72 \u2212 54 \u2192 22 \u2212 4), count back in two hops: 22 back 2 is 20, back 2 more is 18."],
    mistakes: ["Trying to borrow like on paper. Redirect: 'Tens first, then hop back the ones.'", "Hopping the wrong way. Ask: 'Should the number get bigger or smaller?'"],
    gotIt: ["Start with the big number", "Take away the tens", "Take away the ones"]
  },
  overshoot: {
    name: "Overshoot and give back",
    what: "If the number you are taking away ends in 7, 8 or 9, take away the next round number, then give the extra back.",
    why: "Taking away 30 is easy. 29 is 30 minus 1, so taking 30 removes one too many: add it back. Benjamin uses this 'too much, then fix it' idea all over the book (complements, multiplying near 100).",
    teach: ["'83 \u2212 29. 29 is almost 30. Take away 30: 53. We took 1 too many, so give it back: 54.'", "Act it out with coins: take away 3 dimes, hand back 1 penny."],
    mistakes: ["Giving back in the wrong direction (subtracting the extra again). Ask: 'Did we take too many or too few? Too many, so we give some BACK.'"],
    gotIt: ["Round up to the next ten", "Take that away", "Give back the extra"]
  },
  comp100: {
    name: "Complements to 100",
    what: "The complement is how far a number is from 100. The tens digits add to 9 and the ones digits add to 10: 43 goes with 57.",
    why: "43 + 57: 3 + 7 makes a 10 that carries over, so the tens only need to make 9 (40 + 50 = 90, plus that 10 = 100). Benjamin uses complements for subtraction, making change and multiplying near 100.",
    teach: ["Play ping-pong: 'I say 43, you say 57.' Fast, back and forth.", "Ask why: 'Why does 4 go with 5 and not 6?' (The ones already make a ten.)"],
    mistakes: ["Making the tens add to 10 (43 \u2192 67). Check by adding: 43 + 67 = 110, too much.", "Numbers ending in 0 break the rule (40 \u2192 60). The book avoids them; if one shows up: 'Ends in 0? Then the tens make 10.'"],
    gotIt: ["Tens make 9", "Ones make 10", "Check: they add to 100"]
  },
  change: {
    name: "Making change from $10",
    what: "Change from $10: the dollars digit makes 9, the dimes digit makes 9, the pennies digit makes 10.",
    why: "$10.00 is 1000 cents, so this is complements to 1000 wearing a money costume.",
    teach: ["Play store with real coins and a $10 bill. He is the cashier.", "'$3.65: 3 needs 6, 6 needs 3, 5 needs 5. Change is $6.35.'"],
    mistakes: ["Making the dollars add to 10 ($6.35 becomes $7.35). Remind: only the last digit makes 10."],
    gotIt: ["Dollars make 9", "Dimes make 9", "Pennies make 10"]
  },
  add33: {
    name: "3-digit addition, left to right",
    what: "Hundreds, then tens, then ones, with one running total.",
    why: "Same spell, one more step. Three updates to the running total is the first real test of HOLD IT.",
    teach: ["'456 + 378: 456 + 300 = 756, + 70 = 826, + 8 = 834.'", "He says each running total out loud and taps a new finger each time."],
    mistakes: ["Crossing a hundred in the tens step (756 + 70). Think tens: 75 tens + 7 tens = 82 tens = 820, plus the 6.", "Forgetting where he is. Ask: 'What's on your thumb right now?'"],
    gotIt: ["Add the hundreds", "Add the tens", "Add the ones, saying the total each time"]
  },
  sub33: {
    name: "3-digit subtraction, left to right",
    what: "Take away hundreds, tens, then ones. Pro move: take away the next hundred up, then give back the complement.",
    why: "742 \u2212 368: subtracting 400 is easy (342), and 400 is 32 more than 368 (complements!), so give 32 back: 374. It is overshoot with hundreds.",
    teach: ["Teach the plain left-to-right way first.", "Show the pro move when the last two digits are big (60 or more): '368 is close to 400.'"],
    mistakes: ["Getting the complement wrong (400 \u2212 368 = 32). Use the 'make 9, make 10' rule on 68: 3 and 2.", "Giving back the wrong way. Same question as overshoot: too many or too few?"],
    gotIt: ["Take away hundreds, tens, ones", "Or: take away the next hundred", "Give back the complement"]
  },
  comp1000: {
    name: "Complements to 1000",
    what: "1000 minus a 3-digit number: the first two digits each make 9, the last digit makes 10.",
    why: "Same reason as 100: only the last digit makes a 10, and that ten carries all the way up.",
    teach: ["Ping-pong again: '368?' '632!'", "Tie it to money: 1000 cents is $10, so this is the change spell."],
    mistakes: ["Making the middle digit add to 10. Only the LAST digit makes 10."],
    gotIt: ["First digit makes 9", "Second digit makes 9", "Last digit makes 10"]
  },
  x11easy: {
    name: "The 11s trick",
    what: "A 2-digit number times 11: split the digits apart and put their sum in the middle. 53 \u00d7 11 = 5 (5+3) 3 = 583.",
    why: "53 \u00d7 11 = 530 + 53. Stack them: the 5 lands in the hundreds, 5 + 3 in the tens, 3 in the ones. That is why the middle digit is the sum.",
    teach: ["Show it with fingers: hold up 5 and 3 apart, the sum (8) slides into the middle.", "Race: Dad types into a calculator, Zion says it out loud. He usually wins."],
    mistakes: ["Swapping the outside digits. Keep the first digit first.", "Forgetting what goes in the middle: 'the SUM of the two digits.'"],
    gotIt: ["Split the two digits", "Add them", "Put the sum in the middle"]
  },
  x11carry: {
    name: "The 11s trick with a carry",
    what: "If the middle sum is 10 or more, keep only its ones digit in the middle and add 1 to the front digit. 78 \u00d7 11: 7 + 8 = 15, so 8 5 8.",
    why: "15 tens is a hundred and 5 tens, so the extra hundred carries to the front, exactly like regular place value.",
    teach: ["'Only one digit fits in the middle. The extra 1 jumps to the front.'", "Do 2 or 3 together: 78, 67, 95."],
    mistakes: ["Writing 7158. Fix: one digit in the middle, carry the 1."],
    gotIt: ["Split and add", "Keep the ones digit in the middle", "Carry 1 to the front"]
  },
  sq5: {
    name: "Squaring numbers that end in 5",
    what: "Multiply the first digit by the next number up, then stick 25 on the end. 35 \u00d7 35: 3 \u00d7 4 = 12, so 1225.",
    why: "(10a + 5)\u00b2 = 100a\u00b2 + 100a + 25 = 100 \u00d7 a(a + 1) + 25. So the front is always a times the next number, and the end is always 25.",
    teach: ["Run the whole family: 15 (225), 25 (625), 35 (1225) ... 95 (9025).", "Make it a show-off trick for Mom."],
    mistakes: ["Multiplying the digit by itself (3 \u00d7 3 = 9 \u2192 925). Fix: 'the NEXT number up.'"],
    gotIt: ["First digit times the next number up", "Stick 25 on the end", "Say the whole number"]
  },
  sameTens: {
    name: "Same tens, ones make 10",
    what: "Same tens digit, ones that add to 10 (43 \u00d7 47): tens digit times the next number up, then ones times ones as two digits. 20 and 21 \u2192 2021.",
    why: "(10a + b)(10a + c) with b + c = 10 equals 100a(a + 1) + bc. It is the squares-ending-in-5 trick's cousin (that is the case 5 and 5).",
    teach: ["Show 45 \u00d7 45 and 43 \u00d7 47 side by side: same front (20), different ends (25 vs 21).", "Check the rule first: same tens? ones make 10?"],
    mistakes: ["Forgetting the end is always two digits: 31 \u00d7 39 is 12 then 09, so 1209, not 129."],
    gotIt: ["Check: same tens, ones make 10", "Tens digit times the next number up", "Ones times ones, as two digits"]
  },
  x21: {
    name: "2-digit times 1-digit, left to right",
    what: "Multiply the tens, multiply the ones, add. 47 \u00d7 6 = 240 + 42 = 282.",
    why: "47 \u00d7 6 is (40 + 7) \u00d7 6. Benjamin calls this the most important mental multiplication skill: every bigger problem is built out of it.",
    teach: ["'Tens times 6: 240. Ones times 6: 42. Add: 282.'", "Weak times tables slow this down; the Lightning 10 keeps facts sharp."],
    mistakes: ["Dropping the zero (4 \u00d7 6 = 24 instead of 40 \u00d7 6 = 240). Ask: 'Is it 4 or 40?'", "Adding 240 + 42 wrong. That is just left-to-right addition again."],
    gotIt: ["Multiply the tens", "Multiply the ones", "Add them"]
  },
  x54: {
    name: "\u00d75 and \u00d74 shortcuts",
    what: "\u00d75: cut it in half, then \u00d710 (odd number: \u00d710 first, then half). \u00d74: double, then double again.",
    why: "5 is half of 10, and 4 is 2 \u00d7 2. Swapping a hard multiply for halving and doubling is pure Benjamin.",
    teach: ["'48 \u00d7 5: half is 24, so 240.' '37 \u00d7 5: 370, half is 185.'", "'37 \u00d7 4: double is 74, double again 148.'"],
    mistakes: ["Halving odd numbers gets messy. Teach the odd-number order: times 10 first, then half."],
    gotIt: ["\u00d75: half, then \u00d710", "(odd: \u00d710, then half)", "\u00d74: double, double"]
  },
  x9: {
    name: "\u00d79 shortcut",
    what: "Times 10, then take the number away once. 34 \u00d7 9 = 340 \u2212 34 = 306.",
    why: "9 is 10 minus 1, so 9 groups is 10 groups minus one group.",
    teach: ["'34 \u00d7 9: 340, take away one 34: 306.' Use left-to-right subtraction for the second step."],
    mistakes: ["Taking away 9 instead of the number. Fix: 'Take away ONE of the number, not 9.'"],
    gotIt: ["Times 10", "Take away the number once", "Say the answer"]
  },
  x31: {
    name: "3-digit times 1-digit, left to right",
    what: "Three small multiplications, biggest first, adding into one running total. 326 \u00d7 7: 2100, 2240, 2282.",
    why: "Same distributive idea: (300 + 20 + 6) \u00d7 7. Holding the total through three steps is the core of all of Benjamin's bigger work.",
    teach: ["Say every running total and put it on the thumb.", "Start with easy ones that have a 0 in them (601 \u00d7 6) to build confidence."],
    mistakes: ["Adding 2100 + 140 wrong. Slow down; that step is just addition.", "Losing the total. Ask: 'What's on your thumb?'"],
    gotIt: ["Hundreds times the number", "Tens times, add to the total", "Ones times, add to the total"]
  },
  x25: {
    name: "\u00d725 shortcut",
    what: "Divide by 4, then times 100. If it doesn't divide evenly, think quarters: 31 \u00d7 25 is 31 quarters = $7.75 = 775.",
    why: "25 is 100 \u00f7 4, just like a quarter is a dollar \u00f7 4.",
    teach: ["Use real quarters: 4 quarters make a dollar, so 32 quarters make 8 dollars, 800 cents.", "'32 \u00d7 25: 32 \u00f7 4 = 8, so 800.'"],
    mistakes: ["Forgetting the leftover quarters when it doesn't divide by 4. Count them: each one is 25 more."],
    gotIt: ["Divide by 4", "Times 100", "Leftovers are quarters (25 each)"]
  },
  round: {
    name: "Rounding",
    what: "Look one place to the right of where you are rounding. 5 or more rounds up; 4 or less stays.",
    why: "Rounding picks the closer round number. 5 is the halfway point, and the rule says halfway goes up.",
    teach: ["Use a number line: is 4,738 closer to 4,700 or 4,800?", "'Underline the place, look right, decide.'"],
    mistakes: ["Looking at the wrong digit. Fix: point to the digit just to the right of the rounding place."],
    gotIt: ["Find the place you are rounding to", "Look one place to the right", "5 or more up, 4 or less stays"]
  },
  est: {
    name: "Guesstimation",
    what: "Round first, then do the easy math. Close and fast beats exact and slow.",
    why: "Benjamin's chapter 5: in real life you usually need a good-enough answer fast, and an estimate also catches big mistakes.",
    teach: ["'About how much is 487 + 312 + 199? Round: 500 + 300 + 200 = 1,000.'", "Use real life: grocery totals, how long a drive takes."],
    mistakes: ["Trying to be exact. Remind him: the word is ABOUT."],
    gotIt: ["Round each number", "Do the easy math", "Say 'about'"]
  },
  checkAdd: {
    name: "Digit-sum check (adding)",
    what: "Add each number's digits down to one digit (9 counts as 0). Add those. The answer's digit sum must match, or the answer is wrong.",
    why: "Every number leaves the same remainder when divided by 9 as its digit sum (because 10 is one more than 9). So digit sums add just like the real numbers. No match means definitely wrong. A match means probably right (swapped digits can sneak past).",
    teach: ["'245 + 386 = 631? 2+4+5 = 11 \u2192 2. 3+8+6 = 17 \u2192 8. 2 + 8 = 10 \u2192 1. Answer: 6+3+1 = 10 \u2192 1. Match!'", "Make him the 'answer detective' who checks Dad's (sometimes wrong) answers."],
    mistakes: ["Forgetting 9 counts as 0.", "Stopping at a 2-digit sum. Keep adding until one digit."],
    gotIt: ["Shrink each number to one digit", "Add the small digits", "Compare with the answer's digit"]
  },
  checkMul: {
    name: "Digit-sum check (multiplying)",
    what: "Same check, but multiply the digit sums.",
    why: "Remainders after dividing by 9 multiply the same way the numbers do.",
    teach: ["'47 \u00d7 8 = 376? 4+7 = 11 \u2192 2. 2 \u00d7 8 = 16 \u2192 7. 3+7+6 = 16 \u2192 7. Match!'"],
    mistakes: ["Adding the digit sums instead of multiplying. Ask: 'Was the problem plus or times?'"],
    gotIt: ["Shrink each number to one digit", "Multiply the small digits", "Compare with the answer's digit"]
  },
  div21: {
    name: "Division, left to right",
    what: "How many times does it fit into the first digit (or two)? The leftover joins the next digit. Leftover at the end is the remainder.",
    why: "It is short division: each leftover is worth 10 times more in the next place, so it joins the next digit.",
    teach: ["Use money: 86 \u00f7 7 is 8 dimes and 6 pennies shared by 7 kids. Each gets 1 dime, 1 dime left = 10 pennies, plus 6 = 16 pennies, each gets 2, 2 left. So 12 R2."],
    mistakes: ["Forgetting to bring the leftover along. Say it: '1 left, makes 16.'"],
    gotIt: ["How many times does it fit?", "Carry the leftover to the next digit", "What's left at the end is R"]
  },
  div31: {
    name: "3-digit division, left to right",
    what: "Same spell, one more digit. If the first digit is too small, use the first two.",
    why: "Same as above, just one more place.",
    teach: ["'179 \u00f7 7: 7 into 17 is 2, 3 left. 7 into 39 is 5, 4 left. 25 R4.'"],
    mistakes: ["Skipping a 0 in the middle of the answer (412 \u00f7 4 is 103, not 13). If it doesn't fit, that digit is 0."],
    gotIt: ["Start with enough digits", "Carry leftovers", "Zeros count"]
  },
  divRule: {
    name: "Divisibility detectives",
    what: "2: ends even. 5: ends in 0 or 5. 10: ends in 0. 3: digit sum is in the 3s table. 9: digit sum is in the 9s table.",
    why: "2, 5 and 10 only care about the last digit because 10 divides by them. 3 and 9 use the digit sum for the same reason as the digit-sum check.",
    teach: ["Make it a case file: 'Suspect: 846. Even? Yes. Ends in 0 or 5? No. Digit sum 18? In the 3s and 9s.'"],
    mistakes: ["Mixing up 3 and 9: 9 is stricter. A digit sum of 12 passes for 3, not 9."],
    gotIt: ["Check the last digit (2, 5, 10)", "Add the digits", "3s table? 9s table?"]
  },
  div54: {
    name: "\u00f75 and \u00f74 shortcuts",
    what: "\u00f75: double it, then \u00f710. \u00f74: half, then half again.",
    why: "Dividing by 5 is the same as multiplying by 2 and dividing by 10. 4 is 2 \u00d7 2.",
    teach: ["'135 \u00f7 5: double is 270, so 27.' '268 \u00f7 4: 134, then 67.'"],
    mistakes: ["Halving 3-digit numbers: do it left to right (half of 260 is 130, half of 8 is 4)."],
    gotIt: ["\u00f75: double, then \u00f710", "\u00f74: half", "then half again"]
  },
  fracDec: {
    name: "Fractions to decimals",
    what: "Think money: a quarter is 0.25, a fifth is 20 cents (0.2), an eighth is half a quarter (0.125), a twentieth is a nickel (0.05).",
    why: "A decimal is just 'out of 1 dollar'. Money gives every fraction a picture he already knows.",
    teach: ["Lay out coins: '3/4 of a dollar is 3 quarters: 75 cents, 0.75.'", "Build eighths from quarters: half of 0.25 is 0.125."],
    mistakes: ["Writing 1/8 as 0.8. Ask: 'Is an eighth bigger or smaller than a quarter?'"],
    gotIt: ["Find the unit (1/4, 1/5, 1/8...)", "Turn it into money", "Multiply by the top number"]
  },
  percent: {
    name: "Percents",
    what: "10% is \u00f710. 50% is half. 25% is half of half. 20% is double 10%. 5% is half of 10%. 75% is three quarters.",
    why: "Percent means 'out of 100', so every percent is a simple fraction in disguise.",
    teach: ["Use shopping: '25% off a $64 toy, how much do we save?'"],
    mistakes: ["Doing 25% as \u00f725. Fix: 25% is a quarter, half of half."],
    gotIt: ["Know the fraction for the percent", "Do the halving or \u00f710", "Say the answer"]
  },
  sevenths: {
    name: "The 7ths magic circle",
    what: "1/7 = 0.142857... and the six digits go around in a circle. k/7 starts at the k-th smallest digit (1, 2, 4, 5, 7, 8). 3/7 starts at 4: 0.428571...",
    why: "142857 is a 'cyclic number': its multiples by 1 to 6 are rotations of the same digits. Pure magic-show material.",
    teach: ["Draw a circle with 1 4 2 8 5 7 on it. Practice starting at different digits.", "Show: 2/7 = 0.285714, 3/7 = 0.428571. Same digits, new start."],
    mistakes: ["Going around the circle the wrong direction. Always 1 \u2192 4 \u2192 2 \u2192 8 \u2192 5 \u2192 7."],
    gotIt: ["Remember 142857 in a circle", "Find the starting digit", "Go around"]
  },
  div5dec: {
    name: "Dividing by 5 with decimals",
    what: "Double it, then divide by 10, and keep the decimal. 77 \u00f7 5: 154, so 15.4.",
    why: "Same shortcut as \u00f75; the decimal just shows the leftover as tenths.",
    teach: ["Money again: 77 \u00f7 5 = $15.40 each."],
    mistakes: ["Dropping the decimal. Ask: 'Was 154 a multiple of 10?'"],
    gotIt: ["Double it", "Divide by 10", "Keep the decimal"]
  },
  sq2a: {
    name: "Squaring 2-digit numbers (up and down)",
    what: "Go down to a round number and up by the same amount. Multiply those two. Add the square of how far you moved. 23\u00b2: 20 \u00d7 26 = 520, + 9 = 529.",
    why: "(n \u2212 d)(n + d) = n\u00b2 \u2212 d\u00b2, so n\u00b2 = (n \u2212 d)(n + d) + d\u00b2. Pick d so one side is a round number and the multiply gets easy. This is Benjamin's signature trick.",
    teach: ["Start with the teens: 13\u00b2: 10 \u00d7 16 = 160, + 9 = 169.", "Say all four steps out loud the first week: move, multiply, square the move, add."],
    mistakes: ["Forgetting to add d\u00b2 at the end (very common). Ask: 'How far did we move? Square it and add it.'", "Moving to the far round number (23 up to 30). Pick the closer one."],
    gotIt: ["Go down to a round number and up the same", "Multiply those two", "Add the move squared"]
  },
  sq2b: {
    name: "Squaring in the 30s to 50s",
    what: "Same spell; pick whichever round number is closer. 47\u00b2: up to 50, down to 44: 2200 + 9 = 2209.",
    why: "Same algebra. Bigger numbers just mean a bigger multiply in step 2 (50 \u00d7 44 = 5 \u00d7 44 with a 0).",
    teach: ["For the multiply step, use x21: 5 \u00d7 44 = 220, add a 0: 2200."],
    mistakes: ["Going the wrong way (47 down to 40 makes 40 \u00d7 54, harder). Choose the closer round number."],
    gotIt: ["Closer round number", "Multiply", "Add the move squared"]
  },
  sq2c: {
    name: "Squaring in the 60s to 90s",
    what: "Same spell with bigger numbers. 96\u00b2: up to 100, down to 92: 9200 + 16 = 9216.",
    why: "Near 100 it gets easy again: one side is 100.",
    teach: ["Show off with 9x numbers: 97\u00b2 = 9409, 98\u00b2 = 9604."],
    mistakes: ["Holding the big number while squaring the small one. HOLD IT: big part on the thumb, then add."],
    gotIt: ["Closer round number", "Multiply", "Add the move squared"]
  },
  x22teen: {
    name: "2-digit times a teen",
    what: "Times 10, then add the number times the extra. 43 \u00d7 12 = 430 + 86 = 516.",
    why: "12 is 10 + 2, so 43 \u00d7 12 is 43 tens plus 43 twos.",
    teach: ["'43 \u00d7 12: 430, plus 43 \u00d7 2 is 86, total 516.'"],
    mistakes: ["Adding the teen digit instead of multiplying (430 + 2). Ask: 'How many 43s are in the extra part?'"],
    gotIt: ["Times 10", "Times the extra", "Add them"]
  },
  x22add: {
    name: "2-digit times 2-digit (addition method)",
    what: "Split the easier number into tens and ones, multiply both parts, add. 43 \u00d7 21 = 860 + 43 = 903.",
    why: "Distributive again: 43 \u00d7 (20 + 1). Benjamin's go-to for most 2-by-2 problems.",
    teach: ["Pick the number that ends in 1 or 2 to split.", "'43 \u00d7 20: 43 \u00d7 2 = 86, add a 0: 860. Plus 43: 903.'"],
    mistakes: ["Splitting the harder number. Look for the one that ends in 1, 2 or 0."],
    gotIt: ["Split the easier number", "Multiply both parts", "Add"]
  },
  x22fact: {
    name: "2-digit times 2-digit (factoring method)",
    what: "Break one number into small factors and multiply one factor at a time. 35 \u00d7 16 = 35 \u00d7 2 \u00d7 8 = 70 \u00d7 8 = 560.",
    why: "Multiplying in any order gives the same answer, so pick factors that make a round number early (35 \u00d7 2 = 70).",
    teach: ["Hunt for a factor that turns the other number round: 5s love 2s, 25s love 4s."],
    mistakes: ["Picking factors that don't help. Ask: 'Which factor makes a number ending in 0?'"],
    gotIt: ["Break one number into factors", "Multiply by the helpful factor first", "Multiply by the other"]
  },
  cal: {
    name: "The calendar trick (2027)",
    what: "Month code + date, take away 7s. What is left is the day: 0 Sun, 1 Mon, 2 Tue, 3 Wed, 4 Thu, 5 Fri, 6 Sat. 2027 codes: Jan 4, Feb 0, Mar 0, Apr 3, May 5, Jun 1, Jul 3, Aug 6, Sep 2, Oct 4, Nov 0, Dec 2.",
    why: "Days repeat every 7. Each month code is the weekday of 'day 0' of that month in 2027, so code + date counts forward from there. Check: Jan 1, 2027 is 4 + 1 = 5 = Friday.",
    teach: ["Memorize the codes with the Week 11 memory story (rose, sumo, lot, mash, narrow, sun).", "Start with family birthdays. Check on a real calendar together."],
    mistakes: ["Forgetting to take away 7s (or taking too many). The answer is always 0 to 6."],
    gotIt: ["Month code + date", "Take away 7s", "0 is Sunday"]
  },
  REVIEW: {
    name: "Grand review: all spells",
    what: "Mixed problems from every week. The job: spot which spell fits each problem, then use it.",
    why: "Real mastery is choosing the right tool without being told which chapter you are in.",
    teach: ["Before he solves each one, ask: 'Which spell is this?'"],
    mistakes: ["Using the slow paper way out of nerves. Slow down and name the spell first."],
    gotIt: ["Name the spell", "Use it", "Check it (digit sum or estimate)"]
  }
};
