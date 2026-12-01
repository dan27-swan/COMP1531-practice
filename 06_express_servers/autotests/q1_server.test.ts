import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

function get(path: string, qs: Record<string, string> = {}) {
  const res = request('GET', `${URL}${path}`, { qs });
  return { status: res.statusCode, body: parse(res.body.toString()) };
}
function post(path: string, json: object) {
  const res = request('POST', `${URL}${path}`, { json });
  return { status: res.statusCode, body: parse(res.body.toString()) };
}
function parse(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

describe('GET /echo', () => {
  test('echoes the message', () => {
    expect(get('/echo', { message: 'hi' })).toStrictEqual({ status: 200, body: { message: 'hi' } });
  });
  test('spaces survive', () => {
    expect(get('/echo', { message: 'hello there' }).body).toStrictEqual({ message: 'hello there' });
  });
  test('missing message', () => {
    expect(get('/echo')).toStrictEqual({ status: 400, body: { error: expect.any(String) } });
  });
  test('empty message', () => {
    expect(get('/echo', { message: '' }).status).toBe(400);
  });
});

describe('GET /square/:n', () => {
  test('positive', () => {
    expect(get('/square/4')).toStrictEqual({ status: 200, body: { result: 16 } });
  });
  test('negative and decimal', () => {
    expect(get('/square/-3').body).toStrictEqual({ result: 9 });
    expect(get('/square/2.5').body).toStrictEqual({ result: 6.25 });
  });
  test('not a number', () => {
    expect(get('/square/abc')).toStrictEqual({ status: 400, body: { error: expect.any(String) } });
  });
});

describe('POST /sum', () => {
  test('adds', () => {
    expect(post('/sum', { numbers: [1, 2, 3.5] })).toStrictEqual({ status: 200, body: { sum: 6.5 } });
  });
  test('empty array', () => {
    expect(post('/sum', { numbers: [] }).body).toStrictEqual({ sum: 0 });
  });
  test('a string in the array', () => {
    expect(post('/sum', { numbers: [1, '2'] }).status).toBe(400);
  });
  test('not an array', () => {
    expect(post('/sum', { numbers: 5 }).status).toBe(400);
    expect(post('/sum', {}).status).toBe(400);
  });
});

describe('GET /greet/:name', () => {
  test('greets', () => {
    expect(get('/greet/Rani')).toStrictEqual({ status: 200, body: { greeting: 'Hello, Rani!' } });
  });
  test('shout', () => {
    expect(get('/greet/rani', { shout: 'true' }).body).toStrictEqual({ greeting: 'HELLO, RANI!' });
  });
  test('shout must be exactly "true"', () => {
    expect(get('/greet/rani', { shout: 'no' }).body).toStrictEqual({ greeting: 'Hello, rani!' });
  });
});
