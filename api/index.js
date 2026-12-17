// Vercel entry point: every /api request runs through the same Express app as the normal server.
let ready;

async function start() {
  // Imported here so missing settings give a clear reply instead of a crash page.
  const { connect } = await import('../server/src/db.js');
  await connect();
  return (await import('../server/src/app.js')).default;
}

export default async function handler(req, res) {
  try {
    ready ??= start();
    const app = await ready;
    return app(req, res);
  } catch (err) {
    ready = undefined; // Try again on the next request.
    console.error(err);
    res.status(503).json({ error: 'This is not available right now. Please message us on WhatsApp at +91 76228 56323.' });
  }
}
