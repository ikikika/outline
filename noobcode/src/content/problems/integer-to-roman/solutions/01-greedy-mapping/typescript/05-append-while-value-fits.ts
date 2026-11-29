function intToRoman(num: number): string {
  // list every Roman value from largest to smallest (including subtractive forms)
  // keep a parallel list of the matching symbols
  const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const symbols = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];

  // walk the lists greedily:
  //   while the current value still fits in num, append its symbol and subtract
  let result = '';
  for (let i = 0; i < values.length; i++) {
    while (num >= values[i]) {
      result += symbols[i];
      num -= values[i];
    }
  }

  return result;
}

// greedy idea
// 1994 ≥ 1000 → append M,  num = 994
//  994 ≥  900 → append CM, num = 94
//   94 ≥   90 → append XC, num = 4
//    4 ≥    4 → append IV, num = 0  → MCMXCIV
