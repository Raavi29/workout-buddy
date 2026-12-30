# Workout Buddy

A workout log: add a workout, see your list, delete what you don't need. Built
with the MERN stack: an **Express + Mongoose** API and a **React** frontend that
keeps its state with **Context + useReducer**.

```
workout-buddy/
├── backend/    # Express REST API (routes / controllers / models)
└── frontend/   # React app (Vite)
```

## It runs with or without MongoDB

The real database is MongoDB Atlas. To make the API **testable on any machine with no
database**, the backend talks to a small *store* interface with two
implementations:

- `store/mongoStore.js` — the real one, wrapping the Mongoose model (used by
  default, connects to Atlas).
- `store/memoryStore.js` — an in-memory version with the same methods (used by
  the tests and when you just want to try the app).

`store/index.js` picks one based on the `STORE` env var. The controllers never
know which is active — that's dependency inversion, and it's why the tests are
fast and need no setup.

## Run the backend

```bash
cd backend
npm install

# Option A — no database, in-memory data (great for a quick look):
STORE=memory npm start           # → http://localhost:4000

# Option B — real MongoDB Atlas:
cp .env.example .env             # then put your Atlas URI in .env
npm start

# Run the API tests (7 tests, in-memory, no DB needed):
npm test
```

### API

| Method | Route | Body | Does |
|--------|-------|------|------|
| GET    | `/api/workouts`     | — | all workouts, newest first |
| POST   | `/api/workouts`     | `{title, load, reps}` | create (400 + `emptyFields` if invalid) |
| DELETE | `/api/workouts/:id` | — | delete by id (404 if missing) |

## Run the frontend

```bash
cd frontend
npm install
npm run dev        # → http://localhost:5173 (proxies /api to :4000)
npm run build      # production build into dist/
```

The frontend fetches from `/api/workouts`; Vite's dev server proxies that to the
backend on port 4000, so start the backend first.

## How the React state works (Context + useReducer)

- `context/WorkoutContext.jsx` creates the context and a **reducer** with three
  actions: `SET_WORKOUTS` (load the list), `CREATE_WORKOUT` (prepend a new one),
  `DELETE_WORKOUT` (remove one). The reducer is a pure function — easy to reason
  about and test.
- `hooks/useWorkoutsContext.js` is a tiny hook so any component can read the
  state and `dispatch` actions.
- `pages/Home.jsx` loads workouts on mount; `WorkoutForm.jsx` POSTs a new one and
  shows backend validation errors next to the form; `WorkoutDetails.jsx` renders
  a card with a delete button and a "about N hours ago" timestamp.

## What's real vs. a stand-in

- The **backend** is complete and fully tested (7 passing tests over the real
  Express app).
- The **frontend** builds with Vite, and adding and deleting a workout has been
  checked in a browser against the in-memory API.
- Swapping to MongoDB Atlas needs your own free Atlas cluster and a connection
  string in `.env` — no account details are stored in this repo.

## About this repo

This is a worked project based on a Tutedude course, and I am still studying it. It is coursework, not original research, and nothing here was submitted to the course.
