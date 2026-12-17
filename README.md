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

It needs a host that runs Node.js (for example Render or Railway) and a MongoDB database (for example MongoDB Atlas).

1. Set `NODE_ENV=production`, `MONGODB_URI`, `ADMIN_PASSWORD` and `SESSION_SECRET` on the host. See `.env.example`.
2. Build command: `npm install --include=dev && npm run build`
3. Start command: `npm start`

The server will not start in production until all of those are set.

## Tests

`npm test`
