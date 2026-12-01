import { describe, test, expect } from 'vitest';
import { validatePassword, strength } from './q2_password.ts';

describe('validatePassword', () => {
  test('valid at exactly 8 characters', () => {
    expect(validatePassword('Abcdefg1')).toStrictEqual([]);
  });
  test('7 characters is too short', () => {
    expect(validatePassword('Abcdef1')).toStrictEqual(['too short']);
  });
  test('64 characters is fine, 65 is too long', () => {
    expect(validatePassword('A1' + 'a'.repeat(62))).toStrictEqual([]);
    expect(validatePassword('A1' + 'a'.repeat(63))).toStrictEqual(['too long']);
  });
  test('0 counts as a digit', () => {
    expect(validatePassword('Abcdefg0')).toStrictEqual([]);
  });
  test('several problems, in order', () => {
    expect(validatePassword('abc')).toStrictEqual(['too short', 'needs a number', 'needs an uppercase letter']);
  });
  test('every rule', () => {
    expect(validatePassword(' ')).toStrictEqual([
      'too short', 'needs a number', 'needs an uppercase letter', 'needs a lowercase letter', 'contains spaces',
    ]);
  });
  test('spaces', () => {
    expect(validatePassword('Abcd efg1')).toStrictEqual(['contains spaces']);
  });
});

describe('strength', () => {
  test('weak', () => {
    expect(strength('abc')).toBe('weak');
  });
  test('12 characters with a symbol is strong', () => {
    expect(strength('Abcdefghi1!x')).toBe('strong');
  });
  test('11 characters with a symbol is medium', () => {
    expect(strength('Abcdefgh1!x')).toBe('medium');
  });
  test('long but no symbol is medium', () => {
    expect(strength('Abcdefghijk1')).toBe('medium');
  });
});
