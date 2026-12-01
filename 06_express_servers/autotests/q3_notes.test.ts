import { describe, test, expect, beforeEach } from 'vitest';
import { clear, register, login, logout, noteCreate, noteList, noteDelete, debugUser, HttpError } from '../q3_notes.ts';

function errorOf(fn: () => unknown): { status: number; message: string } | null {
  try {
    fn();
  } catch (e) {
    const err = e as HttpError;
    return { status: err.status, message: err.message };
  }
  return null;
}

beforeEach(() => {
  clear();
});

describe('register', () => {
  test('returns a token', () => {
    const { token } = register('a@b.com', 'secret1');
    expect(typeof token).toBe('string');
    expect(token.length).toBeGreaterThan(0);
  });
  test('invalid email', () => {
    expect(errorOf(() => register('nope', 'secret1'))).toStrictEqual({ status: 400, message: 'Invalid email' });
    expect(errorOf(() => register('@b.com', 'secret1'))).toStrictEqual({ status: 400, message: 'Invalid email' });
  });
  test('password too short (5), 6 is fine', () => {
    expect(errorOf(() => register('a@b.com', '12345'))).toStrictEqual({ status: 400, message: 'Password too short' });
    expect(errorOf(() => register('a@b.com', '123456'))).toBeNull();
  });
  test('email already registered, ignoring case', () => {
    register('a@b.com', 'secret1');
    expect(errorOf(() => register('A@B.COM', 'secret2'))).toStrictEqual({ status: 400, message: 'Email already registered' });
  });
  test('email checked before password', () => {
    expect(errorOf(() => register('nope', '1'))?.message).toBe('Invalid email');
  });
});

describe('password storage', () => {
  test('the password is not stored in plain text', () => {
    register('a@b.com', 'hunter22');
    const u = debugUser('a@b.com');
    expect(u).toBeDefined();
    expect(JSON.stringify(u)).not.toContain('hunter22');
    expect(u?.passwordHash).toMatch(/^[0-9a-f]{64}$/);
  });
  test('salted: the same password gives different hashes', () => {
    register('a@b.com', 'samepass');
    register('c@d.com', 'samepass');
    expect(debugUser('a@b.com')?.passwordHash).not.toBe(debugUser('c@d.com')?.passwordHash);
    expect(debugUser('a@b.com')?.salt.length).toBeGreaterThanOrEqual(8);
  });
});

describe('login and logout', () => {
  test('login works and gives a new session', () => {
    const { token: t1 } = register('a@b.com', 'secret1');
    const { token: t2 } = login('a@b.com', 'secret1');
    expect(t2).not.toBe(t1);
    expect(noteList(t1)).toStrictEqual({ notes: [] });
    expect(noteList(t2)).toStrictEqual({ notes: [] });
  });
  test('login is case-insensitive on email', () => {
    register('a@b.com', 'secret1');
    expect(errorOf(() => login('A@b.com', 'secret1'))).toBeNull();
  });
  test('wrong password or unknown email: same error', () => {
    register('a@b.com', 'secret1');
    expect(errorOf(() => login('a@b.com', 'wrong12'))).toStrictEqual({ status: 400, message: 'Invalid email or password' });
    expect(errorOf(() => login('x@y.com', 'secret1'))).toStrictEqual({ status: 400, message: 'Invalid email or password' });
  });
  test('logout ends only that session', () => {
    const { token: t1 } = register('a@b.com', 'secret1');
    const { token: t2 } = login('a@b.com', 'secret1');
    expect(logout(t1)).toStrictEqual({});
    expect(errorOf(() => noteList(t1))).toStrictEqual({ status: 401, message: 'Invalid token' });
    expect(noteList(t2)).toStrictEqual({ notes: [] });
    expect(errorOf(() => logout(t1))).toStrictEqual({ status: 401, message: 'Invalid token' });
  });
});

describe('notes', () => {
  test('create and list own notes only', () => {
    const { token: a } = register('a@b.com', 'secret1');
    const { token: b } = register('c@d.com', 'secret1');
    expect(noteCreate(a, 'first')).toStrictEqual({ noteId: 1 });
    expect(noteCreate(b, 'theirs')).toStrictEqual({ noteId: 2 });
    expect(noteCreate(a, 'second')).toStrictEqual({ noteId: 3 });
    expect(noteList(a)).toStrictEqual({ notes: [{ noteId: 1, text: 'first' }, { noteId: 3, text: 'second' }] });
    expect(noteList(b)).toStrictEqual({ notes: [{ noteId: 2, text: 'theirs' }] });
  });
  test('errors on create', () => {
    const { token } = register('a@b.com', 'secret1');
    expect(errorOf(() => noteCreate('bad', 'x'))).toStrictEqual({ status: 401, message: 'Invalid token' });
    expect(errorOf(() => noteCreate(token, '  '))).toStrictEqual({ status: 400, message: 'Invalid text' });
    expect(errorOf(() => noteCreate('bad', '  '))?.status).toBe(401);
  });
  test('delete: 401, then 400, then 403', () => {
    const { token: a } = register('a@b.com', 'secret1');
    const { token: b } = register('c@d.com', 'secret1');
    const { noteId } = noteCreate(a, 'mine');
    expect(errorOf(() => noteDelete('bad', 99))?.status).toBe(401);
    expect(errorOf(() => noteDelete(b, 99))).toStrictEqual({ status: 400, message: 'No such note' });
    expect(errorOf(() => noteDelete(b, noteId))).toStrictEqual({ status: 403, message: 'Not your note' });
    expect(noteDelete(a, noteId)).toStrictEqual({});
    expect(noteList(a)).toStrictEqual({ notes: [] });
  });
});
