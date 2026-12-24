// In-memory store with the same async interface the controller uses.
// Lets the API (and its tests) run with no MongoDB. Not for production — data
// lives only in process memory.
let workouts = [];
let counter = 0;

function genId() {
  // 24-hex-char id, same shape as a Mongo ObjectId (handy for the frontend).
  counter += 1;
  return (Date.now().toString(16) + counter.toString(16)).padStart(24, '0').slice(-24);
}

module.exports = {
  async create({ title, load, reps }) {
    const now = new Date();
    const doc = { _id: genId(), title, load, reps, createdAt: now, updatedAt: now };
    workouts.push(doc);
    return doc;
  },
  async findAllNewestFirst() {
    return [...workouts].sort((a, b) => b.createdAt - a.createdAt);
  },
  async findById(id) {
    return workouts.find((w) => w._id === id) || null;
  },
  async deleteById(id) {
    const idx = workouts.findIndex((w) => w._id === id);
    if (idx === -1) return null;
    return workouts.splice(idx, 1)[0];
  },
  async _reset() {
    workouts = [];
    counter = 0;
  },
};
