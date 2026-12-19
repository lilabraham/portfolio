"use client";

import { useState } from "react";
import { chime } from "@/features/sound/sound";

export default function KeyStudy() {
  const [open, setOpen] = useState(false);
  return (
    <button className="key-study" aria-expanded={open} onClick={() => {
      setOpen(!open);
      chime(open ? 330 : 494);
    }}>
      <svg width="112" height="132" viewBox="0 0 120 150" aria-hidden>
        <path d="m10 118 50-18 50 18v9l-50 19-50-19Z" fill="#18392d"/>
        <path d="m10 118 50-18 50 18-50 18Z" fill="#698b74"/>
        <g className="switch-body" stroke="#172e26" strokeLinejoin="round" strokeWidth="2">
          <path fill="#d3ddb7" d="M29 86 60 76 91 86V106L60 117 29 106Z"/>
          <path fill="#92b293" d="m29 86 31-11 31 11-31 12Z"/>
          <path fill="#b3452a" d="m48 84 7-3v-8h10v8l8 3v7l-13 4-12-4Z"/>
        </g>
        <g className="key-cap" stroke="#15382f" strokeWidth="2" strokeLinejoin="round">
          <path fill="#deb466" d="M15 26 106 26 112 53Q114 59 108 62L65 78Q60 80 54 78L12 62Q7 60 9 54Z"/>
          <path fill="#f6d88e" d="M60 46 106 26 112 53Q114 59 108 62L60 79Z"/>
          <path fill="#fff0c7" d="M19 20 55 7Q60 5 66 7L102 20Q112 25 102 31L65 46Q60 48 55 46L19 31Q9 25 19 20Z"/>
          <path fill="#a43722" stroke="none" d="m41 30 24-14 14 18-16-6Z"/>
        </g>
      </svg>
      <span>
        <strong>{open ? "Put the key back" : "Lift a keycap"}</strong>
        <span>{open ? "A Jwick T1 switch sits beneath the PBT keycap." : "Take a look inside my keyboard."}</span>
      </span>
    </button>
  );
}
