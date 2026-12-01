import { describe, test, expect } from 'vitest';
import * as mod from '../q2_errors.ts';

const { handle, viewProfile } = mod;
type User = mod.User;
// HttpError is looked up at runtime so this file still loads before you've written the class.
const HttpError = (mod as unknown as Record<string, new (status: number, message: string) => Error & { status: number }>).HttpError;

const users: Record<string, User> = {
  'tok-admin': { userId: 1, name: 'Shaveen', admin: true },
  'tok-rani': { userId: 2, name: 'Rani', admin: false },
  'tok-bo': { userId: 3, name: 'Bo', admin: false },
};

describe('HttpError', () => {
  test('is an Error with a status and message', () => {
    expect(HttpError).toBeTypeOf('function');
    const e = new HttpError(404, 'Gone');
    expect(e).toBeInstanceOf(Error);
    expect(e.status).toBe(404);
    expect(e.message).toBe('Gone');
  });
});

describe('handle', () => {
  test('success', () => {
    expect(handle(() => ({ ok: true }))).toStrictEqual({ status: 200, body: { ok: true } });
  });
  test('HttpError', () => {
    expect(handle(() => {
      throw new HttpError(403, 'Not allowed');
    })).toStrictEqual({ status: 403, body: { error: 'Not allowed' } });
  });
  test('any other error is a 500', () => {
    expect(handle(() => {
      throw new Error('kaboom');
    })).toStrictEqual({ status: 500, body: { error: 'Internal server error' } });
    expect(handle(() => JSON.parse('{oops'))).toStrictEqual({ status: 500, body: { error: 'Internal server error' } });
  });
});

describe('viewProfile through handle', () => {
  test('own profile', () => {
    expect(handle(() => viewProfile(users, 'tok-rani', 2))).toStrictEqual({ status: 200, body: { userId: 2, name: 'Rani' } });
  });
  test('admin can view anyone', () => {
    expect(handle(() => viewProfile(users, 'tok-admin', 3))).toStrictEqual({ status: 200, body: { userId: 3, name: 'Bo' } });
  });
  test('401 first', () => {
    expect(handle(() => viewProfile(users, 'nope', 99))).toStrictEqual({ status: 401, body: { error: 'Invalid token' } });
  });
  test('403 before 400', () => {
    expect(handle(() => viewProfile(users, 'tok-rani', 99))).toStrictEqual({ status: 403, body: { error: 'Not allowed' } });
    expect(handle(() => viewProfile(users, 'tok-rani', 3))).toStrictEqual({ status: 403, body: { error: 'Not allowed' } });
  });
  test('400 for an admin asking for a missing user', () => {
    expect(handle(() => viewProfile(users, 'tok-admin', 99))).toStrictEqual({ status: 400, body: { error: 'No such user' } });
  });
});
