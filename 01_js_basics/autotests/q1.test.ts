import { describe, test, expect } from 'vitest';
import { reverseString, isPalindrome, titleCase } from '../q1_strings.ts';

describe('reverseString', () => {
  test('a word', () => {
    expect(reverseString('hello')).toBe('olleh');
  });
  test('keeps spaces', () => {
    expect(reverseString('ab c')).toBe('c ba');
  });
  test('empty and single', () => {
    expect(reverseString('')).toBe('');
    expect(reverseString('a')).toBe('a');
  });
});

describe('isPalindrome', () => {
  test('ignores case', () => {
    expect(isPalindrome('Racecar')).toBe(true);
  });
  test('ignores punctuation and spaces', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
    expect(isPalindrome('No lemon, no melon')).toBe(true);
  });
  test('digits count', () => {
    expect(isPalindrome('12321')).toBe(true);
    expect(isPalindrome('1231')).toBe(false);
  });
  test('not palindromes', () => {
    expect(isPalindrome('hello')).toBe(false);
    expect(isPalindrome('ab')).toBe(false);
  });
  test('empty string', () => {
    expect(isPalindrome('')).toBe(true);
  });
});

describe('titleCase', () => {
  test('simple', () => {
    expect(titleCase('hello world')).toBe('Hello World');
  });
  test('lower-cases the rest', () => {
    expect(titleCase('hELLO wORLD')).toBe('Hello World');
  });
  test('keeps repeated spaces', () => {
    expect(titleCase('hELLO   wORLD')).toBe('Hello   World');
  });
  test('words starting with a digit', () => {
    expect(titleCase('3rd place')).toBe('3rd Place');
  });
  test('empty and single letter', () => {
    expect(titleCase('')).toBe('');
    expect(titleCase('x')).toBe('X');
  });
});
