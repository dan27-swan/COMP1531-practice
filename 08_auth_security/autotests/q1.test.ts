import { describe, test, expect, beforeEach } from 'vitest';
import { clear, storedRecord, sha256, register, login } from '../q1_passwords.ts';

beforeEach(() => {
  clear();
});

describe('sha256', () => {
  test('known digests', () => {
    expect(sha256('abc123')).toBe('6ca13d52ca70c883e0f0bb101e425a89e8624de51db2d2392593af6a84118090');
    expect(sha256('')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  });
});

describe('register', () => {
  test('stores a salt and a hash, never the password', () => {
    register('a@b.com', 'hunter22');
    const rec = storedRecord('a@b.com');
    expect(rec).toBeDefined();
    expect(JSON.stringify(rec)).not.toContain('hunter22');
    expect(rec?.hash).toMatch(/^[0-9a-f]{64}$/);
    expect(rec?.salt).toMatch(/^[0-9a-f]{16,}$/);
    expect(rec?.hash).toBe(sha256((rec?.salt ?? '') + 'hunter22'));
  });
  test('same password, different users, different hashes', () => {
    register('a@b.com', 'samepass');
    register('c@d.com', 'samepass');
    expect(storedRecord('a@b.com')?.salt).not.toBe(storedRecord('c@d.com')?.salt);
    expect(storedRecord('a@b.com')?.hash).not.toBe(storedRecord('c@d.com')?.hash);
  });
  test('email taken', () => {
    register('a@b.com', 'one');
    expect(() => register('a@b.com', 'two')).toThrow('Email taken');
  });
});

describe('login', () => {
  test('right and wrong passwords', () => {
    register('a@b.com', 'hunter22');
    expect(login('a@b.com', 'hunter22')).toBe(true);
    expect(login('a@b.com', 'hunter23')).toBe(false);
  });
  test('unknown email', () => {
    expect(login('x@y.com', 'anything')).toBe(false);
  });
});
