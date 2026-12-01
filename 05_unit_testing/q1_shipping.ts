// GIVEN - don't change this file. Write your tests in q1_shipping.test.ts.

export type Zone = 'metro' | 'regional' | 'international';

export function shippingCost(weightKg: number, zone: Zone, express: boolean): number {
  if (weightKg <= 0) {
    throw new Error('Weight must be positive');
  }
  let cost;
  if (zone === 'metro') {
    cost = 10;
  } else if (zone === 'regional') {
    cost = 15;
  } else {
    cost = 40;
  }
  if (weightKg > 20) {
    cost += 25;
  } else if (weightKg > 5) {
    cost += 10;
  }
  if (express && zone !== 'international') {
    cost *= 2;
  }
  return cost;
}

export function freeShipping(total: number, member: boolean): boolean {
  return member ? total >= 50 : total >= 100;
}
