"use client";

import "./fox-nav.css";
import TrailNav, { stops } from "./TrailNav";
import SoundSwitch from "@/features/sound/SoundSwitch";
import { chime } from "@/features/sound/sound";
import { trapTab } from "./dialog";
import { Landmark, Village } from "./Village";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { useCommandPalette } from "@/context/CommandPaletteContext";
import Container from "@/components/ui/Container";

export default function Navbar() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const { open } = useCommandPalette();
  const links = NAV_LINKS.map(({ href, label }) => (
    <Link key={href} className="flex min-h-11 items-center underline-offset-8" href={href}
      aria-current={path === href ? "page" : undefined} onClick={() => menu.current?.close()}>
      <Landmark href={href} />{label}
    </Link>
  ));
  const email = (
    <a className="letter" href={"mailto:" + profile.email}>
      <svg aria-hidden width="30" height="26" viewBox="0 0 32 26" stroke="#512f1d" strokeWidth="1.4" strokeLinejoin="round">
        <rect x="2" y="4" width="28" height="19" rx="1" fill="#e6b568" />
        <path d="M2 22 16 11 30 22Z" fill="#ffe2a4" />
        <path d="M2 4 16 16 30 4Z" fill="#fff0c6" />
        <circle cx="16" cy="14" r="4" fill="#c74720" />
        <path d="m14 14 2-2 2 2-2 2Z" fill="#ffbd62" stroke="none" />
      </svg>
      Email <span aria-hidden>↗</span>
    </a>
  );

  return (
    <header className="fox-nav sticky top-0 z-40">
      <Container as="nav" className="flex h-16 items-center justify-between text-sm font-medium">
        <Link href="/" className="signature" aria-label={profile.name + " — Home"}>
          <svg width="54" height="54" viewBox="-29 -29 58 58" aria-hidden>
            <circle r="27" fill="#ffedc8" stroke="#9f4223" strokeWidth="1.5" strokeDasharray="58 3 12 2 36 4" />
            <circle r="24.5" stroke="#cc8e4b" fill="none" />
            <g className="fox-tails">
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} transform={"rotate(" + i * 40 + ")"}
                  fill={i % 3 === 0 ? "#ac3e1b" : "#df732c"}
                  d="M-4 -7Q-10 -15 3 -23Q-2 -17 1 -13Q4 -8 -4 -7Z" />
              ))}
            </g>
            <path fill="#182822" d="M-8 -8L-3 -5Q0 -6 3 -5L8 -8L6 1L0 8L-6 1Z" />
            <path fill="#ffbb62" d="M-5 -2L-1 0L-2 1ZM5 -2L1 0L2 1Z" />
          </svg>
          <span>{profile.name.split(" ")[0]}</span>
        </Link>
        <div className="nav-tools hidden lg:contents">
          <TrailNav key={path} path={path} />
          <div className="nav-actions">
            <SoundSwitch />
            <button className="nav-search" title="Search the portfolio (Ctrl / ⌘ K)" aria-label="Search the portfolio" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" onClick={event => { event.currentTarget.focus(); chime(494); open(); }}>
              <svg aria-hidden width="28" height="28" viewBox="0 0 28 28" stroke="#28362c" strokeWidth="1.8">
                <path d="m16 19 3-3 7 7-3 3Z" fill="#c25326" />
                <circle cx="11.5" cy="11.5" r="9" fill="#efb763" />
                <circle cx="11.5" cy="11.5" r="6" fill="#f9f4df" strokeWidth="1" />
                <path d="M8 12q0-4 4-4" fill="none" stroke="#8da597" />
              </svg>
              <span>Search</span>
            </button>
            {email}
          </div>
        </div>
        <button className="menu-trigger action px-3 lg:hidden" aria-expanded={expanded} aria-controls="navigation"
          onClick={event => { event.currentTarget.focus(); chime(392); menu.current?.showModal(); setExpanded(true); }}><Landmark href="/" />Menu</button>
        <dialog onKeyDown={trapTab} ref={menu} id="navigation" aria-label="Navigation" onClose={() => setExpanded(false)}>
          <Village current={path} />
          <button className="action mb-2 w-full" aria-haspopup="dialog"
            onClick={() => { menu.current?.close(); open(); }}>Search the portfolio</button>
          {links}
          {stops[path] && (
            <div className="my-3 bg-stage px-3">
              {stops[path].map(([name, id]) => (
                <Link key={id} href={"#" + id} className="flex min-h-11 items-center" onClick={() => menu.current?.close()}>{name}</Link>
              ))}
            </div>
          )}
          {email}<SoundSwitch />
          <button className="action mt-4" onClick={() => menu.current?.close()}>Close</button>
        </dialog>
      </Container>
    </header>
  );
}
