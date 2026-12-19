import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/data/nav";
import { chime } from "@/features/sound/sound";

export const stops: Record<string, string[][]> = {
  "/": [["Survey Run", "survey"], ["Selected work", "work"], ["Get in touch", "contact"]],
  "/about": [["Experience", "experience"], ["Mapping with IDW", "field-note"], ["My keyboard", "setup"]],
  "/projects": [["CERITA", "cerita"], ["Abhati Logistics", "abhati-logistics"], ["Purbalingga IDW", "purbalingga-idw"]],
};

export default function TrailNav({ path }: { path: string }) {
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);
  const focusPanel = useRef(false);
  const item = NAV_LINKS[active];

  useEffect(() => {
    if (focusPanel.current && active >= 0) root.current?.querySelector<HTMLAnchorElement>("#trail-sheet a")?.focus();
    focusPanel.current = false;
  }, [active]);

  function close() {
    window.clearTimeout(timer.current);
    setActive(-1);
  }
  function reveal(i: number) {
    window.clearTimeout(timer.current);
    if (i !== active) chime([392, 494, 587][i]);
    setActive(i);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) {
        root.current.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
      }
      close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div ref={root} className="trail" onPointerLeave={() => {
      if (!root.current?.querySelector(".trail-sheet:focus-within")) timer.current = window.setTimeout(close, 160);
    }} onPointerEnter={() => window.clearTimeout(timer.current)}>
      {NAV_LINKS.map(({ href, label }, i) => (
        <div key={href} className="trail-stop">
          <Link href={href} onPointerEnter={e => {
            if (e.pointerType === "mouse" && !root.current?.querySelector(".trail-sheet:focus-within")) reveal(i);
          }} aria-current={path === href ? "page" : undefined} onClick={close}
            onFocus={() => { if (active !== i) close(); }}>{label}</Link>
          <button aria-label={label + " shortcuts"} aria-expanded={active === i} aria-controls="trail-sheet"
            onClick={e => {
              if (active === i) close();
              else {
                focusPanel.current = !e.detail;
                reveal(i);
              }
            }}>
            <svg width="12" height="8" aria-hidden><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
          </button>
        </div>
      ))}
      <div id="trail-sheet" className="trail-sheet" hidden={!item} style={{ left: active * 100 - 74 }}>
        {item && <div key={item.href}>
          <svg viewBox="0 0 248 62" aria-hidden>
            <circle cx={50 + active * 66} cy="29" r="18" fill="#df8654"/>
            <path fill="#a6b894" d="M0 43 42 24 59 28 91 8 125 35 174 20 248 43V62H0Z"/>
            <path fill="#245341" d="M0 31Q75 62 130 39T248 25V62H0Z"/>
            <path d="M5 48Q65 60 133 45T244 33" fill="none" stroke="#f4f0e6" strokeWidth="2" strokeDasharray="4 5"/>
          </svg>
          {stops[item.href].map(([name, id]) => <Link key={id} href={item.href + "#" + id} onClick={close}>{name}<span aria-hidden>↗</span></Link>)}
        </div>}
      </div>
    </div>
  );
}
