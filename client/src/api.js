const BASE_URL = "/api/sudoku";

export async function solvePuzzle(grid) {
  const res = await fetch(`${BASE_URL}/solve`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ grid }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to solve");
  return data;
}

export async function validatePuzzle(grid) {
  const res = await fetch(`${BASE_URL}/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ grid }),
  });
  if (!res.ok) throw new Error("Failed to validate");
  return res.json();
}

export async function fetchHistory() {
  const res = await fetch(`${BASE_URL}/history`);
  if (!res.ok) throw new Error("Failed to fetch history");
  return res.json();
}
