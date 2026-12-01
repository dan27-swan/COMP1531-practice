import { describe, test, expect } from 'vitest';
import { average, teamName, best, addScore, Player } from '../q2_players.ts';

const ana: Player = { name: 'Ana', scores: [10, 20, 30], team: 'Kestrels' };
const bo: Player = { name: 'Bo', scores: [] };
const cy: Player = { name: 'Cy', scores: [25, 25], team: 'owls' };

describe('players', () => {
  test('average', () => {
    expect(average(ana)).toBe(20);
    expect(average(cy)).toBe(25);
  });
  test('average with no scores is 0', () => {
    expect(average(bo)).toBe(0);
  });
  test('teamName', () => {
    expect(teamName(ana)).toBe('KESTRELS');
    expect(teamName(bo)).toBe('FREE AGENT');
  });
  test('best', () => {
    expect(best([ana, bo, cy])).toBe('Cy');
  });
  test('addScore adds a number and returns a new player', () => {
    const updated = addScore(bo, 7);
    expect(updated.scores).toStrictEqual([7]);
    expect(bo.scores).toStrictEqual([]);
    expect(average(updated)).toBe(7);
  });
});
