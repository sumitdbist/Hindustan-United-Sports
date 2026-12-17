import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

process.env.ADMIN_PASSWORD = 'test-password';
const { default: app } = await import('../src/app.js');
const { seedDrills } = await import('../src/db.js');
const { PlanPlayer, Trial } = await import('../src/models.js');

let mongo, server, base;
before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await seedDrills();
  server = app.listen(0);
  base = `http://localhost:${server.address().port}/api`;
});
after(async () => { server.close(); await mongoose.disconnect(); await mongo.stop(); });

const call = async (path, { method = 'GET', body, cookie } = {}) => {
  const res = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(cookie && { cookie }) }, body: body && JSON.stringify(body) });
  return { status: res.status, data: await res.json(), cookie: res.headers.get('set-cookie')?.split(';')[0] };
};
const trial = { playerName: 'Test Player', age: 11, phone: '98765 43210', program: 'Youth Development' };

test('saves a valid trial and ignores a status sent by the visitor', async () => {
  assert.equal((await call('/trials', { method: 'POST', body: { ...trial, status: 'closed' } })).status, 201);
  const saved = await Trial.findOne();
  assert.equal(saved.phone, '9876543210');
  assert.equal(saved.status, 'new');
});

test('rejects a bad trial with a message per field', async () => {
  const { status, data } = await call('/trials', { method: 'POST', body: { playerName: 'X', age: 11, phone: '12', program: 'Nope' } });
  assert.equal(status, 400);
  assert.deepEqual(Object.keys(data.fields).sort(), ['phone', 'program']);
});

test('bookings need an admin login', async () => {
  assert.equal((await call('/admin/trials')).status, 401);
  assert.equal((await call('/admin/trials', { cookie: 'hu_admin=99999999999999.forged' })).status, 401);
  assert.equal((await call('/admin/login', { method: 'POST', body: { password: 'wrong' } })).status, 401);
  const { cookie } = await call('/admin/login', { method: 'POST', body: { password: 'test-password' } });
  const { data } = await call('/admin/trials', { cookie });
  assert.equal(data.trials.length, 1);
  const id = data.trials[0]._id;
  assert.equal((await call(`/admin/trials/${id}`, { method: 'PATCH', cookie, body: { status: 'contacted' } })).data.status, 'contacted');
  assert.equal((await call(`/admin/trials/${id}`, { method: 'PATCH', cookie, body: { status: 'bogus' } })).status, 400);
});

test('login attempts are limited', async () => {
  const statuses = [];
  for (let i = 0; i < 9; i += 1) statuses.push((await call('/admin/login', { method: 'POST', body: { password: 'wrong' } })).status);
  assert.equal(statuses[0], 401);
  assert.equal(statuses.at(-1), 429);
});

test('drills filter, search and page; regex characters are safe', async () => {
  assert.equal((await call('/drills')).data.total, 254);
  assert.equal((await call('/drills?category=goalkeeper')).data.total, 20);
  assert.equal((await call('/drills?q=(')).status, 200);
  assert.equal((await call('/drills?category[$ne]=x')).status, 200);
});

test("today's drill is the same on every request", async () => {
  const first = await call('/drills/today');
  assert.equal(first.status, 200);
  assert.ok(first.data.steps.length);
  assert.equal((await call('/drills/today')).data.slug, first.data.slug);
});

test('plan days go in order, once, with a 4 hour wait', async () => {
  const body = { name: 'Asha', phone: '9876543210', dob: '2014-01-01', city: 'Vadodara' };
  const { data } = await call('/enroll', { method: 'POST', body });
  const complete = (day) => call('/complete', { method: 'POST', body: { id: data.id, day } });
  assert.equal((await complete(2)).status, 409);
  await Promise.all([complete(1), complete(1)]);
  assert.deepEqual((await call(`/progress?id=${data.id}`)).data.completed_days, [1]);
  assert.equal((await complete(2)).status, 429);
  await PlanPlayer.updateOne({ _id: data.id }, { lastCompletedAt: new Date(Date.now() - 5 * 3600e3) });
  assert.deepEqual((await complete(2)).data.completed_days, [1, 2]);
  assert.equal((await call('/enroll', { method: 'POST', body })).data.id, data.id);
});

test('a saved report opens again with the same numbers', async () => {
  const { data } = await call('/save-report', { method: 'POST', body: { player_name: 'Asha', raw: { sprint: 4.2 }, scores: { ovr: 81, band: 'Good' } } });
  const back = await call(`/get-report?id=${data.id}`);
  assert.equal(back.data.raw.sprint, 4.2);
  assert.equal((await call('/get-report?id=nope')).status, 404);
});
