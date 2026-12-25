import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { pressable } from "../components/app.tsx";
import { Icon } from "../components/icons.tsx";
import { PHONE, PhoneFrame, PlyfoldPhone } from "../components/phone.tsx";
import { PlyfoldWindow, type WindowLayout } from "../components/window.tsx";
import type { DemoText } from "../lib/demo.ts";
import type { Messages } from "../lib/i18n.ts";
import { reduced } from "../lib/motion.ts";
import { paneBox } from "../lib/useFit.ts";
import { usePlayback } from "../lib/usePlayback.ts";

/** Seconds from the tests' start to the end of the answer, and the part of them where the tests end. */
const LENGTH = 6;
const TESTED = 0.7;

/** By screen: the window's own size; its scale up close and from afar, as parts of the stage's width; how far down it
 * then is; the phone's scale and place in the stage; and how much of the phone the stage shows. */
const views: Record<WindowLayout, { width: number; height: number; near: number; far: number; down: number; phone: number; right: number; top: number; stage: number }> = {
  full: { width: 1200, height: 740, near: 1, far: 0.7, down: 0.05, phone: 0.335, right: 0, top: 0.012, stage: 0.64 },
  panes: { width: 820, height: 680, near: 1, far: 0.72, down: 0.06, phone: 0.44, right: 0, top: 0.03, stage: 0.8 },
  rows: { width: 400, height: 420, near: 1, far: 0.94, down: 0, phone: 0.92, right: 0, top: 0.9, stage: 2.18 },
};

/** Stepping away from the desk: scrolling sends the computer's window to the back and brings the phone to the front. Allow
 * on the phone, and the agent on the computer goes on; both show the same session. */
export default function RemoteDemo({ m, r }: { m: DemoText; r: Messages["remote"] }) {
  const { ref: root, t, setT, playing, setPlaying } = usePlayback(0, LENGTH, () => setPlaying(false), false);
  const [allowed, setAllowed] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [refused, setRefused] = useState(false);
  const [size, setSize] = useState<{ layout: WindowLayout; width: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const again = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const box = stage.current!;
    // --p: 0 at the desk, 1 when the phone is in hand
    const scroll = () => {
      const top = box.getBoundingClientRect().top;
      const p = reduced() ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.92 - top) / (window.innerHeight * 0.6)));
      box.style.setProperty("--p", String(p * p * (3 - 2 * p)));
    };
    const measure = () => {
      setSize({ layout: window.innerWidth >= 1024 ? "full" : window.innerWidth >= 640 ? "panes" : "rows", width: box.clientWidth });
      scroll();
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  /** A phone on vibrate. */
  const buzz = (times: number) => {
    if (reduced()) return;
    const turns = [0, -1.6, 1.6, -1.4, 1.4, -1, 1, 0];
    phone.current?.animate(turns.map((d) => ({ transform: `translateX(${d * 1.5}px) rotate(${d}deg)` })), { duration: 340, iterations: times });
  };

  // It asks once, when it comes into view.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        window.setTimeout(() => buzz(2), 500);
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );
    if (phone.current) io.observe(phone.current);
    return () => io.disconnect();
  }, []);

  // The pressed button is gone with its card.
  useEffect(() => {
    if (allowed) again.current?.focus({ preventScroll: true });
  }, [allowed]);

  /** The answer crosses from the phone to the pane that waits for it. */
  function allow() {
    const button = phone.current?.querySelector("button")?.getBoundingClientRect();
    const pane = screen.current?.querySelector('[data-flip="codex"]')?.getBoundingClientRect();
    setRefused(false);
    setAllowed(true);
    const land = () => {
      setArrived(true);
      setPlaying(true);
    };
    if (reduced()) {
      setArrived(true);
      setT(LENGTH);
      return;
    }
    if (!button || !pane) return land();
    const chip = document.createElement("span");
    chip.setAttribute("aria-hidden", "true");
    chip.className = "pointer-events-none fixed z-50 grid size-14 place-items-center rounded-2xl border border-working/60 bg-card text-working";
    chip.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    const from = { x: button.left + button.width / 2 - 28, y: button.top + button.height / 2 - 28 };
    chip.style.left = `${from.x}px`;
    chip.style.top = `${from.y}px`;
    document.body.append(chip);
    const dx = pane.left + pane.width / 2 - 28 - from.x;
    const dy = pane.top + pane.height * 0.72 - 28 - from.y;
    const flight = chip.animate(
      [
        { transform: "scale(0.3)", opacity: 0 },
        { transform: `translate(${dx * 0.12}px, ${dy * 0.12 - 34}px) scale(1) rotate(-8deg)`, opacity: 1, offset: 0.28 },
        { transform: `translate(${dx * 0.62}px, ${dy * 0.62 - 46}px) scale(0.95) rotate(-14deg)`, opacity: 1, offset: 0.68 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.45) rotate(-4deg)`, opacity: 0.2 },
      ],
      { duration: 760, easing: "cubic-bezier(0.45, 0, 0.4, 1)" },
    );
    flight.onfinish = flight.oncancel = () => {
      chip.remove();
      land();
    };
  }

  function refuse() {
    setRefused(true);
    if (reduced()) return;
    phone.current?.animate(
      [0, -10, 9, -7, 5, 0].map((x) => ({ transform: `translateX(${x}px)` })),
      { duration: 420, easing: "ease-out" },
    );
  }

  function restart() {
    setPlaying(false);
    setT(0);
    setArrived(false);
    setAllowed(false);
    setRefused(false);
    window.setTimeout(() => {
      phone.current?.querySelector("button")?.focus({ preventScroll: true });
      buzz(1);
    }, 0);
  }

  const layout = size?.layout ?? "full";
  const v = views[layout];
  const width = size?.width ?? 1136;
  const at = t / LENGTH;
  const codex = {
    agent: "codex" as const,
    part: arrived ? Math.min(1, 0.8 + (0.2 * at) / TESTED) : 0.8,
    waiting: !arrived,
    answer: Math.min(1, Math.max(0, (at - TESTED) / (1 - TESTED))),
  };
  const panes = layout === "rows" ? [codex] : [{ agent: "claude" as const, part: 0.36 + 0.3 * at }, codex];
  const done = allowed && at >= 1;
  const near = (width / v.width) * v.near;
  const far = (width / v.width) * v.far;
  const held = (width / PHONE.width) * v.phone;
  const box = paneBox(panes.length - 1, panes.length, layout, v.width, v.height);

  return (
    <div ref={root} role="group" aria-label={r.scene} class="relative flex flex-col">
      <div ref={stage} class={`relative overflow-clip ${size ? "" : "opacity-0"}`} style={{ height: `${width * v.stage}px`, "--near": near, "--far": far, "--held": held }}>
        <div
          ref={screen}
          class="absolute top-0 left-0 origin-top-left"
          style={{
            width: `${v.width}px`,
            height: `${v.height}px`,
            transform: `translateY(calc(var(--p, 1) * ${v.down * width}px)) scale(calc(var(--near) + (var(--far) - var(--near)) * var(--p, 1)))`,
          }}
        >
          <PlyfoldWindow m={m} panes={panes} focused={panes.length - 1} layout={layout} width={v.width} height={v.height} class="border-input" />
          <div class={`pointer-events-none absolute border-2 transition-colors duration-300 ${arrived ? "border-working/70" : "border-permission/60"}`} style={box} />
        </div>
        <div
          class="absolute origin-top-right"
          style={{
            top: `${v.top * width}px`,
            right: `${v.right * width}px`,
            transform: `translateY(calc((1 - var(--p, 1)) * ${width * 0.5}px)) rotate(calc(3deg + (1 - var(--p, 1)) * 16deg)) scale(var(--held))`,
          }}
        >
          <div ref={phone}>
            <PhoneFrame>
              <PlyfoldPhone m={m} screen={allowed ? "talk" : "waiting"} part={at} onAllow={allow} onRefuse={refuse} />
            </PhoneFrame>
          </div>
        </div>
      </div>

      <div class="order-first mb-6 flex flex-col items-start gap-2 lg:absolute lg:bottom-7 lg:left-0 lg:mb-0 lg:max-w-[58%] lg:gap-3">
        <p role="status" class={`flex items-start gap-2.5 text-lg leading-snug font-medium text-balance ${done ? "text-working" : ""}`}>
          {done && <Icon name="circleCheck" size={20} class="mt-0.5" />}
          {done ? r.done : allowed ? r.going : refused ? r.refused : r.tryIt}
        </p>
        <div class="flex min-h-7 items-center gap-4 text-[13px] text-muted-foreground">
          <span>{m.example}</span>
          {allowed && (
            <button
              ref={again}
              type="button"
              onClick={() => (done ? restart() : setPlaying(!playing))}
              class={`inline-flex h-7 items-center gap-1.5 rounded-md px-2 hover:bg-secondary hover:text-foreground ${pressable}`}
            >
              <Icon name={done ? "rotate" : playing ? "pause" : "play"} size={13} />
              {done ? m.replay : playing ? m.pause : m.play}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
