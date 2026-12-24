// API tests for the Workout Buddy backend.
// Runs against the in-memory store (no MongoDB needed):
//   STORE=memory node --test tests/
// Starts the real Express app on a random port and hits it over HTTP.
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert');

process.env.STORE = 'memory';
const app = require('../app');
const memory = require('../store/memoryStore');

let server, base;

before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}/api/workouts`;
});

after(() => server.close());
beforeEach(() => memory._reset());

test('GET returns an empty list initially', async () => {
  const res = await fetch(base);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), []);
});

test('POST creates a workout and returns 201 with an id', async () => {
  const res = await fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Chest', load: 50, reps: 10 }),
  });
  assert.strictEqual(res.status, 201);
  const body = await res.json();
  assert.strictEqual(body.title, 'Chest');
  assert.strictEqual(body.load, 50);
  assert.ok(body._id);
  assert.ok(body.createdAt);
});

test('POST with a missing field returns 400 and names the empty fields', async () => {
  const res = await fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '', load: 50 }),
  });
  assert.strictEqual(res.status, 400);
  const body = await res.json();
  assert.ok(body.error);
  assert.deepStrictEqual(body.emptyFields.sort(), ['reps', 'title']);
});

test('POST with non-numeric load returns 400', async () => {
  const res = await fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Legs', load: 'heavy', reps: 8 }),
  });
  assert.strictEqual(res.status, 400);
});

test('GET returns workouts newest first', async () => {
  for (const t of ['A', 'B', 'C']) {
    await memory.create({ title: t, load: 1, reps: 1 });
    await new Promise((r) => setTimeout(r, 2)); // ensure distinct timestamps
  }
  const list = await (await fetch(base)).json();
  assert.deepStrictEqual(list.map((w) => w.title), ['C', 'B', 'A']);
});

test('DELETE removes a workout and returns it', async () => {
  const created = await memory.create({ title: 'Back', load: 40, reps: 12 });
  const res = await fetch(`${base}/${created._id}`, { method: 'DELETE' });
  assert.strictEqual(res.status, 200);
  assert.strictEqual((await res.json()).title, 'Back');
  assert.deepStrictEqual(await (await fetch(base)).json(), []);
});

test('DELETE of a missing id returns 404', async () => {
  const res = await fetch(`${base}/doesnotexist`, { method: 'DELETE' });
  assert.strictEqual(res.status, 404);
});
