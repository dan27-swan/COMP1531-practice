import { describe, test, expect } from 'vitest';
import { area, describeId, parseScore, toGrade, Shape, Grade } from '../q3_shapes.ts';

describe('area', () => {
  test('circle', () => {
    const c: Shape = { kind: 'circle', radius: 1 };
    expect(area(c)).toBe(3.14);
    expect(area({ kind: 'circle', radius: 2.5 })).toBe(19.63);
  });
  test('rectangle', () => {
    expect(area({ kind: 'rectangle', width: 3, height: 4.5 })).toBe(13.5);
  });
  test('triangle', () => {
    expect(area({ kind: 'triangle', base: 5, height: 3 })).toBe(7.5);
  });
});

describe('describeId', () => {
  test('numbers are padded', () => {
    expect(describeId(7)).toBe('#0007');
    expect(describeId(1234)).toBe('#1234');
    expect(describeId(12345)).toBe('#12345');
  });
  test('strings are upper-cased', () => {
    expect(describeId('ab12')).toBe('AB12');
  });
});

describe('parseScore', () => {
  test('valid', () => {
    expect(parseScore('85')).toBe(85);
    expect(parseScore('0')).toBe(0);
    expect(parseScore('100')).toBe(100);
  });
  test('invalid', () => {
    for (const bad of ['', 'abc', '85.5', '101', '-1', ' 50', '5e1']) {
      expect(parseScore(bad)).toBeNull();
    }
  });
});

describe('toGrade', () => {
  test('boundaries', () => {
    const cases: [number, Grade][] = [[85, 'HD'], [84, 'DN'], [75, 'DN'], [74, 'CR'], [65, 'CR'], [64, 'PS'], [50, 'PS'], [49, 'FL']];
    for (const [score, grade] of cases) {
      expect(toGrade(score)).toBe(grade);
    }
  });
});
