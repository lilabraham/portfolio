import { test } from "node:test";
import assert from "node:assert/strict";
import { board, offsets, move, start } from "./rules.ts";

const dirs = Object.keys(offsets);
const walk = (path, run = start()) => [...path].reduce((s, d) => move(s, dirs.find(name => name[0] === d)), run);

test("board and all boundary, obstacle and legal transitions", () => {
  assert.deepEqual(board, ["..X.C", ".X.B.", ".X...", ".A.X.", "D..X."]);
  assert.deepEqual(offsets, { North: [-1,0], East: [0,1], South: [1,0], West: [0,-1] });
  for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) {
    if (board[row][col] === "X") continue;
    for (const dir of dirs) {
      const before = Object.freeze({ ...start(), row, col });
      const [r, c] = offsets[dir];
      const target = board[row + r]?.[col + c];
      const next = move(before, dir);
      if (!target || target === "X") {
        assert.match(next.message, /blocked/);
        assert.deepEqual({ ...next, message: before.message }, before);
      } else assert.deepEqual([next.row, next.col, next.moves], [row + r, col + c, 1]);
    }
  }
});

test("repeat visits, early dock, exact walkthrough, stable win and restart", () => {
  assert.equal(walk("NEWE").collected, "A");
  assert.equal(walk("NEWS").won, false);
  const outward = walk("NEENNEEN");
  assert.equal(outward.collected, "ABC");
  assert.equal(outward.won, false);
  const end = walk("SWWSSWWS", outward);
  assert.deepEqual([end.row, end.col, end.moves, end.won], [4, 0, 16, true]);
  for (const dir of dirs) assert.equal(move(end, dir), end);
  assert.deepEqual(start(), { row: 4, col: 0, collected: "", moves: 0, won: false, message: "At the dock." });
  assert.deepEqual(walk("NEENNEENSWWSSWWS"), end);
});

test("search reaches dock in all six marker orders", () => {
  const seen = new Set(), wins = new Set(), queue = [start()];
  for (const run of queue) {
    const id = [run.row, run.col, run.collected].join("/");
    if (seen.has(id)) continue;
    seen.add(id);
    if (run.won) wins.add(run.collected);
    else for (const dir of dirs) queue.push(move(run, dir));
  }
  assert.deepEqual([...wins].sort(), ["ABC","ACB","BAC","BCA","CAB","CBA"]);
});
