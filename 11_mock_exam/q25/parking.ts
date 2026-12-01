// GIVEN - don't change this file.

export type Vehicle = 'car' | 'motorbike';
export const RATES: Record<Vehicle, number> = { car: 4, motorbike: 2 };

export function parkingFee(minutes: number, vehicle: Vehicle, weekend: boolean): number {
  if (minutes <= 15) {
    return 0;
  }
  const hours = Math.ceil(minutes / 60);
  let fee = hours * RATES[vehicle];
  if (weekend) {
    fee = Math.min(fee, 20);
  }
  if (fee > 30) {
    fee = 30;
  }
  return fee;
}
