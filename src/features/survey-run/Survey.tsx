import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { board, markers, type Direction, type Run } from "./rules";

const symbols: Record<string, string> = { A: "△ A", B: "◇ B", C: "○ C", D: "D", X: "×", ".": "" };
const arrows: Record<string, Direction> = {
  ArrowUp: "North", ArrowDown: "South", ArrowLeft: "West", ArrowRight: "East",
};

export function FlatBoard({ run }: { run: Run }) {
  return (
    <div className="flat-board" role="img" aria-label="Survey map. North is up. Rows and columns start at zero. The dock is at row 4, column 0. Marker A is at row 3, column 1. B is at row 1, column 3. C is at row 0, column 4. Ridges block column 2 in row 0, column 1 in rows 1 and 2, and column 3 in rows 3 and 4.">
      {board.map((row, r) => [...row].map((cell, c) => (
        <div key={r + "-" + c} data-cell={cell} aria-hidden>
          {run.collected.includes(cell) ? "✓ " + cell : symbols[cell]}
          {run.row === r && run.col === c && <i />}
        </div>
      )))}
    </div>
  );
}

type Props = {
  run: Run;
  step: (direction: Direction) => void;
  restart: () => void;
  exit: () => void;
  toggle?: () => void;
  live: boolean;
};

export function Controls({ run, step, restart, exit, toggle, live }: Props) {
  const pad = useRef<HTMLDivElement>(null);
  useEffect(() => {
    pad.current?.focus({ preventScroll: true });
    pad.current?.closest("section")?.scrollIntoView({ block: "start" });
  }, []);

  function shortcut(event: KeyboardEvent) {
    const direction = arrows[event.key];
    if (!direction || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (!event.repeat) step(direction);
  }

  return (
    <div className="survey" data-won={run.won}>
      <div role="status" aria-atomic="true">
        <strong key={run.collected + run.won} className={run.collected ? "progress" : undefined}>{run.message}</strong>
        <p>Row {run.row}, column {run.col} · {run.moves} {run.moves === 1 ? "move" : "moves"}</p>
        <p>{run.collected.length}/3 markers · {markers.map(m => (run.collected.includes(m) ? "✓ " + m : symbols[m])).join("  ")}</p>
      </div>
      <div className="pad" role="group" tabIndex={0} ref={pad} aria-label="Survey controls" aria-describedby="instructions" onKeyDown={shortcut}>
        {Object.values(arrows).map(direction => (
          <button key={direction} className="action" onClick={() => step(direction)}>{direction}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4">
        {toggle && <button onClick={toggle}>Use {live ? "2D" : "3D"} board</button>}
        <button onClick={restart}>Restart</button>
        <button onClick={exit}>Exit</button>
      </div>
      {run.won && <Link className="out font-semibold" href="/projects#purbalingga-idw">View the IDW project</Link>}
    </div>
  );
}
