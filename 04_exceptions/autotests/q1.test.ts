import { describe, test, expect } from 'vitest';
import { createAccount, tryCreate } from '../q1_accounts.ts';

describe('createAccount', () => {
  test('trims the name and lower-cases the email', () => {
    expect(createAccount('  Rani ', 19, 'Rani@UNSW.edu')).toStrictEqual({ name: 'Rani', age: 19, email: 'rani@unsw.edu' });
  });
  test('13 is old enough', () => {
    expect(createAccount('Bo', 13, 'b@c').age).toBe(13);
  });
  test('name', () => {
    expect(() => createAccount('', 20, 'a@b')).toThrow('Name is required');
    expect(() => createAccount('   ', 20, 'a@b')).toThrow('Name is required');
  });
  test('age', () => {
    expect(() => createAccount('Bo', 12, 'a@b')).toThrow('Must be at least 13');
    expect(() => createAccount('Bo', 15.5, 'a@b')).toThrow('Must be at least 13');
  });
  test('email', () => {
    for (const bad of ['nope', '@b', 'a@', 'a@@b', 'a@b@c', '']) {
      expect(() => createAccount('Bo', 20, bad)).toThrow('Invalid email');
    }
  });
  test('the first failing check wins', () => {
    expect(() => createAccount('', 5, 'nope')).toThrow('Name is required');
    expect(() => createAccount('Bo', 5, 'nope')).toThrow('Must be at least 13');
  });
  test('throws real Error objects', () => {
    expect(() => createAccount('', 20, 'a@b')).toThrow(Error);
  });
});

describe('tryCreate', () => {
  test('returns the account', () => {
    expect(tryCreate('Bo', 30, 'B@C')).toStrictEqual({ name: 'Bo', age: 30, email: 'b@c' });
  });
  test('returns the message', () => {
    expect(tryCreate('Bo', 12.5, 'b@c')).toBe('Must be at least 13');
    expect(tryCreate('Bo', 20, 'x')).toBe('Invalid email');
  });
});
