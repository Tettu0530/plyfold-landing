import { useLayoutEffect, useRef, useState } from "preact/hooks";
import type { WindowLayout } from "../components/window.tsx";

/** The app window's own size by screen, before it's scaled to fit. */
export const views: Record<WindowLayout, { width: number; height: number }> = {
  full: { width: 1200, height: 740 },
  panes: { width: 820, height: 680 },
  rows: { width: 400, height: 660 },
};

/** Where pane `i` of `n` is in the window: 44 + 240 of rail and sidebar, a 40px title bar, a 28px status bar. */
export function paneBox(i: number, n: number, layout: WindowLayout, width: number, height: number) {
  const left = layout === "full" ? 285 : 1;
  const columns = layout === "rows" ? 1 : n === 4 ? 2 : Math.max(1, n);
  const w = (width - 1 - left) / columns;
  const h = (height - 70) / Math.ceil(Math.max(1, n) / columns);
  return { left: `${left + (i % columns) * w}px`, top: `${41 + Math.floor(i / columns) * h}px`, width: `${w}px`, height: `${h}px` };
}

/** Picks the window's layout for this screen, and the scale that fits it into the element at `ref`. Null until measured. */
export function useFit() {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<{ layout: WindowLayout; scale: number } | null>(null);
  useLayoutEffect(() => {
    const measure = () => {
      const layout = window.innerWidth >= 1024 ? "full" : window.innerWidth >= 640 ? "panes" : "rows";
      setView({ layout, scale: ref.current!.clientWidth / views[layout].width });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return { ref, view };
}
