function intToRoman(num: number): string {
  // build lookup tables for each place value (thousands, hundreds, tens, ones)
  // each table maps digit 0–9 to its Roman form for that place
  const thousands = ['', 'M', 'MM', 'MMM'];
  const hundreds = ['', 'C', 'CC', 'CCC', 'CD', 'D', 'DC', 'DCC', 'DCCC', 'CM'];
  const tens = ['', 'X', 'XX', 'XXX', 'XL', 'L', 'LX', 'LXX', 'LXXX', 'XC'];
  const ones = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];

  // pick the entry for each digit and concatenate them
  return (
    thousands[Math.floor(num / 1000)] +
    hundreds[Math.floor((num % 1000) / 100)] +
    tens[Math.floor((num % 100) / 10)] +
    ones[num % 10]
  );
}

// place-value idea
// 1994 → thousands:1, hundreds:9, tens:9, ones:4
//        M           CM           XC         IV  → MCMXCIV
