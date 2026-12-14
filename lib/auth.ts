import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE = 'admin_session';
const MAX_AGE = 60 * 60 * 24 * 7;

// The password is part of the key, so changing it signs out every session.
function sign(value: string) {
  const { ADMIN_SESSION_SECRET: secret, ADMIN_PASSWORD: password } = process.env;
  if (!secret || !password) return null;
  return createHmac('sha256', `${secret}:${password}`).update(value).digest('hex');
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function signIn(password: string) {
  const expected = sign(`password:${process.env.ADMIN_PASSWORD}`);
  const actual = sign(`password:${password}`);
  if (!expected || !actual || !safeEqual(actual, expected)) return false;

  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: MAX_AGE,
    path: '/',
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const [expires, signature] =
    (await cookies()).get(COOKIE)?.value.split('.') ?? [];
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  const expected = sign(expires);
  return expected !== null && safeEqual(signature, expected);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login');
}
