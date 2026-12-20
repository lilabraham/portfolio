"use client";

import { useEffect, useRef } from "react";
import styles from "./WindStar.module.css";

export default function WindStar() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node || !window.IntersectionObserver) return;

    let inView = false;
    const update = () => {
      node.toggleAttribute("data-running", inView && !document.hidden);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className={styles.figure}>
      <div className={styles.stage} ref={stage}>
        <div className={styles.tilt} aria-hidden>
          <div className={styles.rotor}>
            {[0, 90, 180, 270].map(angle => (
              <svg key={angle} viewBox="0 0 400 400" style={{ transform: "rotateZ(" + angle + "deg) rotateX(12deg)" }}>
                <path fill="#128aa5" d="M165 183Q182 65 264 9Q226 78 238 144L249 177Z" />
                <path fill="#93edfa" d="M173 180Q186 75 264 9Q213 83 233 174Z" />
                <path fill="#fff" d="M185 165Q191 91 253 23Q205 92 212 154Z" />
                <path fill="none" stroke="#27859c" strokeWidth="1.4" d="M144 155Q165 57 249 11M125 128Q151 60 206 28M107 86l19-24" />
                <path fill="none" stroke="#44c3d6" strokeWidth="4" d="M160 149Q174 81 206 53M131 103l10-17" />
              </svg>
            ))}
          </div>
          {[0, 60, 120].map(angle => (
            <i key={angle} style={{ transform: "rotateZ(" + angle + "deg) rotateX(65deg)" }} />
          ))}
        </div>
        <div className={styles.core} aria-hidden />
      </div>
    </div>
  );
}
