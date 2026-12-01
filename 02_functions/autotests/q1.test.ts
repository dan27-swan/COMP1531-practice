import { describe, test, expect } from 'vitest';
import { paidTotal, customers, countByStatus, biggestOrder, Order } from '../q1_orders.ts';

const orders: Order[] = [
  { id: 1, customer: 'Rani', amount: 30, status: 'paid' },
  { id: 2, customer: 'Bob', amount: 12.5, status: 'pending' },
  { id: 3, customer: 'Rani', amount: 20, status: 'paid' },
  { id: 4, customer: 'Amy', amount: 30, status: 'refunded' },
  { id: 5, customer: 'Bob', amount: 7.25, status: 'paid' },
];

describe('paidTotal', () => {
  test('only paid orders', () => {
    expect(paidTotal(orders)).toBe(57.25);
  });
  test('none', () => {
    expect(paidTotal([])).toBe(0);
    expect(paidTotal([{ id: 1, customer: 'x', amount: 5, status: 'pending' }])).toBe(0);
  });
});

describe('customers', () => {
  test('unique and sorted', () => {
    expect(customers(orders)).toStrictEqual(['Amy', 'Bob', 'Rani']);
  });
  test('empty', () => {
    expect(customers([])).toStrictEqual([]);
  });
});

describe('countByStatus', () => {
  test('counts', () => {
    expect(countByStatus(orders)).toStrictEqual({ paid: 3, pending: 1, refunded: 1 });
  });
  test('statuses that never appear are left out', () => {
    expect(countByStatus(orders.slice(0, 2))).toStrictEqual({ paid: 1, pending: 1 });
  });
  test('empty', () => {
    expect(countByStatus([])).toStrictEqual({});
  });
});

describe('biggestOrder', () => {
  test('first of the tied largest', () => {
    expect(biggestOrder(orders)).toStrictEqual(orders[0]);
  });
  test('largest last', () => {
    expect(biggestOrder([...orders, { id: 6, customer: 'Z', amount: 99, status: 'pending' }])?.id).toBe(6);
  });
  test('empty', () => {
    expect(biggestOrder([])).toBeNull();
  });
});
