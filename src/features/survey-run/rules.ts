export const board = ["..X.C", ".X.B.", ".X...", ".A.X.", "D..X."];
export const markers = ["A", "B", "C"];
export const offsets = {
  North: [-1, 0], East: [0, 1], South: [1, 0], West: [0, -1],
} as const;
export type Direction = keyof typeof offsets;
export type Run = {
  row: number;
  col: number;
  collected: string;
  moves: number;
  won: boolean;
  message: string;
};

export function start(): Run {
  return { row: 4, col: 0, collected: "", moves: 0, won: false, message: "At the dock." };
}

export function move(run: Run, direction: Direction): Run {
  if (run.won) return run;
  const [dr, dc] = offsets[direction];
  const row = run.row + dr;
  const col = run.col + dc;
  const cell = board[row]?.[col];
  if (!cell || cell === "X") {
    const reason = cell ? "a ridge" : "the edge of the map";
    return { ...run, message: "The path " + direction.toLowerCase() + " is blocked by " + reason + "." };
  }
  const found = markers.includes(cell) && !run.collected.includes(cell);
  const collected = found ? run.collected + cell : run.collected;
  const full = collected.length === markers.length;
  const won = full && cell === "D";
  let message = "Moved " + direction.toLowerCase() + ".";
  if (found) message = "Collected marker " + cell + ".";
  if (full) message += " Return to the dock.";
  if (cell === "D") message = won ? "Survey complete! You’re back at the dock." : "You’re back at the dock. Keep collecting markers.";
  return { row, col, collected, won, moves: run.moves + 1, message };
}
