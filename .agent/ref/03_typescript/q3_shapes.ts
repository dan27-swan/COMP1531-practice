export type Circle = { kind: 'circle'; radius: number };
export type Rectangle = { kind: 'rectangle'; width: number; height: number };
export type Triangle = { kind: 'triangle'; base: number; height: number };
export type Shape = Circle | Rectangle | Triangle;

export type Grade = 'HD' | 'DN' | 'CR' | 'PS' | 'FL';

const round2 = (x: number) => Math.round(x * 100) / 100;

export function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return round2(Math.PI * shape.radius ** 2);
    case 'rectangle':
      return round2(shape.width * shape.height);
    case 'triangle':
      return round2(0.5 * shape.base * shape.height);
  }
}

export function describeId(id: string | number): string {
  if (typeof id === 'number') {
    return '#' + String(id).padStart(4, '0');
  }
  return id.toUpperCase();
}

export function parseScore(input: string): number | null {
  if (!/^\d+$/.test(input)) {
    return null;
  }
  const n = Number(input);
  return n <= 100 ? n : null;
}

export function toGrade(score: number): Grade {
  if (score >= 85) return 'HD';
  if (score >= 75) return 'DN';
  if (score >= 65) return 'CR';
  if (score >= 50) return 'PS';
  return 'FL';
}
