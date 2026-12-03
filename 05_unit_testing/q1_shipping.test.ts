// 05 q1 - write tests that reach 100% coverage of q1_shipping.ts. See README.md.
// Check: python3 check.py 05 q1
import { describe, test, expect } from 'vitest';
import { shippingCost, freeShipping } from './q1_shipping.ts';

describe('shippingCost', () => {
  test('light metro parcel, not express', () => {
    expect(shippingCost(2, 'metro', false)).toBe(10);
  });
  test('light regional parcel, not express', () => {
    expect(shippingCost(2, 'regional', false)).toBe(15);
  });
  test('light international parcel, not express', () => {
    expect(shippingCost(2, 'international', false)).toBe(40);
  });
  test('moderate metro parcel, not express', () => {
    expect(shippingCost(6, 'metro', false)).toBe(20);
  })
  test('moderate regional parcel, not express', () => {
    expect(shippingCost(6, 'regional', false)).toBe(25);
  });
  test('moderate international parcel, not express', () => {
    expect(shippingCost(6, 'international', false)).toBe(50);
  });
  test('heavy metro parcel, not express', () => {
    expect(shippingCost(25, 'metro', false)).toBe(35);
  })
  test('heavy regional parcel, not express', () => {
    expect(shippingCost(25, 'regional', false)).toBe(40);
  });
  test('heavy international parcel, not express', () => {
    expect(shippingCost(25, 'international', false)).toBe(65);
  });
    test('heavy metro parcel, express', () => {
    expect(shippingCost(25, 'metro', true)).toBe(70);
  })
  test('heavy regional parcel, express', () => {
    expect(shippingCost(25, 'regional', true)).toBe(80);
  });
  test('heavy international parcel, express', () => {
    expect(shippingCost(25, 'international', true)).toBe(65);
  });

  test('Invalid weight range', () => {
    expect(() => shippingCost(-1, 'metro', false)).toThrow('Weight must be positive');
  })

  // TODO: more tests
});

describe('freeShipping', () => {
  // TODO
  test('Member Shipping - 50 kg', () => {
    expect(freeShipping(50, true)).toEqual(true);
  });
  test('Member Shipping - 49 kg', () => {
    expect(freeShipping(49, true)).toEqual(false);
  });

  test.each([
    {total: 50, expected: false},
    {total: 49,expected: false},
    {total: 100, expected: true}
  ])(`Non-Member Shipping $total kg`, ({ total, expected}) => {
    expect(freeShipping(total, false)).toBe(expected);
  });
});
