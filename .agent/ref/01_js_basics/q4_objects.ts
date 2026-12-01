export type Student = { name: string; score: number; tutorial: string };

export function groupByTutorial(students: Student[]): Record<string, string[]> {
  const groups: Record<string, string[]> = {};
  for (const s of students) {
    (groups[s.tutorial] ??= []).push(s.name);
  }
  return groups;
}

export function topStudents(students: Student[], n: number): string[] {
  return [...students]
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, n)
    .map(s => s.name);
}

export function averageByTutorial(students: Student[]): Record<string, number> {
  const totals: Record<string, { sum: number; count: number }> = {};
  for (const s of students) {
    const t = (totals[s.tutorial] ??= { sum: 0, count: 0 });
    t.sum += s.score;
    t.count += 1;
  }
  const out: Record<string, number> = {};
  for (const [tutorial, { sum, count }] of Object.entries(totals)) {
    out[tutorial] = Math.round((sum / count) * 100) / 100;
  }
  return out;
}
