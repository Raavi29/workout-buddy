// The Express app, with no .listen() call — so tests can import it and start
// it on a random port. server.js adds the DB connection and listens.
const express = require('express');
const cors = require('cors');
const workoutRoutes = require('./routes/workouts');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/workouts', workoutRoutes);

module.exports = app;
