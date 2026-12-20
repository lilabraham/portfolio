"use client";

import { useEffect, useRef } from "react";
import styles from "./SunEye.module.css";

export default function SunEye() {
  const eye = useRef<HTMLDivElement>(null);
  const upper = useRef<SVGPathElement>(null);
  const lower = useRef<SVGPathElement>(null);
  const lash = useRef<SVGPathElement>(null);

  useEffect(() => {
    const node = eye.current;
    if (!node || !window.IntersectionObserver) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    let frame: number | undefined;

    // Both lashes meet on the same arc. Most of the travel is in the upper lid.
    const lids = (amount: number) => {
      const top = `M2 48Q${34 + 11 * amount} ${13 + 52 * amount} 94 ${13 + 52 * amount}Q${161 - 11 * amount} ${19 + 46 * amount} 180 29`;
      const bottom = `M2 48Q45 ${75 - 10 * amount} 94 ${77 - 12 * amount}Q150 ${77 - 12 * amount} 180 29`;
      upper.current?.setAttribute("d", top + "L200 30V0H0V48Z");
      lower.current?.setAttribute("d", bottom + "L200 30V90H0V48Z");
      lash.current?.setAttribute("d", top +
        `L198 ${7 + 11 * amount}Q150 ${29 + 42 * amount} 94 ${24 + 50 * amount}Q43 ${21 + 47 * amount} 2 48Z` +
        bottom + `Q150 ${72 - 7 * amount} 94 ${72 - 7 * amount}Q45 ${71 - 6 * amount} 2 48Z`);
    };
    const schedule = () => {
      timer = window.setTimeout(() => {
        const start = performance.now();
        const blink = (now: number) => {
          // Close quickly, stay shut briefly, then ease open.
          const ms = Math.max(0, now - start);
          const phase = Math.min(ms / 95, 1, Math.max(0, (285 - ms) / 155));
          if (ms < 285) {
            lids(phase * phase * (3 - 2 * phase));
            frame = requestAnimationFrame(blink);
          } else {
            openEye();
            schedule();
          }
        };
        frame = requestAnimationFrame(blink);
      }, 2600 + Math.random() * 3200);
    };

    const openEye = () => {
      upper.current?.removeAttribute("d");
      lower.current?.removeAttribute("d");
      lash.current?.removeAttribute("d");
    };
    const reset = () => {
      node.style.removeProperty("--yaw");
      node.style.removeProperty("--pitch");
    };
    const look = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / 320;
      const y = (event.clientY - rect.top - rect.height / 2) / 240;
      node.style.setProperty("--yaw", 23 * Math.tanh(x) + "deg");
      node.style.setProperty("--pitch", -11 * Math.tanh(y) + "deg");
    };
    const stop = () => {
      window.clearTimeout(timer);
      if (frame !== undefined) cancelAnimationFrame(frame);
      openEye();
      window.removeEventListener("pointermove", look);
      document.removeEventListener("pointerleave", reset);
      reset();
    };
    const update = () => {
      stop();
      if (!visible || motion.matches || document.hidden) return;
      schedule();
      window.addEventListener("pointermove", look);
      document.addEventListener("pointerleave", reset);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
      stop();
    };
  }, []);

  return (
    <div ref={eye} className={styles.eye} aria-hidden="true">
      <svg viewBox="0 0 200 90" fill="#18211e">
        <path fill="#d86927" d="M5 42Q44 2 107 8Q169 15 198 1L180 31L143 41L65 29Z" />
        <path d="M2 48Q34 13 92 13Q161 19 198 7L180 29Q150 77 93 77Q45 75 2 48Z" />
        <path d="M34 27Q77 1 138 14L185 5Q156 20 89 13Z M164 30L200 18L173 37Z" />
        <path fill="#b94f21" d="M109 81Q143 76 161 61L181 46Q158 76 109 81Z" />
      </svg>
      <div className={styles.socket}>
        <div className={styles.globe}>
          <div className={styles.iris}>
            <div className={styles.pupil} />
          </div>
        </div>
      </div>
      <svg viewBox="0 0 200 90" fill="var(--color-background)">
        <path ref={lower} />
        <path ref={upper} />
        <path ref={lash} fill="#18211e" />
      </svg>
    </div>
  );
}
