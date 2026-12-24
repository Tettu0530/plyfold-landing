import { useEffect, useRef, useState } from "preact/hooks";
import { buttonPrimary, pressable } from "../components/app.tsx";
import { Icon } from "../components/icons.tsx";
import { Code, racerName, RacerLogo, type Racer } from "../components/play.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import { startDrag, useFlip } from "../lib/motion.ts";
import type { PlayText } from "../lib/play.ts";
import { pieceCode } from "../lib/playCode.ts";
import { usePlayback } from "../lib/usePlayback.ts";

interface Piece {
  id: string;
  from: Racer;
  file: string;
  lines: string[];
  tilt: number;
}

// Both candidates rewrote cache.ts, so only one of those fits.
const pieces: Piece[] = [
  { id: "a-cache", from: "claude", file: "cache.ts", lines: pieceCode.claudeCache, tilt: -3 },
  { id: "a-test", from: "claude", file: "cache.test.ts", lines: pieceCode.claudeTest, tilt: 2 },
  { id: "b-cache", from: "codex", file: "cache.ts", lines: pieceCode.codexCache, tilt: 3 },
  { id: "b-docs", from: "codex", file: "caching.md", lines: pieceCode.codexDocs, tilt: -2 },
];
const byId = (id: string) => pieces.find((x) => x.id === id)!;

/** Plays once when it scrolls into view, until the visitor touches it. */
const script = [
  { at: 0.8, id: "a-cache" },
  { at: 1.9, id: "b-docs" },
  { at: 3.1, id: "b-cache" },
];
const END = 4.6;

/** Take changes from two candidates and stack them into a third. Two versions of one file don't fit. */
export default function FuseDemo({ m, p }: { m: DemoText; p: PlayText }) {
  const { ref, t, setT, playing, setPlaying } = usePlayback(0, END, () => setPlaying(false));
  const [stack, setStack] = useState<string[]>([]);
  const [clash, setClash] = useState<string[]>([]);
  const [over, setOver] = useState(false);
  const [created, setCreated] = useState(false);
  const next = useRef(0);
  const well = useRef<HTMLDivElement>(null);
  const origins = useFlip(ref, `${stack.join()}|${created}`);

  function add(id: string, from?: DOMRect) {
    if (stack.includes(id)) return;
    const rival = stack.find((x) => byId(x).file === byId(id).file);
    if (rival) return setClash([id, rival]);
    const origin = from ?? ref.current?.querySelector(`[data-piece="${id}"]`)?.getBoundingClientRect();
    if (origin) origins.current.set(id, origin);
    setClash([]);
    setCreated(false);
    setStack([...stack, id]);
  }
  function mine() {
    next.current = script.length;
    setPlaying(false);
  }

  useEffect(() => {
    const step = script[next.current];
    if (!step || t < step.at) return;
    next.current++;
    add(step.id);
  }, [t, stack]);

  useEffect(() => {
    if (!clash.length) return;
    const id = window.setTimeout(() => setClash([]), 1500);
    return () => window.clearTimeout(id);
  }, [clash]);

  function replay() {
    next.current = 0;
    setStack([]);
    setClash([]);
    setCreated(false);
    setT(0);
    setPlaying(true);
  }

  const side = (agent: Racer) => (
    <div class="min-w-0">
      <div class="mb-3 flex items-center gap-2 text-[13px] font-medium">
        <RacerLogo agent={agent} size={18} />
        <span class="truncate">{racerName[agent]}</span>
      </div>
      <div class="flex flex-col gap-3">
        {pieces
          .filter((x) => x.from === agent)
          .map((x) => {
            const taken = stack.includes(x.id);
            const hit = clash[0] === x.id;
            return (
              <button
                type="button"
                data-piece={x.id}
                disabled={taken}
                aria-label={fill(p.pick, { a: racerName[agent], f: x.file })}
                onClick={() => {
                  mine();
                  add(x.id);
                }}
                onPointerDown={(e) => {
                  mine();
                  startDrag(e, { target: () => well.current, onDrop: (from) => add(x.id, from), onOver: setOver });
                }}
                class={`relative w-full rounded-lg text-left select-none focus-visible:outline-2 focus-visible:outline-offset-2 ${taken ? "opacity-35" : "cursor-grab"} ${hit ? "clash" : ""}`}
                style={{ rotate: `${taken ? 0 : x.tilt}deg` }}
              >
                <Tile piece={x} bad={hit} dashed={taken} />
              </button>
            );
          })}
      </div>
    </div>
  );

  return (
    <div ref={ref} role="group" aria-label={p.puzzle}>
      <div class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)] sm:gap-x-8">
        {side("claude")}
        <div class="order-last col-span-2 min-w-0 sm:order-none sm:col-span-1">
          <div class="mb-3 flex items-center gap-2 text-[13px] font-medium">
            <Icon name="merge" size={18} class="text-muted-foreground" />
            {p.newCandidate}
          </div>
          <div
            ref={well}
            class={`flex min-h-[380px] flex-col justify-end rounded-xl border p-3 transition-colors ${
              created ? "border-working/50" : over ? "border-foreground/40 bg-card" : stack.length ? "" : "border-dashed"
            }`}
          >
            {stack.length === 0 && <span class="m-auto text-sm text-muted-foreground">{p.fuseDrop}</span>}
            {stack.map((id, i) => {
              const x = byId(id);
              return (
                <button
                  type="button"
                  data-flip={id}
                  aria-label={fill(p.unpick, { a: racerName[x.from], f: x.file })}
                  onClick={() => {
                    mine();
                    setCreated(false);
                    setStack(stack.filter((s) => s !== id));
                  }}
                  class={`relative w-full cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 ${i ? (created ? "-mt-px" : "mt-2") : ""} ${clash[1] === id ? "clash" : ""}`}
                >
                  <Tile piece={x} bad={clash[1] === id} from />
                </button>
              );
            })}
          </div>
        </div>
        {side("codex")}
      </div>

      <div class="mt-5 flex min-h-8 flex-wrap items-center justify-between gap-3 text-[13px]">
        <span aria-live="polite" class="flex items-center gap-2">
          {clash.length ? (
            <span class="flex items-center gap-1.5 text-error">
              <Icon name="circleX" size={14} />
              {byId(clash[0]!).file}
              {p.conflict}
            </span>
          ) : created ? (
            <span class="flex items-center gap-1.5 text-working">
              <Icon name="circleCheck" size={14} />
              {p.created}
            </span>
          ) : (
            <span class="text-muted-foreground">{p.fuseHint}</span>
          )}
        </span>
        <span class="flex items-center gap-2">
          <button
            type="button"
            onClick={() => (playing ? mine() : replay())}
            class={`inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-muted-foreground hover:bg-secondary hover:text-foreground ${pressable}`}
          >
            <Icon name={playing ? "pause" : "rotate"} size={13} />
            {playing ? m.pause : m.replay}
          </button>
          <button
            type="button"
            disabled={stack.length < 2 || created}
            onClick={() => {
              mine();
              setCreated(true);
            }}
            class={`${buttonPrimary} ${pressable}`}
          >
            <Icon name="plus" size={12} />
            {p.create}
          </button>
        </span>
      </div>
      <p class="mt-2 text-[13px] text-muted-foreground">{m.example}</p>
    </div>
  );
}

function Tile({ piece, bad, dashed, from }: { piece: Piece; bad: boolean; dashed?: boolean; from?: boolean }) {
  return (
    <span class={`block rounded-lg border bg-card p-2.5 sm:p-3 ${bad ? "border-error" : dashed ? "border-dashed" : "border-input"}`}>
      <span class="mb-2.5 flex items-center gap-2 font-mono text-xs">
        {from && <RacerLogo agent={piece.from} size={13} />}
        <span class="truncate">{piece.file}</span>
        {bad && <Icon name="circleX" size={13} class="ml-auto text-error" />}
      </span>
      <Code lines={piece.lines} />
    </span>
  );
}
