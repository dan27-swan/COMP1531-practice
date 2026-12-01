import { describe, test, expect } from 'vitest';
import { parseLine, summarise, gradeCounts } from '../marks.ts';

describe('parseLine', () => {
  test('trims and converts', () => {
    expect(parseLine(' z1234567 , Rani , 85 ')).toStrictEqual({ zid: 'z1234567', name: 'Rani', mark: 85 });
  });
  test('field count', () => {
    expect(() => parseLine('z1234567,Rani')).toThrow('Wrong number of fields');
    expect(() => parseLine('z1234567,Rani,85,extra')).toThrow('Wrong number of fields');
  });
  test('zID', () => {
    for (const bad of ['z123,R,85', 'Z1234567,R,85', 'z12345678,R,85', '1234567,R,85', 'z123456a,R,85']) {
      expect(() => parseLine(bad)).toThrow('Bad zID');
    }
  });
  test('name', () => {
    expect(() => parseLine('z1234567,   ,85')).toThrow('Missing name');
  });
  test('mark', () => {
    for (const bad of ['z1234567,R,101', 'z1234567,R,-1', 'z1234567,R,8.5', 'z1234567,R,', 'z1234567,R,abc']) {
      expect(() => parseLine(bad)).toThrow('Bad mark');
    }
    expect(parseLine('z1234567,R,0').mark).toBe(0);
    expect(parseLine('z1234567,R,100').mark).toBe(100);
  });
  test('order of checks', () => {
    expect(() => parseLine('bad,,999')).toThrow('Bad zID');
    expect(() => parseLine('z1234567,,999')).toThrow('Missing name');
  });
});

describe('summarise', () => {
  test('example', () => {
    expect(summarise(['z1111111,A,80', 'oops', '', 'z2222222,B,75'])).toStrictEqual({ count: 2, average: 77.5, invalid: 1 });
  });
  test('rounds to 1 decimal place', () => {
    expect(summarise(['z1111111,A,70', 'z2222222,B,70', 'z3333333,C,71']).average).toBe(70.3);
  });
  test('nothing valid', () => {
    expect(summarise(['', 'x'])).toStrictEqual({ count: 0, average: 0, invalid: 1 });
  });
});

describe('gradeCounts', () => {
  test('all five keys', () => {
    expect(gradeCounts(['z1111111,A,80'])).toStrictEqual({ HD: 0, DN: 1, CR: 0, PS: 0, FL: 0 });
  });
  test('boundaries and skipping', () => {
    const lines = ['z1111111,A,85', 'z2222222,B,84', 'z3333333,C,65', 'z4444444,D,50', 'z5555555,E,49', 'nope', ''];
    expect(gradeCounts(lines)).toStrictEqual({ HD: 1, DN: 1, CR: 1, PS: 1, FL: 1 });
  });
});
