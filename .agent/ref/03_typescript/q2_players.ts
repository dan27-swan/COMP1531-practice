export type Player = { name: string; scores: number[]; team?: string };

export function average(player: Player): number {
  if (player.scores.length === 0) {
    return 0;
  }
  const total = player.scores.reduce((a, b) => a + b, 0);
  return total / player.scores.length;
}

export function teamName(player: Player): string {
  return player.team === undefined ? 'FREE AGENT' : player.team.toUpperCase();
}

export function best(players: Player[]): string {
  let bestName = '';
  let bestAverage = -1;
  for (const p of players) {
    const avg = average(p);
    if (avg > bestAverage) {
      bestAverage = avg;
      bestName = p.name;
    }
  }
  return bestName;
}

export function addScore(player: Player, score: number): Player {
  return { ...player, scores: [...player.scores, score] };
}
