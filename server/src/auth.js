import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { config } from './config.js';
import { Setting } from './models.js';

const COOKIE = 'hu_admin';
const MAX_AGE_MS = 12 * 60 * 60 * 1000;

const sha = (v) => createHash('sha256').update(String(v)).digest();
const same = (a, b) => timingSafeEqual(sha(a), sha(b));
const sign = (v) => createHmac('sha256', config.sessionSecret).update(v).digest('hex');
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: config.production, path: '/api/admin' };

// A password changed in the panel is stored hashed and replaces ADMIN_PASSWORD.
// Its version is part of every login, so changing it logs out all other devices.
const stored = async () => (await Setting.findById('site').select('passwordHash passwordVersion').lean()) || {};

export async function passwordMatches(given) {
  if (typeof given !== 'string') return false;
  const { passwordHash } = await stored();
  if (!passwordHash) return same(given, config.adminPassword);
  const [salt, hash] = passwordHash.split(':');
  return timingSafeEqual(scryptSync(given, salt, 64), Buffer.from(hash, 'hex'));
}

export async function setPassword(next) {
  const salt = randomBytes(16).toString('hex');
  const doc = await Setting.findByIdAndUpdate(
    'site',
    { $set: { passwordHash: `${salt}:${scryptSync(next, salt, 64).toString('hex')}` }, $inc: { passwordVersion: 1 } },
    { upsert: true, returnDocument: 'after' },
  );
  return doc.passwordVersion;
}

export async function startSession(res, version) {
  const v = version ?? (await stored()).passwordVersion ?? 0;
  const expires = String(Date.now() + MAX_AGE_MS);
  res.cookie(COOKIE, `${expires}.${v}.${sign(`${expires}.${v}`)}`, { ...cookieOptions, maxAge: MAX_AGE_MS });
}

export const endSession = (res) => res.clearCookie(COOKIE, cookieOptions);

export async function requireAdmin(req, res, next) {
  const cookie = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  const [expires = '', version = '', signature = ''] = (cookie?.slice(COOKIE.length + 1) || '').split('.');
  const current = String((await stored()).passwordVersion ?? 0);
  if (Number(expires) > Date.now() && version === current && same(signature, sign(`${expires}.${version}`))) return next();
  res.status(401).json({ error: 'Log in to continue.' });
}
