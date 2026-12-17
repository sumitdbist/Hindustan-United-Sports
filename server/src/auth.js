import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { config } from './config.js';

const COOKIE = 'hu_admin';
const MAX_AGE_MS = 12 * 60 * 60 * 1000;

const sha = (v) => createHash('sha256').update(String(v)).digest();
const sign = (v) => createHmac('sha256', config.sessionSecret).update(v).digest('hex');
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: config.production, path: '/api/admin' };

export const passwordMatches = (given) => timingSafeEqual(sha(given), sha(config.adminPassword));

export function startSession(res) {
  const expires = String(Date.now() + MAX_AGE_MS);
  res.cookie(COOKIE, `${expires}.${sign(expires)}`, { ...cookieOptions, maxAge: MAX_AGE_MS });
}

export const endSession = (res) => res.clearCookie(COOKIE, cookieOptions);

export function requireAdmin(req, res, next) {
  const cookie = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  const [expires = '', signature = ''] = (cookie?.slice(COOKIE.length + 1) || '').split('.');
  if (Number(expires) > Date.now() && timingSafeEqual(sha(signature), sha(sign(expires)))) return next();
  res.status(401).json({ error: 'Log in to continue.' });
}
