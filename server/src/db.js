import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';
import { config } from './config.js';
import { Drill } from './models.js';

export async function seedDrills() {
  if (await Drill.estimatedDocumentCount()) return;
  const drills = JSON.parse(await readFile(new URL('../data/drills.json', import.meta.url), 'utf8'));
  // Upserts, so two servers starting together cannot add a drill twice or crash.
  await Drill.bulkWrite(
    drills.map((d) => ({ updateOne: { filter: { slug: d.slug }, update: { $setOnInsert: d }, upsert: true } })),
    { ordered: false },
  );
  console.log(`Added ${drills.length} drills to the database`);
}

export async function connect() {
  if (!config.mongoUri) throw new Error('Set MONGODB_URI, or use "npm run dev" for a local development database.');
  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
  await Drill.init(); // The unique index must exist before drills are added.
  await seedDrills();
}
