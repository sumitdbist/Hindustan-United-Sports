# Hindustan United Sports website

React (Vite) website, Node.js (Express) API, MongoDB database.

## Run it on your computer

1. `npm install`
2. `npm run dev`
3. Open http://localhost:5173

You do not need to install MongoDB. Without a `MONGODB_URI`, `npm run dev` starts a local database for you and keeps it in `server/.mongo-data`.

Trial bookings are at http://localhost:5173/admin. The development password is `academy-dev`.

## Change the content

- Wording, programs, coaches, grounds and gallery: `client/src/content.js`
- Photos: `client/public/photos`
- Colours: the first lines of `client/src/styles.css`
- If you rename a program or ground, change it in `server/src/models.js` too.
- Drills load into the database from `server/data/drills.json` the first time the server starts.

## Put it online

You need a MongoDB database (for example MongoDB Atlas, which has a free plan) and these settings on the host. See `.env.example`.

- `MONGODB_URI`
- `ADMIN_PASSWORD`
- `SESSION_SECRET`

**Vercel:** `vercel.json` has everything else. Add the three settings under Project > Settings > Environment Variables, then redeploy. In MongoDB Atlas, allow network access from anywhere (`0.0.0.0/0`), because Vercel has no fixed address.

**Any other Node.js host (Render, Railway):** also set `NODE_ENV=production`. Build command: `npm install --include=dev && npm run build`. Start command: `npm start`.

Until the settings are in place, the pages open but bookings, drills, the 30-day plan and reports do not work.

## Tests

`npm test`
