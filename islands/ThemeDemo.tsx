import { useLayoutEffect, useRef, useState } from "preact/hooks";
import type { AppTheme } from "../components/app.tsx";
import { PlyfoldWindow, type WindowPane } from "../components/window.tsx";
import type { DemoText } from "../lib/demo.ts";
import { reduced } from "../lib/motion.ts";
import type { PlayText } from "../lib/play.ts";
import { useFit, views } from "../lib/useFit.ts";

const themes: AppTheme[] = ["dark", "black", "midnight", "espresso", "neon", "retro", "lagoon", "light", "paper", "bubblegum", "citrus"];
const panes: WindowPane[] = [
  { agent: "claude", part: 0.62 },
  { agent: "codex", part: 1, result: "passed" },
];

/** Press a color and it spreads over the app's window from there. */
export default function ThemeDemo({ m, p }: { m: DemoText; p: PlayText }) {
  const { ref, view } = useFit();
  const [theme, setTheme] = useState<AppTheme>("neon");
  const [under, setUnder] = useState<AppTheme | null>(null);
  const from = useRef({ x: 0, y: 0 });
  const top = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!under) return;
    const { x, y } = from.current;
    const at = `${x}px ${y}px`;
    const box = top.current!;
    const far = Math.hypot(Math.max(x, box.clientWidth - x), Math.max(y, box.clientHeight - y));
    const spread = box.animate([{ clipPath: `circle(0px at ${at})` }, { clipPath: `circle(${far}px at ${at})` }], { duration: 620, easing: "cubic-bezier(0.4, 0, 0.2, 1)" });
    spread.onfinish = () => setUnder(null);
    return () => spread.cancel();
  }, [under, theme]);

  function pick(next: AppTheme, button: HTMLElement) {
    if (next === theme) return;
    const b = button.getBoundingClientRect();
    const box = ref.current!.getBoundingClientRect();
    from.current = { x: b.left + b.width / 2 - box.left, y: b.top + b.height / 2 - box.top };
    if (!reduced()) setUnder(theme);
    setTheme(next);
  }

  const layout = view?.layout ?? "full";
  const { width } = views[layout];
  const height = layout === "full" ? 640 : 600;
  const scale = view?.scale ?? 1;
  const picture = (name: AppTheme) => (
    <div class="origin-top-left" style={{ width: `${width}px`, height: `${height}px`, transform: `scale(${scale})` }}>
      <PlyfoldWindow m={m} panes={panes} theme={name} layout={layout} width={width} height={height} />
    </div>
  );

  return (
    <div class="mt-10">
      <div role="group" aria-label={p.themesLabel} class="flex flex-wrap gap-2.5 sm:gap-3">
        {themes.map((name) => (
          <button
            type="button"
            data-app-theme={name}
            aria-pressed={name === theme}
            aria-label={p.themes[name]}
            title={p.themes[name]}
            onClick={(e) => pick(name, e.currentTarget)}
            class={`flex size-13 cursor-pointer items-center justify-center rounded-2xl border border-input bg-background transition-transform duration-300 ease-[cubic-bezier(0.3,1.45,0.5,1)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-16 ${
              name === theme ? "-translate-y-1 -rotate-6 outline-2 outline-offset-4 outline-white" : ""
            }`}
          >
            <i class="size-4 rounded-full bg-primary sm:size-5" />
            <i class="-ml-1.5 size-4 rounded-full bg-working sm:size-5" />
          </button>
        ))}
      </div>
      <p class="mt-4 text-sm font-medium" aria-live="polite">
        {p.themes[theme]}
      </p>
      <div ref={ref} class={`relative mt-6 overflow-hidden rounded-xl ${view ? "" : "max-lg:opacity-0"}`} style={{ height: `${height * scale}px` }}>
        {under && <div class="absolute inset-0">{picture(under)}</div>}
        <div ref={top} class="absolute inset-0">
          {picture(theme)}
        </div>
      </div>
      <p class="mt-3 text-[13px] text-muted-foreground">{m.example}</p>
    </div>
  );
}
