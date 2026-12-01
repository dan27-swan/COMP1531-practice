// 08 q1 - Salted password storage. See README.md.
// Check: python3 check.py 08 q1

// GIVEN: the store, clear() and storedRecord(). Don't change these.
let records: Record<string, { salt: string; hash: string }> = {};

export function clear(): void {
  records = {};
}

export function storedRecord(email: string): { salt: string; hash: string } | undefined {
  return records[email];
}

// TODO below this line

export function sha256(text: string): string {
  // TODO
  return text;
}

export function register(email: string, password: string): void {
  // TODO
  records[email] = { salt: '', hash: password };
}

export function login(email: string, password: string): boolean {
  // TODO
  return false;
}
