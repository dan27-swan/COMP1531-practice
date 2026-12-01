// 06 q3 a) - the backend. See README.md.
// Check: python3 check.py 06 q3
import crypto from 'crypto';

// GIVEN
export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type User = { userId: number; email: string; salt: string; passwordHash: string };
type Note = { noteId: number; ownerId: number; text: string };

let users: User[] = [];
let notes: Note[] = [];
let sessions: Record<string, number> = {}; // token -> userId
let nextUserId = 1;
let nextNoteId = 1;

export function clear(): Record<string, never> {
  users = [];
  notes = [];
  sessions = {};
  nextUserId = 1;
  nextNoteId = 1;
  return {};
}

// GIVEN (used by the autotests to check what you stored). Don't change it.
export function debugUser(email: string): { email: string; salt: string; passwordHash: string } | undefined {
  const user = users.find(u => u.email === email.toLowerCase());
  return user && { email: user.email, salt: user.salt, passwordHash: user.passwordHash };
}

// Hint: crypto.createHash('sha256'), crypto.randomBytes(16).toString('hex'), crypto.randomUUID()

export function register(email: string, password: string): { token: string } {
  // TODO
  return { token: '' };
}

export function login(email: string, password: string): { token: string } {
  // TODO
  return { token: '' };
}

export function logout(token: string): Record<string, never> {
  // TODO
  return {};
}

export function noteCreate(token: string, text: string): { noteId: number } {
  // TODO
  return { noteId: -1 };
}

export function noteList(token: string): { notes: { noteId: number; text: string }[] } {
  // TODO
  return { notes: [] };
}

export function noteDelete(token: string, noteId: number): Record<string, never> {
  // TODO
  return {};
}
