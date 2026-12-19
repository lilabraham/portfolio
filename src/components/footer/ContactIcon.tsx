"use client";

import type { ReactNode } from "react";
import { rustle } from "@/features/sound/sound";

export default function ContactIcon({ href, label, children }: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a href={href} aria-label={label} className="contact-icon"
      onPointerEnter={event => { if (event.pointerType === "mouse") rustle(); }}
      onFocus={event => { if (event.currentTarget.matches(":focus-visible")) rustle(); }}>
      <span className="paper" aria-hidden>{children}</span>
      <span className="contact-label" aria-hidden>{label}</span>
    </a>
  );
}
