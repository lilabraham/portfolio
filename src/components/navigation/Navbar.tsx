"use client";

import TrailNav, { stops } from "./TrailNav";
import SoundSwitch from "@/features/sound/SoundSwitch";
import { chime } from "@/features/sound/sound";
import { trapTab } from "./dialog";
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
      {label}
    </Link>
  ));
  const email = <a className="flex min-h-11 items-center" href={"mailto:" + profile.email}>Email ↗</a>;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container as="nav" className="flex h-16 items-center justify-between text-sm font-medium">
        <Link href="/" className="flex min-h-11 items-center gap-2 font-bold tracking-tight sm:text-base">
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M4 14C8 2 19 1 24 6S36 13 32 24 12 36 5 29 2 20 4 14Z"/>
            <path d="M8 26Q12 19 18 18c6-1 3-7-1-4-4 3-2 9 3 9s8-6 6-13Q23 12 19 10C12 9 8 17 12 22" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          {profile.name}
        </Link>
        <div className="hidden items-center gap-2 lg:flex">
          <TrailNav key={path} path={path} />
          <SoundSwitch />
          <button className="action gap-2 px-3" aria-label="Search the portfolio" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" onClick={event => { event.currentTarget.focus(); chime(494); open(); }}>
            <svg aria-hidden width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="8" cy="8" r="6" /><path d="m13 13 5 5" />
            </svg>
            Search <kbd className="text-xs text-muted" aria-hidden>Ctrl / &#8984; K</kbd>
          </button>
          {email}
        </div>
        <button className="action px-3 lg:hidden" aria-expanded={expanded} aria-controls="navigation"
          onClick={event => { event.currentTarget.focus(); chime(392); menu.current?.showModal(); setExpanded(true); }}>Menu</button>
        <dialog onKeyDown={trapTab} ref={menu} id="navigation" aria-label="Navigation" onClose={() => setExpanded(false)}>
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
