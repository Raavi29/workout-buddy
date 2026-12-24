# MERN Stack — Workout Buddy (capstone, Task 35)

A full MERN CRUD app: list your workouts, add new ones, delete them. It's the
course's capstone, built exactly to the brief — **Express + Mongoose** backend,
**React** frontend with **Context + useReducer** state, and proper validation
error handling.

```
workout-buddy/
├── backend/    # Express REST API (routes / controllers / models)
└── frontend/   # React app (Vite)
```

## The clever bit: it runs with or without MongoDB

The brief uses MongoDB Atlas. To make the API **testable on any machine with no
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
- The **frontend** is complete React source and **compiles with a real Vite
  production build**. Seeing it live in a browser needs `npm run dev` on your
  machine (this study build is headless).
- Swapping to MongoDB Atlas needs your own free Atlas cluster and a connection
  string in `.env` — no account details are stored in this repo.

Nothing is submitted anywhere; the data is whatever you type in.
