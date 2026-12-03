// 04 q2 - From exceptions to status codes. See README.md.
// Check: python3 check.py 04 q2

// TODO: export class HttpError extends Error { ... }
export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status
  }
}

export type Result = { status: number; body: object };

export function handle(fn: () => object): Result {
  // TODO
  try {
    const result = fn()
    return { status: 200, body: result };

  } catch(error) {
    if (error instanceof HttpError) {
      return {
        status: error.status,
        body: {
          error: error.message
        }
      }
    } else {
        return {
        status: 500,
        body: {
          error: 'Internal server error'
        }
      }
    }
  }
}

export type User = { userId: number; name: string; admin: boolean };

export function viewProfile(users: Record<string, User>, token: string, userId: number): { userId: number; name: string } {
  // TODO
  const user: User | undefined = users[token];
  if (user === undefined) throw new HttpError(401, 'Invalid token');
  if (user.admin !== true && user.userId !== userId) throw new HttpError(403, 'Not allowed');
  const userIndex: User | undefined = Object.values(users).find(user => user.userId === userId)
  if (userIndex === undefined) throw new HttpError(400, 'No such user');

  return { userId, name: userIndex.name };
}
