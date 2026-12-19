import { useEffect, useRef } from "react";
import type { Run } from "../survey-run/rules";

export type View = { run: Run; board: string[] } | null;
export type Phase = "poster" | "ready" | "failed" | "retry";
export const ENABLE_3D = true;
type Renderer = ReturnType<typeof import("./renderer").mount>;

type Props = {
  view: View;
  flat: boolean;
  attempt: number;
  phase: Phase;
  change: (phase: Phase) => void;
};

export default function Stage({ view, flat, attempt, phase, change }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<Renderer | null>(null);
  const current = useRef(view);
  const flatMode = useRef(flat);
  const sync = useRef<() => void>(() => {});

  useEffect(() => {
    flatMode.current = flat;
    sync.current();
    if (!flat) engine.current?.show(current.current);
  }, [flat]);
  useEffect(() => {
    current.current = view;
    if (!flatMode.current) engine.current?.show(view);
  }, [view]);

  useEffect(() => {
    const container = host.current;
    if (!ENABLE_3D || !container || !window.IntersectionObserver) return;
    const allowed = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let visible = false, loading = false, stopped = false;
    let cancel: (() => void) | undefined;
    let release: ((owned: boolean) => void) | undefined;

    function stop() {
      stopped = true;
      cancel?.();
      const owned = !!engine.current;
      engine.current?.dispose();
      engine.current = null;
      release?.(owned);
      release = undefined;
    }
    function fail() {
      if (stopped) return;
      stop();
      change("failed");
    }
    async function load() {
      loading = true;
      try {
        const canvas = document.createElement("canvas");
        canvas.tabIndex = -1;
        const gl = canvas.getContext("webgl2", {
          antialias: navigator.hardwareConcurrency > 4, powerPreference: "low-power", alpha: true,
        });
        if (!gl) return fail();
        release = owned => {
          canvas.removeEventListener("webglcontextlost", fail);
          canvas.remove();
          // R3F releases a mounted context when its root unmounts.
          if (!owned && !gl.isContextLost()) gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
        canvas.addEventListener("webglcontextlost",fail);
        const { mount } = await import("./renderer");
        if (stopped) return;
        container?.append(canvas);
        engine.current = mount(canvas,gl,() => change("ready"),fail);
        engine.current.show(current.current);
        update();
      } catch {
        fail();
      }
    }
    function update() {
      cancel?.();
      if (stopped || !allowed.matches) return;
      const hidden = !visible || document.hidden || flatMode.current;
      if (engine.current) {
        engine.current.pause(hidden);
        return;
      }
      if (hidden || loading || document.readyState !== "complete") return;
      const poster = container?.parentElement?.querySelector("img");
      if (poster && !poster.complete) return;
      if (window.requestIdleCallback) {
        const id = window.requestIdleCallback(load,{ timeout: 2000 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(load,1000);
        cancel = () => window.clearTimeout(id);
      }
    }
    function preference() {
      if (!allowed.matches) {
        stop();
        change("poster");
      } else if (current.current) {
        change("retry");
      } else {
        stopped = loading = false;
        update();
      }
    }
    sync.current = update;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(container);
    const poster = container.parentElement?.querySelector("img");
    poster?.addEventListener("load",update);
    allowed.addEventListener("change",preference);
    window.addEventListener("load",update);
    document.addEventListener("visibilitychange",update);
    return () => {
      sync.current = () => {};
      stop();
      observer.disconnect();
      poster?.removeEventListener("load",update);
      allowed.removeEventListener("change",preference);
      window.removeEventListener("load",update);
      document.removeEventListener("visibilitychange",update);
    };
  }, [attempt, change]);

  return <div aria-hidden ref={host} className={"scene " + (phase === "ready" && !flat ? "visible-scene" : "")} />;
}
