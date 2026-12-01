// GIVEN - don't change this file.

export type Rider = { age: number; heightCm: number; withAdult: boolean };
export type Decision = 'allowed' | 'with adult only' | 'too short' | 'unknown ride';

export const RIDES = ['coaster', 'carousel', 'dropTower'];

export function rideDecision(ride: string, rider: Rider): Decision {
  if (ride === 'coaster') {
    if (rider.heightCm < 120) {
      return 'too short';
    }
    if (rider.age < 12 && !rider.withAdult) {
      return 'with adult only';
    }
    return 'allowed';
  } else if (ride === 'carousel') {
    if (rider.age < 4 && !rider.withAdult) {
      return 'with adult only';
    }
    return 'allowed';
  } else if (ride === 'dropTower') {
    if (rider.heightCm < 140) {
      return 'too short';
    }
    return 'allowed';
  }
  return 'unknown ride';
}
