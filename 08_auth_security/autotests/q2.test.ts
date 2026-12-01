import { describe, test, expect } from 'vitest';
import crypto from 'crypto';
import { signToken, verifyToken, authorise } from '../q2_tokens.ts';

const SECRET = 'shh';
const NOW = 1_800_000_000;

function decode(token: string) {
  return JSON.parse(Buffer.from(token, 'base64').toString());
}
function encode(obj: object) {
  return Buffer.from(JSON.stringify(obj)).toString('base64');
}

describe('signToken', () => {
  test('has the documented shape', () => {
    const t = signToken({ userId: 5, role: 'student' }, SECRET, NOW, 60);
    const { data, sig } = decode(t);
    expect(JSON.parse(data)).toStrictEqual({ userId: 5, role: 'student', exp: NOW + 60 });
    expect(sig).toBe(crypto.createHmac('sha256', SECRET).update(data).digest('hex'));
  });
});

describe('verifyToken', () => {
  test('round trip', () => {
    const t = signToken({ userId: 5, role: 'admin' }, SECRET, NOW, 60);
    expect(verifyToken(t, SECRET, NOW + 60)).toStrictEqual({ userId: 5, role: 'admin' });
  });
  test('expired one second after exp', () => {
    const t = signToken({ userId: 5, role: 'student' }, SECRET, NOW, 60);
    expect(() => verifyToken(t, SECRET, NOW + 61)).toThrow('Token expired');
  });
  test('tampered payload', () => {
    const t = signToken({ userId: 5, role: 'student' }, SECRET, NOW, 60);
    const { sig } = decode(t);
    const forged = encode({ data: JSON.stringify({ userId: 5, role: 'admin', exp: NOW + 60 }), sig });
    expect(() => verifyToken(forged, SECRET, NOW)).toThrow('Invalid token');
  });
  test('tampered expiry is caught by the signature', () => {
    const t = signToken({ userId: 5, role: 'student' }, SECRET, NOW, 60);
    const { sig } = decode(t);
    const forged = encode({ data: JSON.stringify({ userId: 5, role: 'student', exp: NOW + 9999 }), sig });
    expect(() => verifyToken(forged, SECRET, NOW + 100)).toThrow('Invalid token');
  });
  test('wrong secret', () => {
    const t = signToken({ userId: 5, role: 'student' }, 'other', NOW, 60);
    expect(() => verifyToken(t, SECRET, NOW)).toThrow('Invalid token');
  });
  test('garbage', () => {
    expect(() => verifyToken('not a token', SECRET, NOW)).toThrow('Invalid token');
    expect(() => verifyToken('', SECRET, NOW)).toThrow('Invalid token');
  });
});

describe('authorise', () => {
  const student = signToken({ userId: 5, role: 'student' }, SECRET, NOW, 60);
  const admin = signToken({ userId: 1, role: 'admin' }, SECRET, NOW, 60);
  test('read', () => {
    expect(authorise(student, SECRET, NOW, 'read', 99)).toBe(200);
  });
  test('delete own', () => {
    expect(authorise(student, SECRET, NOW, 'delete', 5)).toBe(200);
  });
  test('delete someone else', () => {
    expect(authorise(student, SECRET, NOW, 'delete', 6)).toBe(403);
  });
  test('admin can delete anything', () => {
    expect(authorise(admin, SECRET, NOW, 'delete', 6)).toBe(200);
  });
  test('invalid or expired is 401', () => {
    expect(authorise('junk', SECRET, NOW, 'read', 5)).toBe(401);
    expect(authorise(student, SECRET, NOW + 61, 'delete', 5)).toBe(401);
  });
});
