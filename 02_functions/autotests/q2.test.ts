import { describe, test, expect } from 'vitest';
import { myMap, myFilter, myReduce, myFind } from '../q2_my_array.ts';

describe('myMap', () => {
  test('doubles', () => {
    expect(myMap([1, 2, 3], x => x * 2)).toStrictEqual([2, 4, 6]);
  });
  test('passes the index', () => {
    expect(myMap(['a', 'b'], (x, i) => `${i}${x}`)).toStrictEqual(['0a', '1b']);
  });
  test("doesn't change the input, calls fn once per element", () => {
    const items = [1, 2, 3];
    const seen: number[] = [];
    myMap(items, (x) => {
      seen.push(x);
      return x;
    });
    expect(seen).toStrictEqual([1, 2, 3]);
    expect(items).toStrictEqual([1, 2, 3]);
  });
  test('empty', () => {
    expect(myMap([], (x: number) => x)).toStrictEqual([]);
  });
});

describe('myFilter', () => {
  test('keeps matches in order', () => {
    expect(myFilter([5, 2, 8, 1], x => x > 2)).toStrictEqual([5, 8]);
  });
  test('none match', () => {
    expect(myFilter([1, 2], () => false)).toStrictEqual([]);
  });
});

describe('myReduce', () => {
  test('sum', () => {
    expect(myReduce([1, 2, 3], (acc, x) => acc + x, 0)).toBe(6);
  });
  test('builds an object', () => {
    expect(myReduce(['a', 'b', 'a'], (acc: Record<string, number>, x) => ({ ...acc, [x]: (acc[x] ?? 0) + 1 }), {}))
      .toStrictEqual({ a: 2, b: 1 });
  });
  test('empty returns the initial value', () => {
    expect(myReduce([], (acc: number, x: number) => acc + x, 42)).toBe(42);
  });
});

describe('myFind', () => {
  test('first match', () => {
    expect(myFind([1, 6, 7, 8], x => x > 5)).toBe(6);
  });
  test('no match', () => {
    expect(myFind([1, 2], x => x > 5)).toBeUndefined();
  });
  test('stops at the first match', () => {
    let calls = 0;
    myFind([1, 2, 3, 4], (x) => {
      calls += 1;
      return x === 2;
    });
    expect(calls).toBe(2);
  });
});
