// 9x9 Sudoku solver using backtracking with basic constraint checks.
// `grid` is a 9x9 array of numbers, 0 meaning empty.

export function isValidPlacement(grid, row, col, num) {
  for (let i = 0; i < 9; i++) {
    if (grid[row][i] === num) return false;
    if (grid[i][col] === num) return false;
  }

  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (grid[r][c] === num) return false;
    }
  }

  return true;
}

export function isValidGrid(grid) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const val = grid[row][col];
      if (val === 0) continue;
      grid[row][col] = 0;
      const ok = isValidPlacement(grid, row, col, val);
      grid[row][col] = val;
      if (!ok) return false;
    }
  }
  return true;
}

function findEmptyCell(grid) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) return [row, col];
    }
  }
  return null;
}

// Solves in place. Returns true if solved, false if unsolvable.
export function solveSudoku(grid) {
  const empty = findEmptyCell(grid);
  if (!empty) return true;

  const [row, col] = empty;
  for (let num = 1; num <= 9; num++) {
    if (isValidPlacement(grid, row, col, num)) {
      grid[row][col] = num;
      if (solveSudoku(grid)) return true;
      grid[row][col] = 0;
    }
  }

  return false;
}
