import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

function fee(body: object) {
  const res = request('POST', `${URL}/fee`, { json: body });
  return { status: res.statusCode, body: JSON.parse(res.body.toString()) };
}

describe('parking server', () => {
  test('rates', () => {
    expect(JSON.parse(request('GET', `${URL}/rates`).body.toString())).toStrictEqual({ car: 4, motorbike: 2 });
  });
  test('400s', () => {
    expect(fee({ minutes: -1, vehicle: 'car', weekend: false }).status).toBe(400);
    expect(fee({ minutes: 10, vehicle: 'truck', weekend: false }).status).toBe(400);
    expect(fee({ minutes: 10, vehicle: 'car', weekend: 'no' }).status).toBe(400);
  });
  test('free under 15 minutes', () => {
    expect(fee({ minutes: 15, vehicle: 'car', weekend: false }).body).toStrictEqual({ fee: 0 });
  });
  test('weekend cap', () => {
    expect(fee({ minutes: 600, vehicle: 'car', weekend: true }).body).toStrictEqual({ fee: 20 });
  });
  test('daily cap', () => {
    expect(fee({ minutes: 600, vehicle: 'car', weekend: false }).body).toStrictEqual({ fee: 30 });
  });
});
