import app from './app.js';
import { config } from './config.js';
import { connect } from './db.js';

await connect();
app.listen(config.port, () => console.log(`API ready on http://localhost:${config.port}`));
