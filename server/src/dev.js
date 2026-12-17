// Development runner: keeps one local MongoDB alive while the API restarts on code changes.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';

const env = { ...process.env };
if (!config.mongoUri) {
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const dbPath = fileURLToPath(new URL('../.mongo-data', import.meta.url));
  mkdirSync(dbPath, { recursive: true });
  const mongo = await MongoMemoryServer.create({ instance: { dbPath, storageEngine: 'wiredTiger' } });
  env.MONGODB_URI = mongo.getUri('hindustan-united');
  console.log('MONGODB_URI is not set. Using a local development database in server/.mongo-data');
}

const api = spawn(process.execPath, ['--watch', fileURLToPath(new URL('./index.js', import.meta.url))], { env, stdio: 'inherit' });
api.on('exit', (code) => process.exit(code ?? 0));
