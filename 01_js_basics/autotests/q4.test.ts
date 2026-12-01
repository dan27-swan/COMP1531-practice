import { describe, test, expect } from 'vitest';
import { groupByTutorial, topStudents, averageByTutorial, Student } from '../q4_objects.ts';

const students: Student[] = [
  { name: 'Rani', score: 91, tutorial: 'W11A' },
  { name: 'Yuchao', score: 50, tutorial: 'T09B' },
  { name: 'Giuliana', score: 91, tutorial: 'W11A' },
  { name: 'Shaveen', score: 77, tutorial: 'T09B' },
  { name: 'Abdallah', score: 64, tutorial: 'H13C' },
];

describe('groupByTutorial', () => {
  test('groups in input order', () => {
    expect(groupByTutorial(students)).toStrictEqual({
      W11A: ['Rani', 'Giuliana'],
      T09B: ['Yuchao', 'Shaveen'],
      H13C: ['Abdallah'],
    });
  });
  test('empty', () => {
    expect(groupByTutorial([])).toStrictEqual({});
  });
});

describe('topStudents', () => {
  test('ties broken alphabetically', () => {
    expect(topStudents(students, 2)).toStrictEqual(['Giuliana', 'Rani']);
  });
  test('top 3', () => {
    expect(topStudents(students, 3)).toStrictEqual(['Giuliana', 'Rani', 'Shaveen']);
  });
  test('n bigger than the list', () => {
    expect(topStudents(students, 10)).toStrictEqual(['Giuliana', 'Rani', 'Shaveen', 'Abdallah', 'Yuchao']);
  });
  test('n = 0', () => {
    expect(topStudents(students, 0)).toStrictEqual([]);
  });
  test("doesn't change the input", () => {
    const copy = students.map(s => ({ ...s }));
    topStudents(students, 3);
    expect(students).toStrictEqual(copy);
  });
});

describe('averageByTutorial', () => {
  test('averages', () => {
    expect(averageByTutorial(students)).toStrictEqual({ W11A: 91, T09B: 63.5, H13C: 64 });
  });
  test('rounded to 2 decimal places', () => {
    const three: Student[] = [
      { name: 'a', score: 70, tutorial: 'X' },
      { name: 'b', score: 70, tutorial: 'X' },
      { name: 'c', score: 71, tutorial: 'X' },
    ];
    expect(averageByTutorial(three)).toStrictEqual({ X: 70.33 });
  });
  test('empty', () => {
    expect(averageByTutorial([])).toStrictEqual({});
  });
});
