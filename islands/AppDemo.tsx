import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import {
  AppWindow,
  button,
  buttonPrimary,
  candidateName,
  Changes,
  Composer,
  Logo,
  PaneAction,
  PaneTabs,
  pressable,
  profileOf,
  Sidebar,
  Spinner,
  ToolGroup,
  type AgentKey,
  type SidebarSession,
} from "../components/app.tsx";
import { CombineView, type Picks } from "../components/combine.tsx";
import { Icon } from "../components/icons.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import { usePlayback } from "../lib/usePlayback.ts";

export interface AppDemoProps {
  m: DemoText;
  /** Run, Check, Combine, Ship: the tab's name, its line, and what the picture shows. */
  stages: { name: string; body: string; alt: string }[];
  label: string;
}

/** Seconds per stage, the last two or so to look at its end state. */
const LENGTH = [9, 8, 9, 9];

/** One task from prompt to pull request, played in a rebuilt Plyfold window. */
export default function AppDemo({ m, stages, label }: AppDemoProps) {
  const [stage, setStage] = useState(0);
  // The server renders the run part way in, so the first paint already shows two agents at work.
  const { ref, t, setT, playing, setPlaying } = usePlayback(4, LENGTH[stage]!, () => go((stage + 1) % LENGTH.length));

  function go(next: number) {
    setStage(next);
    setT(0);
  }
  /** A picked stage plays from its start, or shows its end while paused. */
  function pick(next: number) {
    setStage(next);
    setT(playing ? 0 : LENGTH[next]!);
  }

  const view = [<Run m={m} t={t} />, <Checks m={m} t={t} />, <Combine m={m} t={t} />, <Ship m={m} t={t} />][stage];
  return (
    <div ref={ref}>
      <div role="img" aria-label={stages[stage]!.alt}>
        {/* A picture of the app: the controls in it are real elements, but nothing takes focus or clicks. */}
        <div aria-hidden="true" inert class="select-none">
          <AppWindow title="weather-board" waiting={1}>
            <div class="grid h-[660px] sm:h-[640px] lg:grid-cols-[240px_minmax(0,1fr)]">
              <Sidebar m={m} groups={sessions(m, stage === 0 && t < 8)} />
              <div key={stage} class="demo-in min-h-0 min-w-0 overflow-hidden">
                {view}
              </div>
            </div>
          </AppWindow>
        </div>
      </div>

      <div class="mt-5 flex items-center justify-between gap-4 text-xs text-muted-foreground">
        <span>{m.example}</span>
        <button type="button" onClick={() => setPlaying(!playing)} class={`flex h-7 items-center gap-1.5 rounded-md px-2 hover:bg-secondary hover:text-foreground ${pressable}`}>
          <Icon name={playing ? "pause" : "play"} size={12} />
          {playing ? m.pause : m.play}
        </button>
      </div>
      <div role="group" aria-label={label} class="mt-2 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
        {stages.map((s, i) => (
          <button type="button" aria-pressed={i === stage} onClick={() => pick(i)} class={`group flex flex-col items-start text-left ${pressable}`}>
            <span class="relative block h-px w-full overflow-hidden bg-input">
              <span
                class="absolute inset-0 origin-left bg-foreground transition-transform duration-100 ease-linear"
                style={{ transform: `scaleX(${i === stage ? t / LENGTH[i]! : 0})` }}
              />
            </span>
            <span class="mt-3.5 text-[15px] font-medium text-muted-foreground transition-colors group-hover:text-foreground group-aria-pressed:text-foreground">{s.name}</span>
            <span class="mt-1 text-[13px] leading-relaxed text-muted-foreground">{s.body}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Fades in once `on`, keeping its place so nothing around it moves. */
function Show({ on, class: className = "", children }: { on: boolean; class?: string; children: ComponentChildren }) {
  return <div class={`transition-[opacity,transform] duration-300 ease-out ${on ? "" : "translate-y-1 opacity-0"} ${className}`}>{children}</div>;
}

const typed = (text: string, t: number, from: number, seconds: number) => text.slice(0, Math.max(0, Math.ceil((text.length * (t - from)) / seconds)));

function sessions(m: DemoText, busy: boolean): { name: string; sessions: SidebarSession[] }[] {
  const ago = (n: number) => fill(m.minutes, { n });
  const run = busy ? ("working" as const) : ("idle" as const);
  return [
    {
      name: "weather-board",
      sessions: [
        { agent: "claude", title: m.other[0]!, profile: profileOf.claude, status: "working", age: m.now },
        { agent: "codex", title: m.other[1]!, profile: profileOf.codex, status: "awaiting", age: m.now },
        { agent: "claude", title: m.title, profile: profileOf.claude, status: run, age: m.now, open: "focused" },
        { agent: "codex", title: m.title, profile: profileOf.codex, status: run, age: m.now, open: "open" },
        { agent: "opencode", title: m.stalledTitle, profile: profileOf.opencode, status: "stalled", age: ago(3) },
      ],
    },
  ];
}

// ---- 1. Run ----

function Run({ m, t }: { m: DemoText; t: number }) {
  return (
    <div class="grid h-full grid-rows-2 divide-y sm:grid-cols-2 sm:grid-rows-1 sm:divide-x sm:divide-y-0">
      <Session m={m} t={t} agent="claude" plan={m.claudePlan} say={m.claudeSay} context={32} focused />
      <Session m={m} t={t - 0.5} agent="codex" plan={m.codexPlan} say={m.codexSay} context={11} />
    </div>
  );
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** A session's pane: Transcript.tsx, TurnPlan and ToolCall over the composer. It keeps its end in view, as the app does. */
function Session({ m, t, agent, plan, say, context, focused }: { m: DemoText; t: number; agent: AgentKey; plan: string[]; say: string; context: number; focused?: boolean }) {
  const finished = t >= 7.8;
  const step = t < 2.4 ? 0 : t < 5.2 ? 1 : t < 7.4 ? 2 : 3;
  return (
    <div class="flex min-h-0 min-w-0 flex-col">
      <PaneTabs
        title={m.title}
        agent={agent}
        status={finished ? "idle" : "working"}
        focused={focused}
        actions={
          <>
            <span class="hidden xl:flex">
              <PaneAction icon="diff">
                <span class="font-sans">{m.diff}</span>
              </PaneAction>
              <PaneAction icon="columns3">
                <span class="font-sans">{m.compare}</span>2
              </PaneAction>
            </span>
            <PaneAction icon="panelRight" />
            <PaneAction icon="ellipsis" size={16} />
          </>
        }
      />
      <div class="flex min-h-0 grow flex-col justify-end overflow-hidden">
        <div class="flex flex-col gap-3 px-5 pt-4 pb-2">
          <div class="hidden items-center gap-3 py-1 text-xs text-muted-foreground sm:flex">
            <i class="h-px grow bg-border" />
            {m.today}
            <i class="h-px grow bg-border" />
          </div>
          <div class="hidden max-w-[78%] items-end gap-2 self-end sm:flex">
            <span class="hidden shrink-0 pb-1.5 font-mono text-xs text-muted-foreground xl:inline">22:05</span>
            <p class="min-w-0 rounded-[10px] bg-muted px-3 py-1.5 leading-relaxed">{m.prompt}</p>
          </div>
          <div class="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
            <Icon name="chevronRight" size={14} />
            {m.thoughts}
          </div>
          <div class="hidden sm:block">
            <ToolGroup summary={m.reads} />
          </div>
          <Show on={t > 0.8}>
            <div class="rounded-[10px] border bg-card px-3 py-2">
              <div class="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                <Icon name="listChecks" size={14} />
                {m.plan}
              </div>
              <ol>
                {plan.map((item, i) => (
                  <li class={`text-xs leading-6 transition-colors duration-300 ${i < step ? "text-muted-foreground line-through" : ""}`}>{item}</li>
                ))}
              </ol>
            </div>
          </Show>
          <p class="relative leading-[1.7]">
            {/* The whole text holds the space; the typed part shows over it. */}
            <span class="invisible">{say}</span>
            <span class="absolute inset-0">{typed(say, t, 2.4, 2.4)}</span>
          </p>
          <Show on={t > 5}>
            <ToolGroup summary={m.editedSum} running={!finished} added={agent === "claude" ? 61 : 50} aside={finished ? undefined : m.oneRunning} />
          </Show>
          <div class="flex items-center gap-x-3 text-xs">
            {finished ? <span class="font-mono text-muted-foreground">22:12</span> : <span class="shimmer">{m.running}</span>}
            <span class={`flex items-center gap-[3px] font-mono text-muted-foreground ${finished ? "ml-auto" : ""}`}>
              <Icon name="clock" size={12} />
              {finished ? (agent === "claude" ? "7:08" : "6:12") : clock((agent === "claude" ? 420 : 364) + Math.max(0, t))}
            </span>
          </div>
        </div>
      </div>
      <div class="hidden sm:block">
        <Composer m={m} agent={agent} working={!finished} context={context} />
      </div>
    </div>
  );
}

// ---- The comparison (ComparePane.tsx) ----

const commands = ["npm test", "npx tsc --noEmit"];
interface Run {
  n: number;
  agent: AgentKey;
  time: string;
  tokens: string;
  cost: string;
  added: number;
  removed: number;
  files: number;
  took: [string, string];
}
const candidates: Run[] = [
  { n: 1, agent: "claude", time: "7:08", tokens: "↑59.6k ↓27k", cost: "$0.82", added: 61, removed: 4, files: 3, took: ["8.4s", "5.2s"] },
  { n: 2, agent: "codex", time: "6:12", tokens: "↑49.4k ↓23.5k", cost: "—", added: 50, removed: 3, files: 4, took: ["9.1s", "5.2s"] },
];
type Check = "passed" | "running" | "queued";

/** The Compare tab. `end` scrolls it to its end, as a reader would. */
function ComparePane({ m, end = false, children }: { m: DemoText; end?: boolean; children: ComponentChildren }) {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = body.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollTo({ top: end ? el.scrollHeight : 0, behavior: calm ? "auto" : "smooth" });
  }, [end]);
  return (
    <div class="flex h-full flex-col">
      <PaneTabs title={m.compare} focused />
      <div ref={body} class="flex min-h-0 grow flex-col gap-2 overflow-hidden p-3">
        {children}
      </div>
    </div>
  );
}

const block = "nested-surface-3 shrink-0 border";

function Candidate({ m, run, checks, chosen, children }: { m: DemoText; run: Run; checks: Check[]; chosen?: boolean; children?: ComponentChildren }) {
  return (
    <div class={`${block} flex flex-col gap-2 transition-colors duration-500 ${chosen ? "border-working/40" : ""}`}>
      <div class="flex items-center gap-2">
        <Logo agent={run.agent} size={16} />
        <span class="truncate font-medium">{candidateName(m, run.n, run.agent)}</span>
        <span class="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
          <Icon name="statusCircle" size={12} />
          {m.idle}
        </span>
        {chosen && (
          <span class="demo-in ml-auto flex shrink-0 items-center gap-1 text-xs text-working">
            <Icon name="scale" size={14} />
            {m.verdict}
          </span>
        )}
      </div>
      <dl class="m-0 grid grid-cols-2 gap-x-3 gap-y-1 text-xs sm:grid-cols-4">
        {[
          [m.time, run.time],
          [m.tokens, run.tokens],
          [m.cost, run.cost],
        ].map(([k, v]) => (
          <div>
            <dt class="text-muted-foreground">{k}</dt>
            <dd class="m-0 truncate font-mono">{v}</dd>
          </div>
        ))}
        <div>
          <dt class="text-muted-foreground">{m.changes}</dt>
          <dd class="m-0 truncate">
            <Changes added={run.added} removed={run.removed} files={fill(m.files, { n: run.files })} />
          </dd>
        </div>
      </dl>
      {checks.length > 0 && (
        <ul>
          {commands.map((cmd, i) => {
            const state = checks[i]!;
            return (
              <li class="flex h-[22px] items-center gap-2 px-1 text-xs">
                {state === "passed" ? <Icon name="check" size={14} class="text-working" /> : state === "running" ? <Spinner /> : <Icon name="circleDashed" size={14} class="text-muted-foreground" />}
                <span class="min-w-0 grow truncate font-mono">{cmd}</span>
                <span class={`shrink-0 ${state === "queued" ? "text-muted-foreground" : "text-working"}`}>{state === "passed" ? m.passed : state === "running" ? m.running : m.queued}</span>
                {state === "passed" && (
                  <span class="flex shrink-0 items-center gap-1.5 font-mono text-muted-foreground">
                    {i === 0 && (
                      <span class="flex items-center gap-0.5">
                        <Icon name="check" size={12} />
                        18
                      </span>
                    )}
                    {run.took[i]}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {children ?? (
        <div class="flex flex-wrap items-center gap-1">
          <span class={button}>
            <Icon name="externalLink" size={14} />
            {m.openRun}
          </span>
          <span class={button}>
            <Icon name="gitBranch" size={14} />
            {m.diff}
          </span>
          <span class={`ml-auto ${chosen ? buttonPrimary : button}`}>
            <Icon name="merge" size={14} />
            {fill(m.mergeInto, { base: "main" })}
          </span>
        </div>
      )}
    </div>
  );
}

// ---- 2. Check ----

// When each candidate's two commands end.
const ends = [
  [2.8, 4.4],
  [3.2, 4.9],
];

function Checks({ m, t }: { m: DemoText; t: number }) {
  const started = t > 1;
  const running = started && t < 4.9;
  const chosen = t > 6;
  return (
    <ComparePane m={m} end={t > 1.6}>
      <div class={`${block} flex flex-col gap-2`}>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <Icon name="scale" size={14} class="text-muted-foreground" />
          <span class="text-muted-foreground">{m.verdictBy}</span>
          <span class="flex h-8 items-center gap-2 rounded-md border border-input bg-input/30 px-3">
            <Logo agent="claude" size={12} />
            {profileOf.claude}
            <Icon name="chevronDown" class="opacity-50" />
          </span>
          <span class={`ml-auto ${button}`}>
            <Icon name="scale" size={14} />
            {m.askVerdict}
          </span>
        </div>
      </div>
      <div class={`${block} flex flex-col gap-1.5 text-xs`}>
        <div class="flex items-center gap-2">
          <Icon name="listChecks" size={14} class="text-muted-foreground" />
          <span class="truncate font-medium">{m.checks}</span>
          <span class={`ml-auto ${button} transition-colors ${t > 0.7 && t < 1.1 ? "bg-accent" : ""}`}>
            {running ? <Spinner /> : <Icon name="play" size={14} />}
            {m.runChecks}
          </span>
        </div>
        {commands.map((cmd) => (
          <div class="flex items-center gap-2">
            <input type="checkbox" checked class="m-0 shrink-0" />
            <code class="grow font-mono">{cmd}</code>
            <span class="flex size-5 items-center justify-center text-muted-foreground">
              <Icon name="x" size={12} />
            </span>
          </div>
        ))}
        <div class="flex gap-2">
          <span class="flex h-7 grow items-center rounded-md border border-input bg-input/30 px-3 font-mono text-muted-foreground">{m.addExample}</span>
          <span class={`${button} opacity-40`}>{m.add}</span>
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" class="m-0 shrink-0" />
          {m.serial}
        </div>
        <p class="text-muted-foreground">{m.checksHint}</p>
      </div>
      <details class={block}>
        <summary class="text-xs font-medium">{m.combine}</summary>
      </details>
      {candidates.map((run, n) => {
        const [first, second] = ends[n]!;
        const checks: Check[] = started ? [t >= first! ? "passed" : "running", t >= second! ? "passed" : t >= first! ? "running" : "queued"] : [];
        return <Candidate m={m} run={run} checks={checks} chosen={chosen && n === 0} />;
      })}
    </ComparePane>
  );
}

// ---- 3. Combine ----

function Combine({ m, t }: { m: DemoText; t: number }) {
  const picks: Picks = {};
  if (t > 2.6) picks["src/lib/cache.test.ts"] = [0];
  if (t > 4.4) picks["docs/caching.md"] = [0];
  const checking = (t > 2.6 && t < 3.6) || (t > 4.4 && t < 5.4);
  return (
    <ComparePane m={m}>
      <div class="shrink-0">
        <CombineView m={m} picks={picks} expanded={t > 1.2 ? ["src/lib/cache.test.ts"] : []} state={t > 6.8 ? "created" : checking ? "checking" : "checked"} />
      </div>
      <Candidate m={m} run={candidates[0]!} checks={["passed", "passed"]} chosen />
    </ComparePane>
  );
}

// ---- 4. Ship (ComparePr.tsx, PrRow in GitMenu.tsx) ----

const branch = "plyfold/forecasts-are-cached-7c2e";
const combined: Run = { n: 3, agent: "claude", time: "—", tokens: "—", cost: "—", added: 78, removed: 4, files: 4, took: ["8.6s", "5.3s"] };

function Ship({ m, t }: { m: DemoText; t: number }) {
  const sent = t > 4.4;
  const opened = t > 5.4;
  const passed = t > 7;
  return (
    <ComparePane m={m}>
      <Candidate m={m} run={combined} checks={["passed", "passed"]}>
        {opened ? (
          <div class="demo-in flex flex-col gap-1 border-t px-2 pt-3 pb-1">
            <span class="flex items-center gap-1.5">
              <Icon name="pullRequest" size={14} class="text-muted-foreground" />
              <span class="font-mono text-xs">#43</span>
              <span class="min-w-0 grow truncate">{m.prTitleText}</span>
              <Icon name="externalLink" size={14} class="text-muted-foreground" />
            </span>
            <span class="flex items-center gap-x-3 text-xs text-muted-foreground">
              {m.open}
              <span class="flex items-center gap-0.5 font-mono">
                <Icon name={passed ? "check" : "circleDot"} size={12} class={passed ? "text-working" : "text-permission"} />2
              </span>
            </span>
          </div>
        ) : (
          <div class="flex flex-col gap-2 border-t pt-2 text-xs">
            <div class="flex flex-col gap-1">
              {m.prTitle}
              <span class="flex h-8 items-center rounded-md border border-input bg-input/30 px-3">
                {typed(m.prTitleText, t, 0.4, 1.2)}
                {t < 1.8 && <i class="ml-px h-4 w-px bg-foreground" />}
              </span>
            </div>
            <div class="flex flex-col gap-1">
              {m.prBody}
              <div class="rounded-md border border-input bg-input/30 px-3 py-2 font-mono leading-5">
                {m.prBodyText.map((line, i) => (
                  <Show on={t > 1.6 + i * 0.25}>{line}</Show>
                ))}
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="min-w-0 grow basis-60 text-muted-foreground">{fill(m.prConfirm, { branch, base: "main" })}</span>
              <span class={`${buttonPrimary} ${sent ? "opacity-40" : ""}`}>
                {sent ? <Spinner class="text-primary-foreground" /> : <Icon name="pullRequest" size={14} />}
                {m.pushPr}
              </span>
              <span class={button}>{m.cancel}</span>
            </div>
          </div>
        )}
      </Candidate>
      <Candidate m={m} run={candidates[0]!} checks={["passed", "passed"]} chosen />
    </ComparePane>
  );
}
