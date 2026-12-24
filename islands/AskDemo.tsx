import { useEffect, useRef, useState } from "preact/hooks";
import { PaneTabs } from "../components/app.tsx";
import { Icon } from "../components/icons.tsx";
import { AskPane } from "../components/mention.tsx";
import { Code, RacerLogo } from "../components/play.tsx";
import type { DemoText } from "../lib/demo.ts";
import type { PlayText } from "../lib/play.ts";
import { reduced } from "../lib/motion.ts";
import { pieceCode } from "../lib/playCode.ts";

type Step = 0 | 1 | 2 | 3;

/** Claude asks Codex and gets an answer. Scrolling through the section plays it; the steps are buttons too. */
export default function AskDemo({ m, p }: { m: DemoText; p: PlayText }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<Step>(0);

  /** The section (components/Ask.tsx), and how far it scrolls while its content stays put. */
  const scene = () => root.current!.closest<HTMLElement>("[data-scroll-scene]")!;
  const travel = () => scene().offsetHeight - scene().firstElementChild!.clientHeight;
  const start = () => scene().getBoundingClientRect().top + window.scrollY - 56;

  useEffect(() => {
    const scroll = () => setStep(Math.max(0, Math.min(3, Math.floor(((window.scrollY - start()) / travel()) * 4))) as Step);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);

  const go = (i: number) => window.scrollTo({ top: start() + (travel() * (i + 0.5)) / 4, behavior: reduced() ? "auto" : "smooth" });

  return (
    <div ref={root} class="min-w-0">
      <div class="relative min-w-0 pb-24 lg:pr-10 lg:pb-32">
        <div class={`transition-transform duration-500 ease-out ${step === 0 ? "" : "lg:-translate-x-6 lg:-rotate-2"}`}>
          <AskPane m={m} step={step} height={400} class="rounded-xl border-input" />
        </div>
        {/* Codex, in a session of its own */}
        <div
          aria-hidden="true"
          inert
          class={`absolute right-0 bottom-0 w-[86%] overflow-hidden rounded-xl border bg-background text-[13px] transition-[transform,opacity,border-color] duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)] lg:w-[330px] ${
            step === 0 ? "translate-x-1/2 translate-y-10 rotate-12 opacity-0" : "rotate-2"
          } ${step === 1 ? "border-working/60" : "border-input"}`}
        >
          <PaneTabs title={m.ask.task} agent="codex" status={step < 2 ? "working" : "idle"} />
          <div class="flex h-[118px] flex-col gap-2 p-3 lg:h-[132px]">
            {step < 2 ? (
              <>
                <Code lines={pieceCode.evict} />
                <span class="shimmer mt-auto w-fit text-xs">{m.win.runningNow}</span>
              </>
            ) : (
              <>
                <p class="line-clamp-3 leading-relaxed">{m.ask.answer}</p>
                <span class="mt-auto flex items-center gap-1.5 text-xs text-working">
                  <Icon name="circleCheck" size={14} />
                  {m.done}
                </span>
              </>
            )}
          </div>
        </div>
        <span
          aria-hidden="true"
          class={`absolute right-2 bottom-32 flex size-16 items-center justify-center rounded-2xl border bg-card transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.3,1.45,0.5,1)] lg:-right-4 lg:bottom-40 lg:size-20 ${
            step === 0 ? "translate-x-40 -translate-y-20 rotate-90 opacity-0" : "rotate-12"
          }`}
        >
          <RacerLogo agent="codex" size={36} />
        </span>
      </div>
      <ol class="mt-6 grid grid-cols-4 gap-2 sm:gap-3">
        {p.askSteps.map((name, i) => (
          <li>
            <button
              type="button"
              aria-current={i === step ? "step" : undefined}
              onClick={() => go(i)}
              class={`flex h-full w-full cursor-pointer flex-col gap-2 rounded-md py-1 text-left text-[11px] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm ${
                i === step ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <i class={`h-0.5 w-full rounded-full transition-colors duration-300 ${i <= step ? "bg-foreground" : "bg-foreground/20"}`} />
              {name}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
