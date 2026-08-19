import express from "express";
import { solveSudoku, isValidGrid } from "../utils/solveSudoku.js";
import Puzzle from "../models/Puzzle.js";

const router = express.Router();

function validateGridShape(grid) {
  if (!Array.isArray(grid) || grid.length !== 9) return false;
  return grid.every(
    (row) =>
      Array.isArray(row) &&
      row.length === 9 &&
      row.every((cell) => Number.isInteger(cell) && cell >= 0 && cell <= 9)
  );
}

// POST /api/sudoku/solve  { grid: number[9][9] }  (0 = empty cell)
router.post("/solve", async (req, res) => {
  try {
    const { grid } = req.body;
    if (!validateGridShape(grid)) {
      return res.status(400).json({ error: "grid must be a 9x9 array of numbers 0-9" });
    }

    const working = grid.map((row) => [...row]);
    if (!isValidGrid(working)) {
      return res.status(400).json({ error: "grid contains a conflicting placement" });
    }

    const start = Date.now();
    const solved = solveSudoku(working);
    const solveTimeMs = Date.now() - start;

    await Puzzle.create({
      initialGrid: grid,
      solvedGrid: solved ? working : undefined,
      solved,
      solveTimeMs,
    });

    if (!solved) {
      return res.status(422).json({ error: "This puzzle has no solution", solved: false });
    }

    res.json({ solved: true, grid: working, solveTimeMs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/sudoku/validate  { grid }
router.post("/validate", (req, res) => {
  const { grid } = req.body;
  if (!validateGridShape(grid)) {
    return res.status(400).json({ error: "grid must be a 9x9 array of numbers 0-9" });
  }
  const working = grid.map((row) => [...row]);
  res.json({ valid: isValidGrid(working) });
});

// GET /api/sudoku/history
router.get("/history", async (_req, res) => {
  try {
    const history = await Puzzle.find().sort({ createdAt: -1 }).limit(20);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
