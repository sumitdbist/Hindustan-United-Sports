import express from 'express';
import { defaultSite } from '../../client/src/content.js';
import { endSession, passwordMatches, requireAdmin, setPassword, startSession } from './auth.js';
import { Photo, PlanPlayer, Report, Setting, Trial, TRIAL_STATUSES } from './models.js';
import { limit } from './rate-limit.js';

const SECTIONS = ['contact', 'hero', 'announcement', 'gallery', 'coaches'];
const PUBLIC = SECTIONS.join(' ');
const str = (v) => (typeof v === 'string' ? v : '');
const escapeRegex = (v) => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const noStore = (res) => res.set('Cache-Control', 'no-store');

async function site() {
  return Setting.findOneAndUpdate({ _id: 'site' }, { $setOnInsert: defaultSite }, { upsert: true, returnDocument: 'after', projection: PUBLIC }).lean();
}

const isImage = (b) => (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff)
  || b.subarray(0, 4).toString('hex') === '89504e47'
  || (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP');

export default function mountAdmin(api) {
  // ---- Public ----
  api.get('/site', async (req, res) => {
    res.set('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=300').json(await site());
  });

  api.get('/photos/:id', async (req, res) => {
    const photo = await Photo.findById(req.params.id).lean();
    if (!photo) return res.status(404).json({ error: 'Photo not found.' });
    // Ids never change hands, so browsers and Vercel can keep a photo for good.
    res.set({ 'Content-Type': photo.type, 'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable' }).send(photo.data.buffer ?? photo.data);
  });

  // ---- Log in ----
  api.post('/admin/login', limit('login', 8, 15, 'Too many attempts. Try again in 15 minutes.'), async (req, res) => {
    if (!(await passwordMatches(req.body?.password))) return res.status(401).json({ error: 'That password is not correct.' });
    await startSession(res);
    res.json({ ok: true });
  });
  api.post('/admin/logout', (req, res) => { endSession(res); res.json({ ok: true }); });

  api.post('/admin/password', requireAdmin, limit('password', 8, 15, 'Too many attempts. Try again in 15 minutes.'), async (req, res) => {
    const next = str(req.body?.next);
    if (!(await passwordMatches(req.body?.current))) return res.status(400).json({ error: 'Your current password is not correct.', fields: { current: 'This is not your current password.' } });
    if (next.length < 10) return res.status(400).json({ error: 'Use at least 10 characters.', fields: { next: 'Use at least 10 characters.' } });
    await startSession(res, await setPassword(next));
    res.json({ ok: true });
  });

  // ---- Overview ----
  api.get('/admin/overview', requireAdmin, async (req, res) => {
    const week = new Date(Date.now() - 7 * 864e5);
    const [newTrials, weekTrials, totalTrials, players, activePlayers, reports, recent, content] = await Promise.all([
      Trial.countDocuments({ status: 'new' }),
      Trial.countDocuments({ createdAt: { $gte: week } }),
      Trial.estimatedDocumentCount(),
      PlanPlayer.estimatedDocumentCount(),
      PlanPlayer.countDocuments({ lastCompletedAt: { $gte: week } }),
      Report.estimatedDocumentCount(),
      Trial.find().sort({ createdAt: -1 }).limit(5).lean(),
      site(),
    ]);
    noStore(res).json({ newTrials, weekTrials, totalTrials, players, activePlayers, reports, recent, photos: content.gallery.length, coaches: content.coaches.length, announcement: content.announcement });
  });

  // ---- Bookings ----
  api.get('/admin/trials', requireAdmin, async (req, res) => {
    const filter = TRIAL_STATUSES.includes(req.query.status) ? { status: req.query.status } : {};
    const q = str(req.query.q).trim().slice(0, 60);
    if (q) filter.$or = [{ playerName: new RegExp(escapeRegex(q), 'i') }, { phone: new RegExp(escapeRegex(q.replace(/[\s()-]/g, ''))) }];
    const [trials, counts] = await Promise.all([
      Trial.find(filter).sort({ createdAt: -1 }).limit(500).lean(),
      Trial.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
    ]);
    noStore(res).json({ trials, counts: Object.fromEntries(counts.map((c) => [c._id, c.n])) });
  });

  api.patch('/admin/trials/:id', requireAdmin, async (req, res) => {
    const trial = await Trial.findByIdAndUpdate(req.params.id, { status: str(req.body?.status) }, { runValidators: true, returnDocument: 'after' });
    if (!trial) return res.status(404).json({ error: 'Booking not found.' });
    res.json(trial);
  });

  api.delete('/admin/trials/:id', requireAdmin, async (req, res) => {
    await Trial.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  });

  // ---- Website content ----
  api.get('/admin/site', requireAdmin, async (req, res) => noStore(res).json(await site()));

  api.patch('/admin/site', requireAdmin, async (req, res) => {
    await site(); // Make sure the document exists.
    const update = Object.fromEntries(SECTIONS.filter((k) => k in (req.body ?? {})).map((k) => [k, req.body[k]]));
    const saved = await Setting.findByIdAndUpdate('site', { $set: update }, { runValidators: true, returnDocument: 'after', projection: PUBLIC }).lean();
    // Remove uploads nothing uses any more. Recent ones may still be waiting to be saved.
    const used = new Set(JSON.stringify(saved).match(/[0-9a-f-]{36}/g) || []);
    await Photo.deleteMany({ _id: { $nin: [...used] }, createdAt: { $lt: new Date(Date.now() - 864e5) } });
    res.json(saved);
  });

  api.post('/admin/photos', requireAdmin, express.raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: '4mb' }), async (req, res) => {
    if (!Buffer.isBuffer(req.body) || !req.body.length || !isImage(req.body)) return res.status(400).json({ error: 'Choose a JPG, PNG or WebP photo.' });
    const photo = await Photo.create({ data: req.body, type: req.get('content-type') });
    res.status(201).json({ src: `/api/photos/${photo._id}` });
  });

  // ---- 30-day plan players and reports ----
  api.get('/admin/players', requireAdmin, async (req, res) => {
    noStore(res).json(await PlanPlayer.find().sort({ updatedAt: -1 }).limit(500).select('name phone dob city completedDays lastCompletedAt createdAt').lean());
  });
  api.delete('/admin/players/:id', requireAdmin, async (req, res) => {
    await PlanPlayer.deleteOne({ _id: str(req.params.id) });
    res.json({ ok: true });
  });

  api.get('/admin/reports', requireAdmin, async (req, res) => {
    noStore(res).json(await Report.find().sort({ createdAt: -1 }).limit(500).select('player_name age_group position test_date ground scores.ovr scores.band createdAt').lean());
  });
  api.delete('/admin/reports/:id', requireAdmin, async (req, res) => {
    await Report.deleteOne({ _id: str(req.params.id) });
    res.json({ ok: true });
  });
}
