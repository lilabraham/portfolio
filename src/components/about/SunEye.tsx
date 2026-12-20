"use client";

import { useEffect, useRef } from "react";
import styles from "./SunEye.module.css";

export default function SunEye() {
  const eye = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = eye.current;
    if (!node || !window.IntersectionObserver) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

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
      window.removeEventListener("pointermove", look);
      document.removeEventListener("pointerleave", reset);
      reset();
    };
    const update = () => {
      if (!visible || motion.matches) return stop();
      window.addEventListener("pointermove", look);
      document.addEventListener("pointerleave", reset);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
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
    </div>
  );
}
