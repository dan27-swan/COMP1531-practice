import { describe, test, expect } from 'vitest';
import { charFrequency, mostCommonChar, isAnagram } from '../q2_frequency.ts';

describe('charFrequency', () => {
  test('hello', () => {
    expect(charFrequency('hello')).toStrictEqual({ h: 1, e: 1, l: 2, o: 1 });
  });
  test('empty', () => {
    expect(charFrequency('')).toStrictEqual({});
  });
  test('spaces count', () => {
    expect(charFrequency('a a')).toStrictEqual({ 'a': 2, ' ': 1 });
  });
  test('case-sensitive', () => {
    expect(charFrequency('Aa')).toStrictEqual({ A: 1, a: 1 });
  });
});

describe('mostCommonChar', () => {
  test('clear winner', () => {
    expect(mostCommonChar('hello')).toBe('l');
    expect(mostCommonChar('aabbb')).toBe('b');
  });
  test('tie goes to the first to appear', () => {
    expect(mostCommonChar('abcabc')).toBe('a');
    expect(mostCommonChar('cbacba')).toBe('c');
  });
  test('spaces are ignored', () => {
    expect(mostCommonChar('b a b a')).toBe('b');
    expect(mostCommonChar('x    y y')).toBe('y');
  });
  test('nothing to count', () => {
    expect(mostCommonChar('')).toBeNull();
    expect(mostCommonChar('   ')).toBeNull();
  });
});

describe('isAnagram', () => {
  test('anagrams', () => {
    expect(isAnagram('listen', 'silent')).toBe(true);
    expect(isAnagram('Dormitory', 'dirty room')).toBe(true);
  });
  test('not anagrams', () => {
    expect(isAnagram('abc', 'abd')).toBe(false);
    expect(isAnagram('aab', 'abb')).toBe(false);
    expect(isAnagram('abc', 'abcc')).toBe(false);
  });
  test('empty strings', () => {
    expect(isAnagram('', '')).toBe(true);
  });
});
