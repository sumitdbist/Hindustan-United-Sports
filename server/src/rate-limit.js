import { rateLimit } from 'express-rate-limit';
import mongoose from 'mongoose';

// Counts live in MongoDB so the limits hold when several copies of the server run, as on Vercel.
const RateLimit = mongoose.model('RateLimit', new mongoose.Schema({
  _id: String,
  hits: Number,
  resetAt: { type: Date, expires: 0 }, // MongoDB deletes each record once its window ends.
}));

class MongoStore {
  constructor(name, windowMs) {
    this.name = name;
    this.windowMs = windowMs;
  }

  async increment(key) {
    const now = new Date();
    const active = { $gt: ['$resetAt', now] };
    const update = () => RateLimit.collection.findOneAndUpdate(
      { _id: `${this.name}:${key}` },
      [{ $set: {
        hits: { $cond: [active, { $add: ['$hits', 1] }, 1] },
        resetAt: { $cond: [active, '$resetAt', new Date(now.getTime() + this.windowMs)] },
      } }],
      { upsert: true, returnDocument: 'after' },
    );
    // Two first requests at once can both try to insert; the second then updates.
    const doc = await update().catch((e) => { if (e.code === 11000) return update(); throw e; });
    return { totalHits: doc.hits, resetTime: doc.resetAt };
  }

  async decrement(key) {
    await RateLimit.updateOne({ _id: `${this.name}:${key}`, hits: { $gt: 0 } }, { $inc: { hits: -1 } });
  }

  async resetKey(key) {
    await RateLimit.deleteOne({ _id: `${this.name}:${key}` });
  }
}

export function limit(name, max, minutes, error) {
  const windowMs = minutes * 60 * 1000;
  return rateLimit({
    limit: max, windowMs, standardHeaders: 'draft-8', legacyHeaders: false, message: { error }, store: new MongoStore(name, windowMs),
  });
}
