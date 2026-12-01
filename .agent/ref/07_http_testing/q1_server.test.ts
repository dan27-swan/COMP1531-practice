import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

function check(ride: string, body: object) {
  const res = request('POST', `${URL}/rides/${ride}/check`, { json: body });
  return { status: res.statusCode, body: JSON.parse(res.body.toString()) };
}

describe('GET /rides', () => {
  test('lists the rides', () => {
    const res = request('GET', `${URL}/rides`);
    expect(JSON.parse(res.body.toString())).toStrictEqual({ rides: ['coaster', 'carousel', 'dropTower'] });
  });
});

describe('POST /rides/:ride/check', () => {
  test('bad age', () => {
    expect(check('coaster', { age: 0, heightCm: 150, withAdult: false }).status).toBe(400);
  });
  test('bad height', () => {
    expect(check('coaster', { age: 20, heightCm: 'tall', withAdult: false }).status).toBe(400);
  });
  test('bad withAdult', () => {
    expect(check('coaster', { age: 20, heightCm: 150, withAdult: 'yes' }).status).toBe(400);
  });
  test('coaster too short', () => {
    expect(check('coaster', { age: 20, heightCm: 110, withAdult: false }).body).toStrictEqual({ decision: 'too short' });
  });
  test('coaster with adult only', () => {
    expect(check('coaster', { age: 10, heightCm: 130, withAdult: false }).body).toStrictEqual({ decision: 'with adult only' });
  });
  test('coaster allowed', () => {
    expect(check('coaster', { age: 20, heightCm: 150, withAdult: false }).body).toStrictEqual({ decision: 'allowed' });
  });
  test('carousel with adult only', () => {
    expect(check('carousel', { age: 3, heightCm: 90, withAdult: false }).body).toStrictEqual({ decision: 'with adult only' });
  });
  test('carousel allowed', () => {
    expect(check('carousel', { age: 3, heightCm: 90, withAdult: true }).body).toStrictEqual({ decision: 'allowed' });
  });
  test('drop tower too short', () => {
    expect(check('dropTower', { age: 20, heightCm: 130, withAdult: false }).body).toStrictEqual({ decision: 'too short' });
  });
  test('drop tower allowed', () => {
    expect(check('dropTower', { age: 20, heightCm: 150, withAdult: false }).body).toStrictEqual({ decision: 'allowed' });
  });
  test('unknown ride', () => {
    expect(check('teacups', { age: 20, heightCm: 150, withAdult: false }).body).toStrictEqual({ decision: 'unknown ride' });
  });
});
