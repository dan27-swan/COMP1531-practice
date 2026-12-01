// 07 q1 - write HTTP tests that reach 100% statement coverage of q1_server.ts and q1_rides.ts.
// Check: python3 check.py 07 q1
import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

describe('GET /rides', () => {
  test('lists the rides', () => {
    const res = request('GET', `${URL}/rides`);
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body.toString())).toStrictEqual({ rides: ['coaster', 'carousel', 'dropTower'] });
  });
});

describe('POST /rides/:ride/check', () => {
  // TODO
});
