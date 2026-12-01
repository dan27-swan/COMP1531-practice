import { describe, test, expect } from 'vitest';
import { tierFor, pointsEarned, redeem } from './loyalty.ts';

describe('tierFor', () => {
  test('gold', () => {
    expect(tierFor(1000)).toBe('gold');
  });
  test('silver', () => {
    expect(tierFor(300)).toBe('silver');
  });
  test('bronze', () => {
    expect(tierFor(299)).toBe('bronze');
  });
});

describe('pointsEarned', () => {
  test('negative spend', () => {
    expect(() => pointsEarned(-1, 'bronze', false)).toThrow('Invalid spend');
  });
  test('bronze, no promo', () => {
    expect(pointsEarned(10.5, 'bronze', false)).toBe(10);
  });
  test('silver with promo', () => {
    expect(pointsEarned(10, 'silver', true)).toBe(65);
  });
  test('gold', () => {
    expect(pointsEarned(10, 'gold', false)).toBe(20);
  });
});

describe('redeem', () => {
  test('enough', () => {
    expect(redeem(100, 40)).toBe(60);
  });
  test('not enough', () => {
    expect(() => redeem(10, 40)).toThrow('Not enough points');
  });
});
