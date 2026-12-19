"use client";

import Image from "next/image";
import { chime } from "@/features/sound/sound";
import Stage, { type Phase } from "./Stage";
import Link from "next/link";
import { type ReactNode, useRef, useState } from "react";
import type { Direction, Run } from "../survey-run/rules";
import "../survey-run/game.css";

async function loadGame() {
  const [rules, ui] = await Promise.all([import("../survey-run/rules"), import("../survey-run/Survey")]);
  return { ...rules, ...ui };
}

type Session = { game: Awaited<ReturnType<typeof loadGame>>; run: Run };

export default function Atlas({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [notice, setNotice] = useState("");
  const [phase, change] = useState<Phase>("poster");
  const [flat, setFlat] = useState(false);
  const [attempt, retry] = useState(0);
  const live = phase === "ready" && !flat;
  function toggle() {
    if (phase !== "ready") {
      change("poster");
      retry(n => n + 1);
      setFlat(false);
    } else setFlat(!flat);
  }
  const launch = useRef<HTMLButtonElement>(null);
  async function play() {
    chime(392);
    setNotice("Opening Survey Run…");
    try {
      const game = await loadGame();
      setSession({ game, run: game.start() });
      setNotice("");
    } catch {
      setNotice("Survey Run couldn’t load. Refresh the page to try again.");
    }
  }
  function step(direction: Direction) {
    if (!session || session.run.won) return;
    const run = session.game.move(session.run, direction);
    if (run.moves !== session.run.moves) {
      chime(run.won ? 880 : run.collected !== session.run.collected ? 660 : 294);
    }
    setSession({ ...session, run });
  }
  function exit() {
    setSession(null);
    setFlat(false);
    requestAnimationFrame(() => launch.current?.focus());
  }

  return (
    <section id="survey" className={"min-w-0 lg:col-span-7 " + (session ? "playing" : "")}
      aria-label={session ? "Survey Run" : "Illustrative relief"}
      onKeyDown={e => { if (session && e.key === "Escape") exit(); }}>
      {session && (
        <div className="mb-3">
          <h2 className="text-4xl">Survey Run</h2>
          <p id="instructions" className="text-sm">Collect markers A, B, and C, then return to the dock (D). Use the arrow keys or direction buttons. Avoid ridges marked ×.</p>
        </div>
      )}
      <div className="plate">
        <picture hidden={!!session}>
          <source media="(max-width: 767px)" srcSet="/images/terrain/relief-small.webp" />
          <Image alt="" fill loading="eager" fetchPriority="high" unoptimized src="/images/terrain/relief.webp" />
        </picture>
        {session && !live && <session.game.FlatBoard run={session.run} />}
        <Stage view={session && { run: session.run, board: session.game.board }} flat={flat}
          phase={phase} change={change} attempt={attempt} />
        {!session && <span aria-hidden className="north">N</span>}
        {!session && children}
      </div>
      {session ? (
        <session.game.Controls run={session.run} step={step} exit={exit} live={live}
          toggle={phase === "poster" ? undefined : toggle}
          restart={() => setSession({ ...session, run: session.game.start() })} />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-strong pt-3">
          <p className="max-w-[36ch] text-sm text-muted">An illustrative relief map inspired by my <Link className="underline" href="/projects#purbalingga-idw">Purbalingga IDW project</Link>.</p>
          <button ref={launch} className="action border-pine text-pine" disabled={notice.startsWith("Opening")} onClick={play}><svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 1 15 8 3 15Z"/></svg>Play Survey Run</button>
        </div>
      )}
      <p role="status" className="text-sm">{notice || (phase === "failed" ? "The 3D view is unavailable. You can still play Survey Run in 2D." : "")}</p>
    </section>
  );
}
