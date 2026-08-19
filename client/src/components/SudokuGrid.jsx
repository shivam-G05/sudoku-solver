export default function SudokuGrid({ grid, solvedMask, onCellChange }) {
  function handleChange(row, col, rawValue) {
    const digits = rawValue.replace(/[^1-9]/g, "");
    const value = digits.length ? Number(digits[digits.length - 1]) : 0;
    onCellChange(row, col, value);
  }

  return (
    <div className="sudoku-grid">
      {grid.map((row, r) =>
        row.map((value, c) => {
          const wasSolved = solvedMask?.[r]?.[c];
          const boxRight = c % 3 === 2 && c !== 8;
          const boxBottom = r % 3 === 2 && r !== 8;
          return (
            <input
              key={`${r}-${c}`}
              className={`sudoku-cell ${wasSolved ? "solved" : ""} ${
                boxRight ? "box-right" : ""
              } ${boxBottom ? "box-bottom" : ""}`}
              value={value === 0 ? "" : value}
              onChange={(e) => handleChange(r, c, e.target.value)}
              inputMode="numeric"
              maxLength={1}
            />
          );
        })
      )}
    </div>
  );
}
