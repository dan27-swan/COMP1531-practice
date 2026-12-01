// 04 q2 - From exceptions to status codes. See README.md.
// Check: python3 check.py 04 q2

// TODO: export class HttpError extends Error { ... }

export type Result = { status: number; body: object };

export function handle(fn: () => object): Result {
  // TODO
  return { status: 0, body: fn };
}

export type User = { userId: number; name: string; admin: boolean };

export function viewProfile(users: Record<string, User>, token: string, userId: number): { userId: number; name: string } {
  // TODO
  return { userId, name: '' };
}
