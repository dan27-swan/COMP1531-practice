import crypto from 'crypto';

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
let sessions: Record<string, number> = {};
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

export function debugUser(email: string): { email: string; salt: string; passwordHash: string } | undefined {
  const user = users.find(u => u.email === email.toLowerCase());
  return user && { email: user.email, salt: user.salt, passwordHash: user.passwordHash };
}

function hash(salt: string, password: string): string {
  return crypto.createHash('sha256').update(salt + password).digest('hex');
}

function newSession(userId: number): { token: string } {
  const token = crypto.randomUUID();
  sessions[token] = userId;
  return { token };
}

function userIdFromToken(token: string): number {
  const userId = typeof token === 'string' ? sessions[token] : undefined;
  if (userId === undefined) {
    throw new HttpError(401, 'Invalid token');
  }
  return userId;
}

export function register(email: string, password: string): { token: string } {
  if (typeof email !== 'string' || !/^[^@\s]+@[^@\s]+$/.test(email)) {
    throw new HttpError(400, 'Invalid email');
  }
  if (typeof password !== 'string' || password.length < 6) {
    throw new HttpError(400, 'Password too short');
  }
  const lower = email.toLowerCase();
  if (users.some(u => u.email === lower)) {
    throw new HttpError(400, 'Email already registered');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const userId = nextUserId;
  nextUserId += 1;
  users.push({ userId, email: lower, salt, passwordHash: hash(salt, password) });
  return newSession(userId);
}

export function login(email: string, password: string): { token: string } {
  const user = users.find(u => typeof email === 'string' && u.email === email.toLowerCase());
  if (user === undefined || hash(user.salt, password) !== user.passwordHash) {
    throw new HttpError(400, 'Invalid email or password');
  }
  return newSession(user.userId);
}

export function logout(token: string): Record<string, never> {
  userIdFromToken(token);
  delete sessions[token];
  return {};
}

export function noteCreate(token: string, text: string): { noteId: number } {
  const ownerId = userIdFromToken(token);
  if (typeof text !== 'string' || text.trim() === '') {
    throw new HttpError(400, 'Invalid text');
  }
  const noteId = nextNoteId;
  nextNoteId += 1;
  notes.push({ noteId, ownerId, text });
  return { noteId };
}

export function noteList(token: string): { notes: { noteId: number; text: string }[] } {
  const userId = userIdFromToken(token);
  return { notes: notes.filter(n => n.ownerId === userId).map(n => ({ noteId: n.noteId, text: n.text })) };
}

export function noteDelete(token: string, noteId: number): Record<string, never> {
  const userId = userIdFromToken(token);
  const note = notes.find(n => n.noteId === noteId);
  if (note === undefined) {
    throw new HttpError(400, 'No such note');
  }
  if (note.ownerId !== userId) {
    throw new HttpError(403, 'Not your note');
  }
  notes = notes.filter(n => n.noteId !== noteId);
  return {};
}
