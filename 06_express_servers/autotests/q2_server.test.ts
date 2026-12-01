import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
function call(method: Method, path: string, data: object = {}) {
  const options = method === 'GET' || method === 'DELETE' ? { qs: data } : { json: data };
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

describe('POST /classes', () => {
  test('creates', () => {
    expect(call('POST', '/classes', { name: 'Spin', capacity: 10 })).toStrictEqual({ status: 200, body: { classId: 1 } });
  });
  test('400s', () => {
    expect(call('POST', '/classes', { name: '', capacity: 10 })).toStrictEqual({ status: 400, body: ERROR });
    expect(call('POST', '/classes', { name: 'Spin', capacity: 0 })).toStrictEqual({ status: 400, body: ERROR });
    call('POST', '/classes', { name: 'Spin', capacity: 10 });
    expect(call('POST', '/classes', { name: 'SPIN', capacity: 10 })).toStrictEqual({ status: 400, body: ERROR });
  });
});

describe('GET /classes', () => {
  test('lists', () => {
    call('POST', '/classes', { name: 'Spin', capacity: 2 });
    call('POST', '/classes', { name: 'Yoga', capacity: 3 });
    expect(call('GET', '/classes')).toStrictEqual({
      status: 200,
      body: { classes: [{ classId: 1, name: 'Spin', spotsLeft: 2 }, { classId: 2, name: 'Yoga', spotsLeft: 3 }] },
    });
  });
});

describe('bookings', () => {
  test('book and cancel', () => {
    call('POST', '/classes', { name: 'Spin', capacity: 1 });
    expect(call('POST', '/classes/1/bookings', { member: 'z1' })).toStrictEqual({ status: 200, body: {} });
    expect(call('GET', '/classes').body.classes[0].spotsLeft).toBe(0);
    expect(call('DELETE', '/classes/1/bookings', { member: 'z1' })).toStrictEqual({ status: 200, body: {} });
    expect(call('GET', '/classes').body.classes[0].spotsLeft).toBe(1);
  });
  test('404 for a missing class', () => {
    expect(call('POST', '/classes/7/bookings', { member: 'z1' })).toStrictEqual({ status: 404, body: ERROR });
    expect(call('DELETE', '/classes/7/bookings', { member: 'z1' })).toStrictEqual({ status: 404, body: ERROR });
  });
  test('404 for a non-numeric id', () => {
    expect(call('POST', '/classes/abc/bookings', { member: 'z1' }).status).toBe(404);
  });
  test('400s', () => {
    call('POST', '/classes', { name: 'Spin', capacity: 1 });
    expect(call('POST', '/classes/1/bookings', { member: '' })).toStrictEqual({ status: 400, body: ERROR });
    call('POST', '/classes/1/bookings', { member: 'z1' });
    expect(call('POST', '/classes/1/bookings', { member: 'z1' })).toStrictEqual({ status: 400, body: ERROR });
    expect(call('POST', '/classes/1/bookings', { member: 'z2' })).toStrictEqual({ status: 400, body: ERROR });
    expect(call('DELETE', '/classes/1/bookings', { member: 'z9' })).toStrictEqual({ status: 400, body: ERROR });
  });
});

describe('DELETE /classes/:classId', () => {
  test('removes', () => {
    call('POST', '/classes', { name: 'Spin', capacity: 1 });
    expect(call('DELETE', '/classes/1')).toStrictEqual({ status: 200, body: {} });
    expect(call('GET', '/classes').body).toStrictEqual({ classes: [] });
    expect(call('DELETE', '/classes/1')).toStrictEqual({ status: 404, body: ERROR });
  });
});
