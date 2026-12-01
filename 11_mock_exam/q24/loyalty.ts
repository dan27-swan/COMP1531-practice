// GIVEN - don't change this file. Write your tests in loyalty.test.ts.

export type Tier = 'bronze' | 'silver' | 'gold';

export function tierFor(points: number): Tier {
  if (points >= 1000) {
    return 'gold';
  }
  if (points >= 300) {
    return 'silver';
  }
  return 'bronze';
}

export function pointsEarned(spend: number, tier: Tier, promo: boolean): number {
  if (spend < 0) {
    throw new Error('Invalid spend');
  }
  let rate = 1;
  if (tier === 'silver') {
    rate = 1.5;
  } else if (tier === 'gold') {
    rate = 2;
  }
  let points = Math.floor(spend * rate);
  if (promo) {
    points += 50;
  }
  return points;
}

export function redeem(points: number, cost: number): number {
  if (cost > points) {
    throw new Error('Not enough points');
  }
  return points - cost;
}
