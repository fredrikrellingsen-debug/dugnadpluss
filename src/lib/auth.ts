import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { SessionUser, UserRole } from '@/types';

export const SESSION_COOKIE_NAME = 'dugnadpluss_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

interface SessionPayload {
  user: SessionUser;
  exp: number;
}

const globalForAuth = globalThis as unknown as {
  __dugnadDevSessionSecret?: string;
};

function getSessionSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured) {
    if (configured.length < 16) {
      throw new Error('SESSION_SECRET må være minst 16 tegn.');
    }
    return configured;
  }

  if (!globalForAuth.__dugnadDevSessionSecret) {
    globalForAuth.__dugnadDevSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForAuth.__dugnadDevSessionSecret;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derivedKey}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) {
    return false;
  }
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) {
    return false;
  }

  try {
    const storedBuf = Buffer.from(keyHex, 'hex');
    const derivedBuf = crypto.scryptSync(password, salt, 64);
    if (storedBuf.length !== derivedBuf.length) {
      return false;
    }
    return crypto.timingSafeEqual(storedBuf, derivedBuf);
  } catch {
    return false;
  }
}

export function createSessionToken(user: SessionUser): string {
  const secret = getSessionSecret();
  const payload: SessionPayload = {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      childName: user.childName,
      sellerSlug: user.sellerSlug,
      teamId: user.teamId,
    },
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signatureB64 = crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64url');

  return `${payloadB64}.${signatureB64}`;
}

function isValidRole(value: unknown): value is UserRole {
  return value === 'LEADER' || value === 'SELLER';
}

export function verifySessionToken(token: string): SessionUser | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) {
      return null;
    }

    const [payloadB64, signatureB64] = parts;
    if (!payloadB64 || !signatureB64) {
      return null;
    }

    const secret = getSessionSecret();
    const expectedSig = crypto
      .createHmac('sha256', secret)
      .update(payloadB64)
      .digest();
    const actualSig = Buffer.from(signatureB64, 'base64url');

    if (expectedSig.length !== actualSig.length) {
      return null;
    }

    if (!crypto.timingSafeEqual(expectedSig, actualSig)) {
      return null;
    }

    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as Partial<SessionPayload>;

    if (
      typeof parsed.exp !== 'number' ||
      parsed.exp <= Math.floor(Date.now() / 1000) ||
      !parsed.user
    ) {
      return null;
    }

    const u = parsed.user;
    if (
      typeof u.id !== 'string' ||
      typeof u.email !== 'string' ||
      !isValidRole(u.role) ||
      typeof u.name !== 'string' ||
      typeof u.childName !== 'string' ||
      typeof u.sellerSlug !== 'string' ||
      typeof u.teamId !== 'string'
    ) {
      return null;
    }

    return {
      id: u.id,
      email: u.email,
      role: u.role,
      name: u.name,
      childName: u.childName,
      sellerSlug: u.sellerSlug,
      teamId: u.teamId,
    };
  } catch {
    return null;
  }
}

function getCookieOptions(maxAge: number) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? '';
  const isHttpsProduction =
    process.env.NODE_ENV === 'production' && siteUrl.startsWith('https://');
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isHttpsProduction,
    path: '/',
    maxAge,
  };
}

export async function setSessionCookie(user: SessionUser): Promise<void> {
  const token = createSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, getCookieOptions(SESSION_MAX_AGE_SECONDS));
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, '', getCookieOptions(0));
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }
  return verifySessionToken(token);
}
