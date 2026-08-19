# Sudoku Solver (MERN)

Enter (or load a sample) 9x9 Sudoku puzzle and solve it instantly with a backtracking
solver. Every solve attempt is logged to MongoDB.

## Stack
- **MongoDB** — stores puzzle/solve history (`Puzzle` model)
- **Express** — REST API with the backtracking solver + validator
- **React** (Vite) — editable Sudoku grid
- **Node.js** — server runtime

## Project structure
```
sudoku-solver/
  server/   Express API + Mongoose model + solver algorithm
  client/   React app (Vite)
```

## Setup

### 1. Start MongoDB
Make sure a MongoDB instance is running locally (default `mongodb://127.0.0.1:27017`),
or point `MONGO_URI` at Atlas/another instance.

### 2. Backend
```bash
cd server
cp .env.example .env   # edit MONGO_URI / PORT if needed
npm install
npm run dev             # starts on http://localhost:5002
```

### 3. Frontend
```bash
cd client
npm install
npm run dev              # starts on http://localhost:5174
```

The Vite dev server proxies `/api` requests to the backend (see `client/vite.config.js`).

## API
- `POST /api/sudoku/solve` — body `{ "grid": number[9][9] }` (0 = empty), returns the
  solved grid, or 422 if the puzzle has no solution.
- `POST /api/sudoku/validate` — checks a partially-filled grid for conflicts.
- `GET /api/sudoku/history` — last 20 solve attempts.
