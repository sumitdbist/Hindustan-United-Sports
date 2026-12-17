import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';

try {
  process.loadEnvFile(fileURLToPath(new URL('../../.env', import.meta.url)));
} catch {
  // No .env file: rely on real environment variables.
}

const production = process.env.NODE_ENV === 'production';

if (production) {
  const missing = ['MONGODB_URI', 'ADMIN_PASSWORD', 'SESSION_SECRET'].filter((k) => !process.env[k]);
  if (missing.length) throw new Error(`Set these environment variables before starting: ${missing.join(', ')}`);
}

export const config = {
  production,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || '',
  adminPassword: process.env.ADMIN_PASSWORD || 'academy-dev',
  sessionSecret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
};
