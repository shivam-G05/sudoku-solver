import { useEffect, useState } from "react";
import SudokuGrid from "./components/SudokuGrid.jsx";
import { solvePuzzle, fetchHistory } from "./api.js";
import { SAMPLE_PUZZLES, emptyGrid } from "./samplePuzzles.js";
import "./App.css";

export default function App() {
  const [grid, setGrid] = useState(() => SAMPLE_PUZZLES[0].map((row) => [...row]));
  const [solvedMask, setSolvedMask] = useState(() => emptyGrid());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [solveTimeMs, setSolveTimeMs] = useState(null);
  const [history, setHistory] = useState([]);

  async function loadHistory() {
    try {
      setHistory(await fetchHistory());
    } catch {
      // history is a nice-to-have; ignore failures silently
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  function handleCellChange(row, col, value) {
    setSolvedMask((prev) => {
      const next = prev.map((r) => [...r]);
      next[row][col] = false;
      return next;
    });
    setGrid((prev) => {
      const next = prev.map((r) => [...r]);
      next[row][col] = value;
      return next;
    });
  }

  async function handleSolve() {
    setError("");
    setLoading(true);
    setSolveTimeMs(null);
    try {
      const before = grid.map((row) => [...row]);
      const data = await solvePuzzle(before);
      const mask = before.map((row, r) => row.map((val, c) => val === 0 && data.grid[r][c] !== 0));
      setGrid(data.grid);
      setSolvedMask(mask);
      setSolveTimeMs(data.solveTimeMs);
      loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setGrid(emptyGrid());
    setSolvedMask(emptyGrid());
    setError("");
    setSolveTimeMs(null);
  }

  function handleSample() {
    const puzzle = SAMPLE_PUZZLES[Math.floor(Math.random() * SAMPLE_PUZZLES.length)];
    setGrid(puzzle.map((row) => [...row]));
    setSolvedMask(emptyGrid());
    setError("");
    setSolveTimeMs(null);
  }

  return (
    <div className="app">
      <h1>Sudoku Solver</h1>
      <p className="subtitle">Enter a puzzle (or load a sample) and let the backtracking solver fill it in.</p>

      <div className="controls">
        <button onClick={handleSolve} disabled={loading}>
          {loading ? "Solving..." : "Solve"}
        </button>
        <button onClick={handleSample}>Load sample</button>
        <button onClick={handleClear}>Clear</button>
      </div>

      {error && <p className="error">{error}</p>}
      {solveTimeMs !== null && !error && (
        <p className="success">Solved in {solveTimeMs}ms</p>
      )}

      <SudokuGrid grid={grid} solvedMask={solvedMask} onCellChange={handleCellChange} />

      {history.length > 0 && (
        <div className="history">
          <h2>Recent solves</h2>
          <ul>
            {history.map((h) => (
              <li key={h._id}>
                {h.solved ? "Solved" : "Unsolvable"} in {h.solveTimeMs}ms
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
