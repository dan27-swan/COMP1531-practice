// 04 q1 - Validate, then throw. See README.md.
// Check: python3 check.py 04 q1

export type Account = { name: string; age: number; email: string };

export function createAccount(name: string, age: number, email: string): Account {
  // TODO
  return { name, age, email };
}

export function tryCreate(name: string, age: number, email: string): Account | string {
  // TODO
  return '';
}
