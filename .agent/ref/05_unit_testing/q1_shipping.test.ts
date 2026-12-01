import { describe, test, expect } from 'vitest';
import { shippingCost, freeShipping } from './q1_shipping.ts';

describe('shippingCost', () => {
  test('zero weight throws', () => {
    expect(() => shippingCost(0, 'metro', false)).toThrow('Weight must be positive');
  });
  test('light metro', () => {
    expect(shippingCost(2, 'metro', false)).toBe(10);
  });
  test('medium regional', () => {
    expect(shippingCost(6, 'regional', false)).toBe(25);
  });
  test('heavy international', () => {
    expect(shippingCost(21, 'international', false)).toBe(65);
  });
  test('express metro doubles', () => {
    expect(shippingCost(2, 'metro', true)).toBe(20);
  });
  test('express international does not double', () => {
    expect(shippingCost(2, 'international', true)).toBe(40);
  });
});

describe('freeShipping', () => {
  test('member at 50', () => {
    expect(freeShipping(50, true)).toBe(true);
  });
  test('non-member at 99', () => {
    expect(freeShipping(99, false)).toBe(false);
  });
});
