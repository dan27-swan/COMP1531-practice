import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

type Method = 'GET' | 'POST' | 'DELETE';
function call(method: Method, path: string, data: object = {}) {
  const options = method === 'POST' ? { json: data } : { qs: data };
  const res = request(method, `${URL}${path}`, options);
  return { status: res.statusCode, body: JSON.parse(res.body.toString()) };
}
const ERROR = { error: expect.any(String) };

beforeEach(() => {
  call('DELETE', '/clear');
});

describe('products', () => {
  test('price boundary', () => {
    expect(call('POST', '/products', { name: 'Free', price: 0 })).toStrictEqual({ status: 400, body: ERROR });
    expect(call('POST', '/products', { name: 'Cheap', price: 0.01 })).toStrictEqual({ status: 200, body: { productId: 1 } });
  });
  test('blank name', () => {
    expect(call('POST', '/products', { name: '  ', price: 1 })).toStrictEqual({ status: 400, body: ERROR });
  });
  test('sorted cheapest first, maxPrice inclusive', () => {
    call('POST', '/products', { name: 'Book', price: 20 });
    call('POST', '/products', { name: 'Pen', price: 2 });
    call('POST', '/products', { name: 'Bag', price: 35 });
    expect(call('GET', '/products').body).toStrictEqual({
      products: [
        { productId: 2, name: 'Pen', price: 2 },
        { productId: 1, name: 'Book', price: 20 },
        { productId: 3, name: 'Bag', price: 35 },
      ],
    });
    expect(call('GET', '/products', { maxPrice: '20' }).body.products.map((p: { name: string }) => p.name))
      .toStrictEqual(['Pen', 'Book']);
    expect(call('GET', '/products', { maxPrice: 'cheap' })).toStrictEqual({ status: 400, body: ERROR });
  });
});

describe('cart', () => {
  test('missing product is 404, bad quantity is 400', () => {
    call('POST', '/products', { name: 'Pen', price: 2 });
    expect(call('POST', '/cart', { productId: 9, quantity: 1 })).toStrictEqual({ status: 404, body: ERROR });
    expect(call('POST', '/cart', { productId: 1, quantity: 0 })).toStrictEqual({ status: 400, body: ERROR });
  });
  test('quantities add up, total uses price x quantity', () => {
    call('POST', '/products', { name: 'Pen', price: 2.5 });
    call('POST', '/products', { name: 'Book', price: 20 });
    call('POST', '/cart', { productId: 1, quantity: 2 });
    call('POST', '/cart', { productId: 2, quantity: 1 });
    call('POST', '/cart', { productId: 1, quantity: 3 });
    expect(call('GET', '/cart').body).toStrictEqual({
      items: [{ productId: 1, quantity: 5 }, { productId: 2, quantity: 1 }],
      total: 32.5,
    });
  });
  test('clear empties the cart and resets ids', () => {
    call('POST', '/products', { name: 'Pen', price: 2 });
    call('POST', '/cart', { productId: 1, quantity: 1 });
    call('DELETE', '/clear');
    expect(call('GET', '/cart').body).toStrictEqual({ items: [], total: 0 });
    expect(call('POST', '/products', { name: 'Book', price: 20 }).body).toStrictEqual({ productId: 1 });
  });
});
