export function countVowels(s: string): number {
  return (s.match(/[aeiou]/gi) ?? []).length;
}

export function longestWord(s: string): string {
  let best = '';
  for (const word of s.split(' ')) {
    if (word.length > best.length) {
      best = word;
    }
  }
  return best;
}

export function rotateRight(nums: number[], k: number): number[] {
  if (nums.length === 0) {
    return [];
  }
  const shift = k % nums.length;
  return [...nums.slice(nums.length - shift), ...nums.slice(0, nums.length - shift)];
}

export function pairsSum(nums: number[], target: number): number {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if ((nums[i] ?? 0) + (nums[j] ?? 0) === target) {
        count += 1;
      }
    }
  }
  return count;
}
