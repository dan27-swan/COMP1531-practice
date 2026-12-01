// Mock Q25 - write HTTP tests that reach 100% statement coverage of server.ts and parking.ts.
import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

describe('parking server', () => {
  test('TODO', () => {
    const res = request('GET', `${URL}/rates`);
    expect(res.statusCode).toBe(200);
  });
});
