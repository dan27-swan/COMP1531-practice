export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export type Result = { status: number; body: object };

export function handle(fn: () => object): Result {
  try {
    return { status: 200, body: fn() };
  } catch (e) {
    if (e instanceof HttpError) {
      return { status: e.status, body: { error: e.message } };
    }
    return { status: 500, body: { error: 'Internal server error' } };
  }
}

export type User = { userId: number; name: string; admin: boolean };

export function viewProfile(users: Record<string, User>, token: string, userId: number): { userId: number; name: string } {
  const me = users[token];
  if (me === undefined) {
    throw new HttpError(401, 'Invalid token');
  }
  if (!me.admin && me.userId !== userId) {
    throw new HttpError(403, 'Not allowed');
  }
  const target = Object.values(users).find(u => u.userId === userId);
  if (target === undefined) {
    throw new HttpError(400, 'No such user');
  }
  return { userId: target.userId, name: target.name };
}
