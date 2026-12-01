import crypto from 'crypto';

export type Payload = { userId: number; role: 'student' | 'admin' };

function hmac(secret: string, data: string): string {
  return crypto.createHmac('sha256', secret).update(data).digest('hex');
}

export function signToken(payload: Payload, secret: string, now: number, ttlSeconds: number): string {
  const data = JSON.stringify({ ...payload, exp: now + ttlSeconds });
  return Buffer.from(JSON.stringify({ data, sig: hmac(secret, data) })).toString('base64');
}

export function verifyToken(token: string, secret: string, now: number): Payload {
  let decoded: { userId: number; role: Payload['role']; exp: number };
  try {
    const { data, sig } = JSON.parse(Buffer.from(token, 'base64').toString());
    if (typeof data !== 'string' || sig !== hmac(secret, data)) {
      throw new Error('bad signature');
    }
    decoded = JSON.parse(data);
  } catch {
    throw new Error('Invalid token');
  }
  if (now > decoded.exp) {
    throw new Error('Token expired');
  }
  return { userId: decoded.userId, role: decoded.role };
}

export function authorise(token: string, secret: string, now: number, action: 'read' | 'delete', ownerId: number): 200 | 401 | 403 {
  let user: Payload;
  try {
    user = verifyToken(token, secret, now);
  } catch {
    return 401;
  }
  if (action === 'read') {
    return 200;
  }
  return user.userId === ownerId || user.role === 'admin' ? 200 : 403;
}
