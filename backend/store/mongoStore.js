// Mongo-backed store: wraps the Mongoose model behind the same interface as
// memoryStore, so the controller doesn't care which one is active.
const Workout = require('../models/workoutModel');

module.exports = {
  async create({ title, load, reps }) {
    return Workout.create({ title, load, reps });
  },
  async findAllNewestFirst() {
    return Workout.find({}).sort({ createdAt: -1 });
  },
  async findById(id) {
    return Workout.findById(id);
  },
  async deleteById(id) {
    return Workout.findOneAndDelete({ _id: id });
  },
};
