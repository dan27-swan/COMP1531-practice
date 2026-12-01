// 05 q3 - write tests that catch every buggy version. See README.md.
// Check: python3 check.py 05 q3
import { describe, test, expect, beforeEach } from 'vitest';
import { clear, addBook, borrowBook, returnBook, listAvailable } from './q3_library.ts';

beforeEach(() => {
  clear();
});

describe('addBook', () => {
  test('returns an id', () => {
    expect(addBook('Dune')).toStrictEqual({ bookId: expect.any(Number) });
  });

  // TODO
});

// TODO: borrowBook, returnBook, listAvailable
