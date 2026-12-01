// 05 q1 - write tests that reach 100% coverage of q1_shipping.ts. See README.md.
// Check: python3 check.py 05 q1
import { describe, test, expect } from 'vitest';
import { shippingCost, freeShipping } from './q1_shipping.ts';

describe('shippingCost', () => {
  test('light metro parcel, not express', () => {
    expect(shippingCost(2, 'metro', false)).toBe(10);
  });

  // TODO: more tests
});

describe('freeShipping', () => {
  // TODO
});
