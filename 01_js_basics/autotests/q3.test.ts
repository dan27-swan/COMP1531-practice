import { describe, test, expect } from 'vitest';
import { secondLargestUnique, removeDuplicates, chunk } from '../q3_arrays.ts';

describe('secondLargestUnique', () => {
  test('with duplicates of the largest', () => {
    expect(secondLargestUnique([5, 3, 9, 9, 7])).toBe(7);
  });
  test('two values', () => {
    expect(secondLargestUnique([2, 1])).toBe(1);
  });
  test('negatives', () => {
    expect(secondLargestUnique([-1, -5, -3])).toBe(-3);
  });
  test('numbers that sort wrongly as strings', () => {
    expect(secondLargestUnique([10, 9, 100, 2])).toBe(10);
  });
  test('no second value', () => {
    expect(secondLargestUnique([1])).toBeNull();
    expect(secondLargestUnique([])).toBeNull();
    expect(secondLargestUnique([4, 4, 4])).toBeNull();
  });
  test("doesn't change the input", () => {
    const nums = [5, 3, 9];
    secondLargestUnique(nums);
    expect(nums).toStrictEqual([5, 3, 9]);
  });
});

describe('removeDuplicates', () => {
  test('keeps first positions', () => {
    expect(removeDuplicates([3, 1, 3, 2, 1])).toStrictEqual([3, 1, 2]);
  });
  test('empty', () => {
    expect(removeDuplicates([])).toStrictEqual([]);
  });
  test('returns a new array', () => {
    const nums = [1, 1, 2];
    const out = removeDuplicates(nums);
    expect(out).toStrictEqual([1, 2]);
    expect(nums).toStrictEqual([1, 1, 2]);
  });
});

describe('chunk', () => {
  test('uneven', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toStrictEqual([[1, 2], [3, 4], [5]]);
  });
  test('exact', () => {
    expect(chunk([1, 2, 3], 3)).toStrictEqual([[1, 2, 3]]);
  });
  test('size bigger than the array', () => {
    expect(chunk([1, 2], 5)).toStrictEqual([[1, 2]]);
  });
  test('size 1', () => {
    expect(chunk([7, 8], 1)).toStrictEqual([[7], [8]]);
  });
  test('empty', () => {
    expect(chunk([], 3)).toStrictEqual([]);
  });
});
