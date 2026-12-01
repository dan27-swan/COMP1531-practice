import { describe, test, expect, beforeEach } from 'vitest';
import { clear, addBook, borrowBook, returnBook, listAvailable } from './q3_library.ts';

beforeEach(() => {
  clear();
});

describe('addBook', () => {
  test('ids start at 1 and increase', () => {
    expect(addBook('Dune')).toStrictEqual({ bookId: 1 });
    expect(addBook('Emma')).toStrictEqual({ bookId: 2 });
  });
  test('clear resets ids', () => {
    addBook('Dune');
    clear();
    expect(addBook('Emma')).toStrictEqual({ bookId: 1 });
    expect(listAvailable()).toStrictEqual(['Emma']);
  });
  test('titles are trimmed', () => {
    addBook('  Dune  ');
    expect(listAvailable()).toStrictEqual(['Dune']);
  });
  test('empty or blank titles', () => {
    expect(() => addBook('')).toThrow('Invalid title');
    expect(() => addBook('   ')).toThrow('Invalid title');
  });
});

describe('borrow and return', () => {
  test('borrowed books disappear from the list', () => {
    const { bookId } = addBook('Dune');
    addBook('Emma');
    borrowBook(bookId, 'z1');
    expect(listAvailable()).toStrictEqual(['Emma']);
    returnBook(bookId);
    expect(listAvailable()).toStrictEqual(['Dune', 'Emma']);
  });
  test('missing books', () => {
    expect(() => borrowBook(99, 'z1')).toThrow('No such book');
    expect(() => returnBook(99)).toThrow('No such book');
  });
  test('borrow twice', () => {
    const { bookId } = addBook('Dune');
    borrowBook(bookId, 'z1');
    expect(() => borrowBook(bookId, 'z2')).toThrow('Already borrowed');
  });
  test('return twice', () => {
    const { bookId } = addBook('Dune');
    expect(() => returnBook(bookId)).toThrow('Not borrowed');
  });
});
