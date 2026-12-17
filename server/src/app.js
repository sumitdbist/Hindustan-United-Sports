import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import compression from 'compression';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { endSession, passwordMatches, requireAdmin, startSession } from './auth.js';
import { config } from './config.js';
import { Drill, PlanPlayer, Report, Trial, TRIAL_STATUSES } from './models.js';

const DRILLS_PER_PAGE = 24;
const PLAN_DAYS = 28;
const COOLDOWN_MS = 4 * 60 * 60 * 1000;

const limit = (max, minutes, error) => rateLimit({
  limit: max, windowMs: minutes * 60 * 1000, standardHeaders: 'draft-8', legacyHeaders: false, message: { error },
});
const str = (v) => (typeof v === 'string' ? v : '');
const escapeRegex = (v) => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const planState = (p) => ({ id: p._id, name: p.name, completed_days: p.completedDays, last_completed_at: p.lastCompletedAt });

const app = express();
app.set('trust proxy', 1); // Hosts such as Render and Railway sit behind one proxy.
// The 30-day plan, player report and U-12 pages use inline scripts and CDN files, so no strict CSP here.
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());

const api = express.Router();
api.use(express.json({ limit: '20kb' }));
const formLimit = limit(10, 15, 'Too many requests. Wait a few minutes, or message us on WhatsApp.');

api.get('/health', (req, res) => {
  const ok = mongoose.connection.readyState === 1;
  res.status(ok ? 200 : 503).json({ ok });
});

// ---- Trial bookings ----
api.post('/trials', formLimit, async (req, res) => {
  const { playerName, age, phone, program, ground, message } = req.body ?? {};
  await Trial.create({ playerName, age, phone, program, ground, message });
  res.status(201).json({ ok: true });
});

// ---- Drills ----
api.get('/drills', async (req, res) => {
  const filter = {};
  const q = str(req.query.q).trim().slice(0, 60);
  if (str(req.query.category)) filter.category = str(req.query.category);
  if (q) {
    const match = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ title: match }, { desc: match }, { category: match }, { positions: match }];
  }
  const page = Math.max(1, Math.min(1000, Number.parseInt(req.query.page, 10) || 1));
  const [drills, total] = await Promise.all([
    Drill.find(filter).sort({ _id: 1 }).skip((page - 1) * DRILLS_PER_PAGE).limit(DRILLS_PER_PAGE).lean(),
    Drill.countDocuments(filter),
  ]);
  res.json({ drills, total, pages: Math.ceil(total / DRILLS_PER_PAGE) });
});

// The same drill for everyone all day, changing at midnight in India.
api.get('/drills/today', async (req, res) => {
  const total = await Drill.estimatedDocumentCount();
  const day = Math.floor((Date.now() + 5.5 * 3600e3) / 86400e3);
  // Stepping by a prime moves to a different skill each day instead of 20 of the same in a row.
  const drill = total && (await Drill.findOne().sort({ _id: 1 }).skip((day * 101) % total).lean());
  if (!drill) return res.status(404).json({ error: 'No drills yet.' });
  res.json(drill);
});

// ---- 30-day plan (used by client/public/30-day-plan.html) ----
api.post('/enroll', formLimit, async (req, res) => {
  const { name, phone, dob, city } = req.body ?? {};
  const player = new PlanPlayer({ name, phone, dob, city });
  await player.validate();
  // Same name and phone means a returning player on a new device: resume their plan.
  const existing = await PlanPlayer.findOne({ phone: player.phone, name: player.name });
  res.json(planState(existing ?? (await player.save())));
});

api.get('/progress', async (req, res) => {
  const player = await PlanPlayer.findById(str(req.query.id));
  if (!player) return res.status(404).json({ error: 'Plan not found.' });
  res.json(planState(player));
});

api.post('/complete', async (req, res) => {
  const id = str(req.body?.id);
  const day = Number(req.body?.day);
  if (!Number.isInteger(day) || day < 1 || day > PLAN_DAYS) return res.status(400).json({ error: 'That day is not in the plan.' });

  // One atomic update, so a double tap can't complete a day twice or skip the wait.
  const updated = await PlanPlayer.findOneAndUpdate(
    {
      _id: id,
      completedDays: { $size: day - 1 },
      $or: [{ lastCompletedAt: null }, { lastCompletedAt: { $lte: new Date(Date.now() - COOLDOWN_MS) } }],
    },
    { $push: { completedDays: day }, $set: { lastCompletedAt: new Date() } },
    { returnDocument: 'after' },
  );
  if (updated) return res.json(planState(updated));

  const player = await PlanPlayer.findById(id);
  if (!player) return res.status(404).json({ error: 'Plan not found.' });
  if (player.completedDays.includes(day)) return res.json(planState(player));
  if (player.completedDays.length !== day - 1) return res.status(409).json({ ...planState(player), error: 'Finish the earlier days first.' });
  res.status(429).json({ ...planState(player), error: 'The next day opens 4 hours after the last one.' });
});

// ---- Player test reports (used by client/public/player-report.html) ----
api.post('/save-report', limit(40, 15, 'Too many reports saved. Wait a few minutes.'), async (req, res) => {
  const { player_name, age_group, position, test_date, ground, raw, scores } = req.body ?? {};
  const report = await Report.create({ player_name, age_group, position, test_date, ground, raw, scores });
  res.status(201).json({ id: report._id });
});

api.get('/get-report', async (req, res) => {
  const report = await Report.findById(str(req.query.id)).select('-__v -createdAt -updatedAt').lean();
  if (!report) return res.status(404).json({ error: 'Report not found.' });
  res.json(report);
});

// ---- Admin ----
api.post('/admin/login', limit(8, 15, 'Too many attempts. Try again in 15 minutes.'), (req, res) => {
  if (!passwordMatches(req.body?.password)) return res.status(401).json({ error: 'That password is not correct.' });
  startSession(res);
  res.json({ ok: true });
});
api.post('/admin/logout', (req, res) => { endSession(res); res.json({ ok: true }); });

api.get('/admin/trials', requireAdmin, async (req, res) => {
  const status = TRIAL_STATUSES.includes(req.query.status) ? { status: req.query.status } : {};
  const [trials, counts] = await Promise.all([
    Trial.find(status).sort({ createdAt: -1 }).limit(200).lean(),
    Trial.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
  ]);
  res.set('Cache-Control', 'no-store').json({ trials, counts: Object.fromEntries(counts.map((c) => [c._id, c.n])) });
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

api.use((req, res) => res.status(404).json({ error: 'Not found.' }));
app.use('/api', api);

// ---- Built website ----
const dist = fileURLToPath(new URL('../../client/dist', import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get('/{*path}', (req, res) => res.sendFile('index.html', { root: dist }));
}

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err instanceof mongoose.Error.ValidationError) {
    const fields = Object.fromEntries(Object.entries(err.errors).map(([k, e]) => [k, e.name === 'CastError' ? 'Check this value.' : e.message]));
    return res.status(400).json({ error: Object.values(fields)[0], fields });
  }
  if (err instanceof mongoose.Error.CastError) return res.status(400).json({ error: 'Check the values sent.' });
  if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: 'That request could not be read.' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on our side. Try again, or message us on WhatsApp.' });
});

export default app;
