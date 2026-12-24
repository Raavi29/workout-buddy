// Mongoose model — the schema the brief asks for.
// Used when the app connects to MongoDB (STORE unset or "mongo").
const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    load: { type: Number, required: true },
    reps: { type: Number, required: true },
  },
  { timestamps: true } // adds createdAt / updatedAt
);

module.exports = mongoose.model('Workout', workoutSchema);
