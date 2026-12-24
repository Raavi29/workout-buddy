// Entry point for the real app: connect to MongoDB Atlas, then listen.
// Set MONGO_URI in a .env file (see .env.example). To run with no database
// (in-memory data), start with:  STORE=memory node server.js
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 4000;

async function start() {
  if (process.env.STORE !== 'memory') {
    const mongoose = require('mongoose');
    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is not set. Copy .env.example to .env, or run with STORE=memory.');
      process.exit(1);
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
  } else {
    console.log('Using in-memory store (no database)');
  }
  app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
}

start().catch((err) => {
  console.error('Failed to start:', err.message);
  process.exit(1);
});
