export function secondLargestUnique(nums: number[]): number | null {
  const unique = [...new Set(nums)].sort((a, b) => b - a);
  return unique[1] ?? null;
}

export function removeDuplicates(nums: number[]): number[] {
  return [...new Set(nums)];
}

export function chunk(nums: number[], size: number): number[][] {
  const out: number[][] = [];
  for (let i = 0; i < nums.length; i += size) {
    out.push(nums.slice(i, i + size));
  }
  return out;
}
