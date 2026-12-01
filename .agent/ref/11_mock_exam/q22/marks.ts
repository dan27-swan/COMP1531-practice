export type StudentMark = { zid: string; name: string; mark: number };
export type Grade = 'HD' | 'DN' | 'CR' | 'PS' | 'FL';

export function parseLine(line: string): StudentMark {
  const fields = line.split(',').map(f => f.trim());
  if (fields.length !== 3) {
    throw new Error('Wrong number of fields');
  }
  const [zid = '', name = '', markText = ''] = fields;
  if (!/^z\d{7}$/.test(zid)) {
    throw new Error('Bad zID');
  }
  if (name === '') {
    throw new Error('Missing name');
  }
  if (!/^\d+$/.test(markText) || Number(markText) > 100) {
    throw new Error('Bad mark');
  }
  return { zid, name, mark: Number(markText) };
}

function validMarks(lines: string[]): { marks: number[]; invalid: number } {
  const marks: number[] = [];
  let invalid = 0;
  for (const line of lines) {
    if (line.trim() === '') {
      continue;
    }
    try {
      marks.push(parseLine(line).mark);
    } catch {
      invalid += 1;
    }
  }
  return { marks, invalid };
}

export function summarise(lines: string[]): { count: number; average: number; invalid: number } {
  const { marks, invalid } = validMarks(lines);
  const average = marks.length === 0 ? 0 : Math.round((marks.reduce((a, b) => a + b, 0) / marks.length) * 10) / 10;
  return { count: marks.length, average, invalid };
}

function toGrade(mark: number): Grade {
  if (mark >= 85) return 'HD';
  if (mark >= 75) return 'DN';
  if (mark >= 65) return 'CR';
  if (mark >= 50) return 'PS';
  return 'FL';
}

export function gradeCounts(lines: string[]): Record<Grade, number> {
  const counts: Record<Grade, number> = { HD: 0, DN: 0, CR: 0, PS: 0, FL: 0 };
  for (const mark of validMarks(lines).marks) {
    counts[toGrade(mark)] += 1;
  }
  return counts;
}
