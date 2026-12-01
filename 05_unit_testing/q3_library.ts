// GIVEN - don't change this file. Write your tests in q3_library.test.ts.

type Book = { bookId: number; title: string; borrowedBy: string | null };

let books: Book[] = [];
let nextId = 1;

export function clear(): void {
  books = [];
  nextId = 1;
}

export function addBook(title: string): { bookId: number } {
  const trimmed = title.trim();
  if (trimmed === '') {
    throw new Error('Invalid title');
  }
  const book = { bookId: nextId, title: trimmed, borrowedBy: null };
  nextId += 1;
  books.push(book);
  return { bookId: book.bookId };
}

function find(bookId: number): Book {
  const book = books.find(b => b.bookId === bookId);
  if (book === undefined) {
    throw new Error('No such book');
  }
  return book;
}

export function borrowBook(bookId: number, member: string): void {
  const book = find(bookId);
  if (book.borrowedBy !== null) {
    throw new Error('Already borrowed');
  }
  book.borrowedBy = member;
}

export function returnBook(bookId: number): void {
  const book = find(bookId);
  if (book.borrowedBy === null) {
    throw new Error('Not borrowed');
  }
  book.borrowedBy = null;
}

export function listAvailable(): string[] {
  return books.filter(b => b.borrowedBy === null).map(b => b.title);
}
