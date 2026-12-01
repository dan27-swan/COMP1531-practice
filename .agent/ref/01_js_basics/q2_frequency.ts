export function charFrequency(s: string): Record<string, number> {
  const freq: Record<string, number> = {};
  for (const ch of s) {
    freq[ch] = (freq[ch] ?? 0) + 1;
  }
  return freq;
}

export function mostCommonChar(s: string): string | null {
  const freq = charFrequency(s);
  let best: string | null = null;
  let bestCount = 0;
  for (const ch of s) {
    if (ch === ' ') {
      continue;
    }
    const count = freq[ch] ?? 0;
    if (count > bestCount) {
      best = ch;
      bestCount = count;
    }
  }
  return best;
}

export function isAnagram(a: string, b: string): boolean {
  const norm = (x: string) => x.toLowerCase().replaceAll(' ', '').split('').sort().join('');
  return norm(a) === norm(b);
}
