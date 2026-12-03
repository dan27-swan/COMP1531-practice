// 01 q2 - Counting characters. See README.md.
// Check: python3 check.py 01 q2

export function charFrequency(s: string): Record<string, number> {
  // TODO
  const frequencyTable: Record<string, number> = {};
  for (let i = 0; i < s.length; i++) {
    let letter = s[i];
    let count = 0;
    if (letter !== undefined && frequencyTable[letter] !== undefined) {
      continue;
    }
    for (let j = 0; j < s.length; j++) {
      if (s[j] === s[i]) {
        count++;
      }
    }
    if (letter !== undefined) frequencyTable[letter] = count;
  }
  
  return frequencyTable;
}

export function mostCommonChar(s: string): string | null {
  // TODO
  const frequencyTable = charFrequency(s);
  if (frequencyTable === undefined) {
    return null;
  } 

  let maxLetter = 0;
  let topLetter = null;
  for (const ch of s) {
    if (frequencyTable[ch] === undefined || ch === ' ') {
      continue;
    }
    if (topLetter === null) {
      topLetter = ch;
      maxLetter = frequencyTable[ch];
    }
    if (maxLetter !== undefined && frequencyTable[ch] > maxLetter) {
      maxLetter = frequencyTable[ch];
      topLetter = ch;
    }
  }
  return topLetter;
}

export function isAnagram(a: string, b: string): boolean {
  // TODO
  const frequencyTableA = charFrequency(a.toLowerCase());
  const frequencyTableB = charFrequency(b.toLowerCase());


  for (const ch of a) {
    if (frequencyTableA[ch] !== frequencyTableB[ch]) {
      return false;
    }
  }

  for (const ch of b) {
    if (ch === ' ') continue;
    if (frequencyTableB[ch.toLowerCase()] !== frequencyTableA[ch.toLowerCase()]) {
      return false;
    }
  }

  return true;
}
