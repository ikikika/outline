function intToRoman(num: number): string {
  // list every Roman value from largest to smallest (including subtractive forms)
  // keep a parallel list of the matching symbols

  // walk the lists greedily:
  //   while the current value still fits in num, append its symbol and subtract

  return '';
}

// greedy idea
// 1994 ≥ 1000 → append M,  num = 994
//  994 ≥  900 → append CM, num = 94
//   94 ≥   90 → append XC, num = 4
//    4 ≥    4 → append IV, num = 0  → MCMXCIV
