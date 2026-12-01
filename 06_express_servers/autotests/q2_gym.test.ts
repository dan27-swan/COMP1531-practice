import { describe, test, expect, beforeEach } from 'vitest';
import { clear, classCreate, classList, classBook, classCancel, classRemove, HttpError } from '../q2_gym.ts';

function errorOf(fn: () => unknown): { status: number; message: string } | null {
  try {
    fn();
  } catch (e) {
    const err = e as HttpError;
    return { status: err.status, message: err.message };
  }
  return null;
}

beforeEach(() => {
  clear();
});

describe('classCreate', () => {
  test('ids start at 1', () => {
    expect(classCreate('Spin', 10)).toStrictEqual({ classId: 1 });
    expect(classCreate('Yoga', 20)).toStrictEqual({ classId: 2 });
  });
  test('clear resets ids', () => {
    classCreate('Spin', 10);
    clear();
    expect(classCreate('Yoga', 20)).toStrictEqual({ classId: 1 });
  });
  test('invalid name', () => {
    expect(errorOf(() => classCreate('   ', 10))).toStrictEqual({ status: 400, message: 'Invalid name' });
  });
  test('invalid capacity', () => {
    expect(errorOf(() => classCreate('Spin', 0))).toStrictEqual({ status: 400, message: 'Invalid capacity' });
    expect(errorOf(() => classCreate('Spin', 51))).toStrictEqual({ status: 400, message: 'Invalid capacity' });
    expect(errorOf(() => classCreate('Spin', 2.5))).toStrictEqual({ status: 400, message: 'Invalid capacity' });
  });
  test('capacity limits are inclusive', () => {
    expect(classCreate('A', 1)).toStrictEqual({ classId: 1 });
    expect(classCreate('B', 50)).toStrictEqual({ classId: 2 });
  });
  test('duplicate names ignore case and spaces', () => {
    classCreate('Spin', 10);
    expect(errorOf(() => classCreate('  spin ', 5))).toStrictEqual({ status: 400, message: 'Class already exists' });
  });
  test('name is checked before capacity', () => {
    expect(errorOf(() => classCreate('', 0))?.message).toBe('Invalid name');
  });
});

describe('classList', () => {
  test('empty', () => {
    expect(classList()).toStrictEqual({ classes: [] });
  });
  test('trimmed names and spots left', () => {
    const { classId } = classCreate('  Spin  ', 2);
    classCreate('Yoga', 5);
    classBook(classId, 'z1');
    expect(classList()).toStrictEqual({
      classes: [
        { classId: 1, name: 'Spin', spotsLeft: 1 },
        { classId: 2, name: 'Yoga', spotsLeft: 5 },
      ],
    });
  });
});

describe('classBook', () => {
  test('no such class (404)', () => {
    expect(errorOf(() => classBook(99, 'z1'))).toStrictEqual({ status: 404, message: 'No such class' });
  });
  test('invalid member', () => {
    const { classId } = classCreate('Spin', 2);
    expect(errorOf(() => classBook(classId, '  '))).toStrictEqual({ status: 400, message: 'Invalid member' });
  });
  test('already booked', () => {
    const { classId } = classCreate('Spin', 2);
    classBook(classId, 'z1');
    expect(errorOf(() => classBook(classId, 'z1'))).toStrictEqual({ status: 400, message: 'Already booked' });
  });
  test('full', () => {
    const { classId } = classCreate('Spin', 1);
    expect(classBook(classId, 'z1')).toStrictEqual({});
    expect(errorOf(() => classBook(classId, 'z2'))).toStrictEqual({ status: 400, message: 'Class is full' });
  });
  test('already booked is checked before full', () => {
    const { classId } = classCreate('Spin', 1);
    classBook(classId, 'z1');
    expect(errorOf(() => classBook(classId, 'z1'))?.message).toBe('Already booked');
  });
});

describe('classCancel and classRemove', () => {
  test('cancel frees a spot', () => {
    const { classId } = classCreate('Spin', 1);
    classBook(classId, 'z1');
    expect(classCancel(classId, 'z1')).toStrictEqual({});
    expect(classList().classes[0]?.spotsLeft).toBe(1);
    expect(classBook(classId, 'z2')).toStrictEqual({});
  });
  test('cancel errors', () => {
    const { classId } = classCreate('Spin', 1);
    expect(errorOf(() => classCancel(99, 'z1'))).toStrictEqual({ status: 404, message: 'No such class' });
    expect(errorOf(() => classCancel(classId, 'z1'))).toStrictEqual({ status: 400, message: 'Not booked' });
  });
  test('remove', () => {
    const { classId } = classCreate('Spin', 1);
    classCreate('Yoga', 1);
    expect(classRemove(classId)).toStrictEqual({});
    expect(classList().classes.map(c => c.name)).toStrictEqual(['Yoga']);
    expect(errorOf(() => classRemove(classId))).toStrictEqual({ status: 404, message: 'No such class' });
  });
  test('a removed name can be reused', () => {
    const { classId } = classCreate('Spin', 1);
    classRemove(classId);
    expect(classCreate('Spin', 3)).toStrictEqual({ classId: 2 });
  });
});
