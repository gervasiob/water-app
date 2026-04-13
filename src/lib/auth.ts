import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { Role } from '@prisma/client';
import { AuthContext } from '@/types/auth';

interface JwtPayload {
  sub: string;
  role: Role;
}

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-me';

export function signToken(userId: string, role: Role): string {
  return jwt.sign({ sub: userId, role }, JWT_SECRET, { expiresIn: '8h' });
}

export function verifyToken(token: string): AuthContext {
  const payload = jwt.verify(token, JWT_SECRET) as JwtPayload;

  return {
    userId: payload.sub,
    role: payload.role
  };
}

export function getAuthContext(request: NextRequest): AuthContext {
  const rawAuth = request.headers.get('authorization');
  if (!rawAuth || !rawAuth.startsWith('Bearer ')) {
    throw new Error('Unauthorized');
  }

  const token = rawAuth.split(' ')[1];
  return verifyToken(token);
}

export function assertRole(role: Role, allowedRoles: Role[]): void {
  if (!allowedRoles.includes(role)) {
    throw new Error('Forbidden');
  }
}
