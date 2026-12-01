import { describe, test, expect } from 'vitest';
import { countVowels, longestWord, rotateRight, pairsSum } from '../assorted.ts';

describe('countVowels', () => {
  test('mixed case', () => {
    expect(countVowels('Software Engineering')).toBe(8);
    expect(countVowels('AEIOU aeiou')).toBe(10);
  });
  test('none', () => {
    expect(countVowels('rhythm')).toBe(0);
    expect(countVowels('')).toBe(0);
  });
});

describe('longestWord', () => {
  test('extra spaces', () => {
    expect(longestWord('a  quick  brown fox')).toBe('quick');
  });
  test('first of a tie', () => {
    expect(longestWord('cat dog emu')).toBe('cat');
  });
  test('no words', () => {
    expect(longestWord('')).toBe('');
    expect(longestWord('    ')).toBe('');
  });
});

describe('rotateRight', () => {
  test('by 2', () => {
    expect(rotateRight([1, 2, 3, 4, 5], 2)).toStrictEqual([4, 5, 1, 2, 3]);
  });
  test('k bigger than the length', () => {
    expect(rotateRight([1, 2, 3], 7)).toStrictEqual([3, 1, 2]);
  });
  test('k = 0 and k = length', () => {
    expect(rotateRight([1, 2, 3], 0)).toStrictEqual([1, 2, 3]);
    expect(rotateRight([1, 2, 3], 3)).toStrictEqual([1, 2, 3]);
  });
  test('empty', () => {
    expect(rotateRight([], 4)).toStrictEqual([]);
  });
  test('returns a new array', () => {
    const a = [1, 2, 3];
    const out = rotateRight(a, 0);
    expect(out).not.toBe(a);
    rotateRight(a, 1);
    expect(a).toStrictEqual([1, 2, 3]);
  });
});

describe('pairsSum', () => {
  test('counts positions, not values', () => {
    expect(pairsSum([1, 2, 3, 2], 4)).toBe(2);
    expect(pairsSum([2, 2, 2], 4)).toBe(3);
  });
  test('none', () => {
    expect(pairsSum([1, 2], 10)).toBe(0);
    expect(pairsSum([], 0)).toBe(0);
  });
  test('negatives', () => {
    expect(pairsSum([-1, 5, 6, 0], 5)).toBe(2);
  });
});
