import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { buttonPrimary, pressable } from "../components/app.tsx";
import { Icon } from "../components/icons.tsx";
import { racerName, RacerLogo, type Racer } from "../components/play.tsx";
import { PlyfoldWindow, type WindowLayout } from "../components/window.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import { reduced, startDrag, useFlip } from "../lib/motion.ts";
import type { PlayText } from "../lib/play.ts";
import { useFit, views } from "../lib/useFit.ts";
import { usePlayback } from "../lib/usePlayback.ts";

const END = 600;
/** Seconds each agent's run plays. */
const length: Record<Racer, number> = { claude: 9, codex: 7.5, opencode: 10, antigravity: 8 };

/** The logos, and where they lie scattered beside the headline: across the free space there (0 to 1),
 * up from their tray, turned and enlarged. They gather in the tray as the window straightens. */
const logos: { agent: Racer; x: number; y: number; turn: number; size: number }[] = [
  { agent: "claude", x: 0.18, y: -512, turn: -13, size: 2.35 },
  { agent: "codex", x: 0.6, y: -392, turn: 9, size: 1.85 },
  { agent: "opencode", x: 0.95, y: -540, turn: 14, size: 1.35 },
  { agent: "antigravity", x: 0.88, y: -335, turn: -10, size: 1.7 },
];

/** Who joins by itself, and when, until the visitor takes over. */
const script: { agent: Racer; at: number }[] = [
  { agent: "codex", at: 2.5 },
  { agent: "opencode", at: 5 },
];
const opening: Lane[] = [{ agent: "claude", at: 0 }];

interface Lane {
  agent: Racer;
  at: number;
}

/** Where pane `i` of `n` is in the window: 44 + 240 of rail and sidebar, a 40px title bar, a 28px status bar. */
function paneBox(i: number, n: number, layout: WindowLayout, width: number, height: number) {
  const left = layout === "full" ? 285 : 1;
  const columns = layout === "rows" ? 1 : n === 4 ? 2 : Math.max(1, n);
  const w = (width - 1 - left) / columns;
  const h = (height - 70) / Math.ceil(Math.max(1, n) / columns);
  return { left: `${left + (i % columns) * w}px`, top: `${41 + Math.floor(i / columns) * h}px`, width: `${w}px`, height: `${h}px` };
}

/** The hero: the app's window, tilted beside the headline. Throw agents at it and they work side by side
 * on one task; merge one that passes. Scrolling straightens the window. The first to join fails a test,
 * whichever agent it is: the point is that one try isn't enough. */
export default function RaceDemo({ m, p }: { m: DemoText; p: PlayText }) {
  const { ref: tilt, t, setT, playing, setPlaying } = usePlayback(0, END);
  const [lanes, setLanes] = useState<Lane[]>(opening);
  const [hands, setHands] = useState(false);
  const [over, setOver] = useState(false);
  const [merged, setMerged] = useState<Racer | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const tray = useRef<HTMLDivElement>(null);
  const { ref: stage, view } = useFit();
  const frame = useRef<HTMLDivElement>(null);
  const again = useRef<HTMLButtonElement>(null);

  const layout = view?.layout ?? "full";
  const width = views[layout].width;
  const height = layout === "rows" && lanes.length > 3 && !merged ? 860 : views[layout].height;
  const origins = useFlip(frame, `${lanes.map((l) => l.agent).join()}|${merged}|${layout}`);

  useLayoutEffect(() => {
    const box = stage.current!;
    // --p goes from 0, tilted, to 1, flat with the tray in view under the header.
    const scroll = () => {
      const rest = box.getBoundingClientRect().top + window.scrollY;
      const flat = Math.max(1, rest - 84 - tray.current!.offsetHeight);
      root.current!.style.setProperty("--p", reduced() ? "1" : String(Math.min(1, Math.max(0, window.scrollY / flat))));
    };
    scroll();
    window.addEventListener("resize", scroll);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("resize", scroll);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  const part = (lane: Lane) => Math.min(1, Math.max(0, (t - lane.at) / length[lane.agent]));
  const allDone = lanes.length > 0 && lanes.every((l) => part(l) >= 1);
  const running = playing && !allDone;

  /** A copy of the logo flies into the window. */
  function fly(agent: Racer) {
    const logo = root.current?.querySelector<HTMLElement>(`[data-chip="${agent}"] > span`);
    const to = tilt.current?.getBoundingClientRect();
    if (!logo || !to || reduced()) return;
    const from = logo.getBoundingClientRect();
    const copy = logo.cloneNode(true) as HTMLElement;
    copy.style.cssText += `;position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;margin:0;scale:1;rotate:0deg;z-index:60;pointer-events:none`;
    copy.setAttribute("aria-hidden", "true");
    document.body.append(copy);
    const x = Math.min(to.left + to.width * 0.6, window.innerWidth - 120) - from.left - from.width / 2;
    const y = to.top + to.height * 0.4 - from.top - from.height / 2;
    const flight = copy.animate([{ transform: "none" }, { transform: `translate(${x}px, ${y}px) rotate(40deg) scale(0.4)`, opacity: 0 }], {
      duration: 480,
      easing: "cubic-bezier(0.5, 0, 0.7, 0.4)",
    });
    flight.onfinish = flight.oncancel = () => copy.remove();
  }

  function join(agent: Racer, at: number, from?: DOMRect) {
    if (from) origins.current.set(agent, from);
    else fly(agent);
    setLanes((now) => (now.some((l) => l.agent === agent) ? now : [...now, { agent, at }]));
  }

  useEffect(() => {
    if (hands || merged) return;
    for (const s of script) if (t >= s.at && !lanes.some((l) => l.agent === s.agent)) join(s.agent, s.at);
  }, [t, hands, merged]);

  // Nothing left to run: stop the clock.
  useEffect(() => {
    if (playing && allDone && (hands || lanes.length > script.length)) setPlaying(false);
  }, [playing, allDone, hands, lanes.length]);

  function toggle(agent: Racer, from?: DOMRect) {
    setHands(true);
    const start = merged ? [] : lanes;
    if (merged) {
      setMerged(null);
      setLanes([]);
    }
    if (start.some((l) => l.agent === agent)) return setLanes(start.filter((l) => l.agent !== agent));
    // Out of clock (Reduce motion shows the end at once): show this one's end too.
    const spent = t >= END;
    join(agent, spent ? t - length[agent] : t, from);
    if (!spent) setPlaying(true);
  }

  function restart() {
    setMerged(null);
    setHands(false);
    setLanes(opening);
    setT(0);
    setPlaying(true);
  }

  const shown = merged ? [{ agent: merged, part: 1 }] : lanes.map((lane, i) => ({ agent: lane.agent, part: part(lane), result: i === 0 ? ("failed" as const) : ("passed" as const) }));
  const whole = paneBox(0, 1, layout, width, height);

  return (
    <div
      ref={root}
      role="group"
      aria-label={p.race}
      class="relative mx-auto max-w-[1248px] px-6 [--free:min(520px,calc(100vw-var(--edge)-var(--title)-70px))] [--edge:max(32px,calc((100vw-1136px)/2))] [--title:680px] [--zoom:0.72] xl:[--title:810px] xl:[--zoom:1]"
    >
      <div ref={tray} class="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-3 sm:px-2">
        <div class="flex gap-3 sm:gap-4">
          {logos.map(({ agent, x, y, turn, size }, i) => {
            const on = !merged && lanes.some((l) => l.agent === agent);
            return (
              <span
                class="block lg:translate-x-[calc((1-var(--p,0))*(var(--title)+var(--x)*var(--free)-var(--i)*72px))] lg:translate-y-[calc((1-var(--p,0))*var(--y))]"
                style={{ "--x": x, "--y": `${y}px`, "--i": i, "--size": size, "--turn": `${turn}deg` }}
              >
                <button
                  type="button"
                  data-chip={agent}
                  aria-pressed={on}
                  aria-label={fill(on ? p.takeOut : p.put, { a: racerName[agent] })}
                  title={racerName[agent]}
                  onClick={() => toggle(agent)}
                  onPointerDown={(e) => {
                    if (on) return;
                    setHands(true); // or the script could add this agent while it's being dragged
                    startDrag(e, { target: () => tilt.current, onDrop: (from) => toggle(agent, from), onOver: setOver, touch: true });
                  }}
                  class={`relative block size-14 touch-none rounded-2xl select-none focus-visible:outline-2 focus-visible:outline-offset-4 ${on ? "cursor-pointer" : "cursor-grab"}`}
                >
                  <span
                    class={`flex size-full rotate-[calc(var(--turn)*0.5)] items-center justify-center rounded-2xl border transition-[opacity,background-color] duration-200 lg:rotate-[calc(var(--turn)*(1-var(--p,0)*0.6))] lg:scale-[calc(1+(var(--size)*var(--zoom)-1)*(1-var(--p,0)))] ${
                      on ? "border-dashed opacity-[calc(0.3+0.3*(1-var(--p,0)))]" : "bg-card hover:bg-secondary"
                    }`}
                  >
                    <RacerLogo agent={agent} size={28} />
                  </span>
                </button>
              </span>
            );
          })}
        </div>
        <p class="text-sm text-muted-foreground lg:translate-x-[calc((1-var(--p,0))*(var(--title)-290px))] lg:translate-y-[calc((1-var(--p,0))*-330px)]">{p.hint}</p>
      </div>

      <div ref={stage} class="mt-4" style={{ height: `${height * (view?.scale ?? 1)}px` }}>
        <div
          ref={tilt}
          class={`relative size-full origin-top-left transform-[translate(calc((1-var(--p,0))*6%),0)_rotate(calc((1-var(--p,0))*-3deg))] lg:transform-[translate(calc((1-var(--p,0)*var(--p,0))*45%),calc((1-var(--p,0))*-300px))_rotate(calc((1-var(--p,0))*-5deg))_scale(calc(0.88+var(--p,0)*0.12))] ${
            view ? "" : "max-lg:opacity-0"
          }`}
        >
          <div ref={frame} class="relative origin-top-left" style={{ width: `${width}px`, height: `${height}px`, transform: `scale(${view?.scale ?? 1})` }}>
            <PlyfoldWindow
              m={m}
              panes={shown}
              focused={Math.max(0, shown.length - 1)}
              layout={layout}
              width={width}
              height={height}
              class={over ? "border-foreground/50" : "border-input"}
            />

            {!merged &&
              lanes.map((lane, i) =>
                part(lane) < 1 ? null : (
                  <Result
                    key={lane.agent}
                    agent={lane.agent}
                    failed={i === 0}
                    slim={layout === "rows"}
                    box={paneBox(i, lanes.length, layout, width, height)}
                    p={p}
                    onMerge={() => {
                      setMerged(lane.agent);
                      setPlaying(false);
                      window.setTimeout(() => again.current?.focus({ preventScroll: true }), 0);
                    }}
                  />
                ),
              )}

            {(merged || lanes.length === 0) && (
              <div class="absolute flex flex-col items-center justify-center gap-5 bg-background" style={whole}>
                {merged ? (
                  <>
                    <span class="demo-in flex items-center gap-5">
                      <RacerLogo agent={merged} size={56} />
                      <Icon name="arrowRight" size={24} class="text-muted-foreground" />
                      <Icon name="merge" size={52} class="text-working" />
                    </span>
                    <span class="text-2xl font-medium">{p.merged}</span>
                    <button ref={again} type="button" onClick={restart} class={`${buttonPrimary} ${pressable} h-9 px-3.5 text-sm`}>
                      <Icon name="rotate" size={14} />
                      {p.again}
                    </button>
                  </>
                ) : (
                  <span class="text-lg text-muted-foreground">{p.drop}</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div class="mt-3 flex min-h-7 items-center justify-between text-[13px] text-muted-foreground">
        <span>{m.example}</span>
        <span class="sr-only" aria-live="polite">
          {merged ? p.merged : ""}
        </span>
        {!merged && (
          <button
            type="button"
            onClick={() => (running ? setPlaying(false) : allDone ? restart() : setPlaying(true))}
            class={`inline-flex h-7 items-center gap-1.5 rounded-md px-2 hover:bg-secondary hover:text-foreground ${pressable}`}
          >
            <Icon name={running ? "pause" : allDone ? "rotate" : "play"} size={13} />
            {running ? m.pause : allDone ? m.replay : m.play}
          </button>
        )}
      </div>
    </div>
  );
}

/** What the site adds over a finished pane: its outcome at a glance, and Merge where the message box is. */
function Result({
  agent,
  failed,
  slim,
  box,
  p,
  onMerge,
}: {
  agent: Racer;
  failed: boolean;
  slim: boolean;
  box: ReturnType<typeof paneBox>;
  p: PlayText;
  onMerge: () => void;
}) {
  return (
    <div data-flip={`${agent}-result`} class="pointer-events-none absolute" style={box}>
      {slim && <div class="absolute inset-x-0 bottom-0 h-14 bg-background" />}
      <div class={`absolute inset-0 border-2 ${failed ? "border-error/60" : "border-working/60"}`} />
      <div
        class={`demo-in pointer-events-auto absolute inset-x-3 flex items-center justify-between gap-2 rounded-[10px] border bg-popover pr-2.5 pl-3.5 ${slim ? "bottom-2 h-11" : "bottom-1.5 h-[78px]"} ${
          failed ? "border-error/50" : "border-working/50"
        }`}
      >
        <span class={`flex min-w-0 items-center gap-2 text-base font-medium ${failed ? "text-error" : "text-working"}`}>
          <Icon name={failed ? "circleX" : "circleCheck"} size={20} />
          <span class="truncate">{failed ? p.failed : p.passed}</span>
        </span>
        {!failed && (
          <button type="button" onClick={onMerge} aria-label={`${p.merge}: ${racerName[agent]}`} class={`${buttonPrimary} ${pressable} px-3.5 text-sm ${slim ? "h-8" : "h-10"}`}>
            <Icon name="merge" size={15} />
            {p.merge}
          </button>
        )}
      </div>
    </div>
  );
}
