// 05 q2 - write tests that catch every buggy version. See README.md.
// Check: python3 check.py 05 q2
import { describe, test, expect } from 'vitest';
import { validatePassword, strength } from './q2_password.ts';

describe('validatePassword', () => {
  test('a valid password has no problems', () => {
    expect(validatePassword('Abcdefg1')).toStrictEqual([]);
  });

  // TODO
});

describe('strength', () => {
  // TODO
});
