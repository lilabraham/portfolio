"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCommandPalette } from "@/context/CommandPaletteContext";
import { NAV_LINKS, type NavLink } from "@/lib/data/nav";
import { socialLinks } from "@/lib/data/social";
import { trapTab } from "./dialog";
import styles from "./CommandPalette.module.css";

type ProjectLink = NavLink & { keywords: string };

export default function CommandPalette({ projects }: { projects: ProjectLink[] }) {
  const { isOpen, close, toggle } = useCommandPalette();
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const term = query.trim().toLowerCase();
  const groups = [
    { name: "Pages", items: NAV_LINKS },
    { name: "Projects", items: term ? projects : [] },
    { name: "Contact", items: socialLinks },
  ];
  const results = groups.flatMap(({ name, items }) =>
    items.filter(item => {
      const keywords = "keywords" in item ? item.keywords : "";
      return (item.label + " " + keywords).toLowerCase().includes(term);
    }).map(item => ({ ...item, group: name }))
  );

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!event.repeat && !document.querySelector("#navigation[open]")) toggle();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [toggle]);

  useEffect(() => {
    if (isOpen) {
      dialog.current?.showModal();
      list.current?.scrollTo(0, 0);
    } else dialog.current?.close();
  }, [isOpen]);

  return (
    <dialog id="palette" className={styles.palette} closedby="any" ref={dialog}
      aria-label="Search the portfolio" onKeyDown={trapTab}
      onClose={() => { close(); setQuery(""); setActive(-1); }}>
      <div className={styles.search}>
        <svg aria-hidden width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="8" cy="8" r="6" /><path d="m13 13 5 5" />
        </svg>
        <input aria-label="Search pages, projects and contacts" placeholder="Search the portfolio"
          value={query} autoComplete="off" spellCheck={false}
          onChange={e => {
            setQuery(e.target.value);
            setActive(e.target.value.trim() ? 0 : -1);
            list.current?.scrollTo(0, 0);
          }}
          onKeyDown={e => {
            if (!results.length || e.nativeEvent.isComposing) return;
            const links = list.current?.querySelectorAll("a");
            if (e.key === "Enter") links?.[active]?.click();
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const down = e.key === "ArrowDown";
              const next = active < 0 ? (down ? 0 : results.length - 1)
                : (active + (down ? 1 : -1) + results.length) % results.length;
              setActive(next);
              links?.[next]?.scrollIntoView({ block: "nearest" });
            }
          }} />
        <button onClick={close}>Close</button>
      </div>
      <div ref={list} className={styles.results}>
        <span role="status" className="sr-only">
          {results.length ? results[active]?.label : "No matches"}
        </span>
        {!results.length && <p>No matches. Try a project name or a technology like Python.</p>}
        {results.map(({ label, href, group }, index) => (
          <Fragment key={href}>
            {group !== results[index - 1]?.group && <h2>{group}</h2>}
            <Link href={href} prefetch={false} onClick={close}
              aria-current={path === href ? "page" : undefined}
              data-active={active === index}
              onPointerMove={event => { if (event.pointerType === "mouse" && active !== index) setActive(index); }}
              onFocus={() => setActive(index)}>
              <span>{label}</span>
              {path === href && <small>Current page</small>}
              <span aria-hidden>{group === "Contact" ? "↗" : "→"}</span>
            </Link>
          </Fragment>
        ))}
      </div>
      <div className={styles.hints} aria-hidden>
        <span>↑ ↓ Move</span><span>Enter Open</span><span>Esc Close</span>
      </div>
    </dialog>
  );
}
