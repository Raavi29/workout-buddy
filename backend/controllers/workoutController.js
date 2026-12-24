// Controllers hold the request-handling logic. They talk to the active store
// and return proper status codes + JSON, including validation errors (mandatory
// per the brief).
const store = require('../store');

// GET /api/workouts  → all workouts, newest first
async function getWorkouts(req, res) {
  const workouts = await store.findAllNewestFirst();
  res.status(200).json(workouts);
}

// POST /api/workouts → create one, validating required fields
async function createWorkout(req, res) {
  const { title, load, reps } = req.body || {};

  const emptyFields = [];
  if (!title) emptyFields.push('title');
  if (load === undefined || load === null || load === '') emptyFields.push('load');
  if (reps === undefined || reps === null || reps === '') emptyFields.push('reps');
  if (emptyFields.length > 0) {
    return res.status(400).json({ error: 'Please fill in all the fields', emptyFields });
  }
  if (Number.isNaN(Number(load)) || Number.isNaN(Number(reps))) {
    return res.status(400).json({ error: 'load and reps must be numbers' });
  }

  const workout = await store.create({
    title,
    load: Number(load),
    reps: Number(reps),
  });
  res.status(201).json(workout);
}

// DELETE /api/workouts/:id → delete by id
async function deleteWorkout(req, res) {
  const workout = await store.deleteById(req.params.id);
  if (!workout) {
    return res.status(404).json({ error: 'No such workout' });
  }
  res.status(200).json(workout);
}

module.exports = { getWorkouts, createWorkout, deleteWorkout };
