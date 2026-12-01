// 08 q2 - Signed tokens and permissions. See README.md.
// Check: python3 check.py 08 q2

export type Payload = { userId: number; role: 'student' | 'admin' };

export function signToken(payload: Payload, secret: string, now: number, ttlSeconds: number): string {
  // TODO
  return '';
}

export function verifyToken(token: string, secret: string, now: number): Payload {
  // TODO
  return { userId: -1, role: 'student' };
}

export function authorise(token: string, secret: string, now: number, action: 'read' | 'delete', ownerId: number): 200 | 401 | 403 {
  // TODO
  return 401;
}
