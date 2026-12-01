// Mock Q22 - see QUESTION.md

export type StudentMark = { zid: string; name: string; mark: number };
export type Grade = 'HD' | 'DN' | 'CR' | 'PS' | 'FL';

export function parseLine(line: string): StudentMark {
  // TODO
  return { zid: '', name: '', mark: -1 };
}

export function summarise(lines: string[]): { count: number; average: number; invalid: number } {
  // TODO
  return { count: -1, average: -1, invalid: -1 };
}

export function gradeCounts(lines: string[]): Record<Grade, number> {
  // TODO
  return { HD: -1, DN: -1, CR: -1, PS: -1, FL: -1 };
}
