"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { setSound } from "./sound";

const SoundContext = createContext({ audible: false, unavailable: false, toggle: () => {} });

export function SoundProvider({ children }: { children: ReactNode }) {
  const [audible, setAudible] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  function applySound(on: boolean) {
    const available = setSound(on);
    setAudible(on && available);
    setUnavailable(!available);
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let on = true;
      try {
        on = localStorage.getItem("portfolio:sound") !== "off";
      } catch { /* Storage may be disabled. */ }
      applySound(on);
    });
    return () => {
      cancelAnimationFrame(frame);
      setSound(false);
    };
  }, []);

  function toggle() {
    applySound(!audible);
    try {
      localStorage.setItem("portfolio:sound", audible ? "off" : "on");
    } catch { /* Keep the preference for this visit. */ }
  }

  return <SoundContext.Provider value={{ audible, unavailable, toggle }}>{children}</SoundContext.Provider>;
}

export default function SoundSwitch() {
  const { audible, unavailable, toggle } = useContext(SoundContext);
  return (
    <button className="sound-switch" aria-label="Interface sounds" aria-pressed={audible}
      title={audible ? "Mute sounds" : "Enable sounds"} disabled={unavailable} onClick={toggle}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 9h4l5-5v16l-5-5H3Z" />
        <path d={audible ? "M16 8q4 4 0 8M19 5q7 7 0 14" : "m16 10 5 5m0-5-5 5"} />
      </svg>
      <span>{unavailable ? "Sound unavailable" : audible ? "Sound on" : "Sound off"}</span>
    </button>
  );
}
