// 03 q3 - Unions, literals and narrowing. See README.md.
// Check: python3 check.py 03 q3

export type Circle = { kind: 'circle'; radius: number };
export type Rectangle = { kind: 'rectangle'; width: number; height: number };
export type Triangle = { kind: 'triangle'; base: number; height: number };
export type Shape = Circle | Rectangle | Triangle;

export type Grade = 'HD' | 'DN' | 'CR' | 'PS' | 'FL';

export function area(shape: Shape): number {
  // TODO
  return 0;
}

export function describeId(id: string | number): string {
  // TODO
  return '';
}

export function parseScore(input: string): number | null {
  // TODO
  return null;
}

export function toGrade(score: number): Grade {
  // TODO
  return 'FL';
}
