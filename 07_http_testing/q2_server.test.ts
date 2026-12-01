// 07 q2 - write HTTP tests that catch every buggy server. See README.md.
// Check: python3 check.py 07 q2
import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

type Method = 'GET' | 'POST' | 'DELETE';
function call(method: Method, path: string, data: object = {}) {
  const options = method === 'POST' ? { json: data } : { qs: data };
  const res = request(method, `${URL}${path}`, options);
  return { status: res.statusCode, body: JSON.parse(res.body.toString()) };
}

beforeEach(() => {
  call('DELETE', '/clear');
});

describe('POST /products', () => {
  test('adds a product', () => {
    expect(call('POST', '/products', { name: 'Pen', price: 2.5 })).toStrictEqual({ status: 200, body: { productId: 1 } });
  });

  // TODO
});

// TODO: GET /products, POST /cart, GET /cart, DELETE /clear
