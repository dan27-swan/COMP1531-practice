import crypto from 'crypto';

let records: Record<string, { salt: string; hash: string }> = {};

export function clear(): void {
  records = {};
}

export function storedRecord(email: string): { salt: string; hash: string } | undefined {
  return records[email];
}

export function sha256(text: string): string {
  return crypto.createHash('sha256').update(text).digest('hex');
}

export function register(email: string, password: string): void {
  if (records[email] !== undefined) {
    throw new Error('Email taken');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  records[email] = { salt, hash: sha256(salt + password) };
}

export function login(email: string, password: string): boolean {
  const rec = records[email];
  return rec !== undefined && sha256(rec.salt + password) === rec.hash;
}
