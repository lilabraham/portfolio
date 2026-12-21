import { Landmark, Village } from "./Village";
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
      <svg className="ridge-lines" viewBox="0 0 540 52" preserveAspectRatio="none" aria-hidden="true" fill="none">
        <g stroke="#84602b" opacity=".22">
          {[0, 5, 10, 15].map(y => (
            <path key={y} transform={`translate(0 ${y})`} d="M0 8Q32 1 56 -19M93 -18C119 9 158 -26 181 -9S235 -5 255 -18M320 -18Q370 11 411 -19M483 -18Q510 6 540 4M0 28C43 10 53 68 109 48S172 16 210 39 269 59 303 45 355 20 383 38 423 58 463 48 497 25 540 28"/>
          ))}
        </g>
        <path stroke="#ae4922" opacity=".65" strokeDasharray="3 4" strokeWidth="1.4" d="M0 39Q32 31 47 40C98 54 139 50 174 40S219 37 232 41Q314 59 363 40T411 41Q491 59 540 37"/>
      </svg>
      {NAV_LINKS.map(({ href, label }, i) => (
        <div key={href} className="trail-stop">
          <Link href={href} onPointerEnter={e => {
            if (e.pointerType === "mouse" && !root.current?.querySelector(".trail-sheet:focus-within")) reveal(i);
          }} aria-current={path === href ? "page" : undefined} onClick={close}
            onFocus={() => { if (active !== i) close(); }}><Landmark href={href} />{label}</Link>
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
      <div id="trail-sheet" className="trail-sheet" hidden={!item}
        style={{ left: `${(active + 0.5) * 100 / NAV_LINKS.length}%` }}>
        {item && <div key={item.href}>
          <Village current={item.href} />
          {stops[item.href].map(([name, id]) => <Link key={id} href={item.href + "#" + id} onClick={close}>{name}<span aria-hidden>↗</span></Link>)}
        </div>}
      </div>
    </div>
  );
}
