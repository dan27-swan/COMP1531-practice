import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
function call(method: Method, path: string, data: object = {}, token?: string) {
  const headers = token === undefined ? {} : { token };
  const options = method === 'GET' || method === 'DELETE' ? { qs: data, headers } : { json: data, headers };
  const res = request(method, `${URL}${path}`, options);
  let body;
  try {
    body = JSON.parse(res.body.toString());
  } catch {
    body = res.body.toString();
  }
  return { status: res.statusCode, body };
}
const ERROR = { error: expect.any(String) };

beforeEach(() => {
  call('DELETE', '/clear');
});

describe('auth routes', () => {
  test('register, login, logout', () => {
    const reg = call('POST', '/auth/register', { email: 'a@b.com', password: 'secret1' });
    expect(reg).toStrictEqual({ status: 200, body: { token: expect.any(String) } });
    const log = call('POST', '/auth/login', { email: 'a@b.com', password: 'secret1' });
    expect(log).toStrictEqual({ status: 200, body: { token: expect.any(String) } });
    expect(call('POST', '/auth/logout', {}, log.body.token)).toStrictEqual({ status: 200, body: {} });
    expect(call('POST', '/auth/logout', {}, log.body.token)).toStrictEqual({ status: 401, body: ERROR });
  });
  test('400s', () => {
    expect(call('POST', '/auth/register', { email: 'nope', password: 'secret1' })).toStrictEqual({ status: 400, body: ERROR });
    call('POST', '/auth/register', { email: 'a@b.com', password: 'secret1' });
    expect(call('POST', '/auth/login', { email: 'a@b.com', password: 'nope12' })).toStrictEqual({ status: 400, body: ERROR });
  });
  test('missing token header', () => {
    expect(call('POST', '/auth/logout', {})).toStrictEqual({ status: 401, body: ERROR });
  });
});

describe('notes routes', () => {
  test('create, list, delete', () => {
    const a = call('POST', '/auth/register', { email: 'a@b.com', password: 'secret1' }).body.token;
    expect(call('POST', '/notes', { text: 'hello' }, a)).toStrictEqual({ status: 200, body: { noteId: 1 } });
    expect(call('GET', '/notes', {}, a)).toStrictEqual({ status: 200, body: { notes: [{ noteId: 1, text: 'hello' }] } });
    expect(call('DELETE', '/notes/1', {}, a)).toStrictEqual({ status: 200, body: {} });
    expect(call('GET', '/notes', {}, a).body).toStrictEqual({ notes: [] });
  });
  test('status codes in order', () => {
    const a = call('POST', '/auth/register', { email: 'a@b.com', password: 'secret1' }).body.token;
    const b = call('POST', '/auth/register', { email: 'c@d.com', password: 'secret1' }).body.token;
    call('POST', '/notes', { text: 'mine' }, a);
    expect(call('GET', '/notes', {}, 'bad')).toStrictEqual({ status: 401, body: ERROR });
    expect(call('POST', '/notes', { text: '' }, a)).toStrictEqual({ status: 400, body: ERROR });
    expect(call('DELETE', '/notes/1', {}, 'bad')).toStrictEqual({ status: 401, body: ERROR });
    expect(call('DELETE', '/notes/99', {}, b)).toStrictEqual({ status: 400, body: ERROR });
    expect(call('DELETE', '/notes/1', {}, b)).toStrictEqual({ status: 403, body: ERROR });
  });
});
