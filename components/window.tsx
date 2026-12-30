// The whole Plyfold window (v0.33), as a picture without state: several agents on one task, side by side. Structure,
// classes and icons follow apps/desktop/src/components in the Plyfold repo: App, Rail, Sidebar, UltraRow, ViewTabs,
// StatusBar, pane/{PaneTabs,Transcript,ToolCall,Composer}. It is always laid out at `width`, whatever the screen: scale it with a
// transform. Nothing in it takes focus or clicks.
import type { ComponentChildren } from "preact";
import { Composer, Keys, Rail, Spinner, StatusBar, StatusIcon, TitleBar, ViewTab, type AppTheme, type Status } from "./app.tsx";
import { Icon, type IconName } from "./icons.tsx";
import { RacerLogo, type Racer } from "./play.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import { raceCode } from "../lib/playCode.ts";

export interface WindowPane {
  agent: Racer;
  /** How far the agent is, 0 to 1. Until 1 it is working. */
  part: number;
  /** How its tests end, shown at 1. */
  result?: "passed" | "failed";
  /** It has stopped to ask whether it may run the tests. Give it a `part` from 0.78, where the tests come. */
  waiting?: boolean;
  /** At 1: how much of its answer is written, if it's still writing. */
  answer?: number;
}

export type WindowLayout = "full" | "panes" | "rows";

const FILE = "src/cache.ts";
/** What the agents run to test it. */
export const testCommand = "npm test -- src/cache.test.ts";
/** The parts of a run: thinking, saying what it will do, editing, testing. */
const SAY = 0.06;
const EDIT = 0.16;
const TEST = 0.78;

/** Example runs: seconds, context used, tokens in and out, tokens per second. */
const runs: Record<Racer, { seconds: number; context: number; input: string; output: string; speed: number }> = {
  claude: { seconds: 428, context: 24, input: "182k", output: "9.4k", speed: 61 },
  codex: { seconds: 372, context: 19, input: "143k", output: "7.8k", speed: 74 },
  opencode: { seconds: 511, context: 31, input: "214k", output: "11k", speed: 52 },
  antigravity: { seconds: 395, context: 22, input: "168k", output: "8.6k", speed: 69 },
};
const order: Racer[] = ["claude", "codex", "opencode", "antigravity"];
const profile: Record<Racer, string> = { claude: "claude-work", codex: "Codex", opencode: "OpenCode", antigravity: "Antigravity" };

const writing = (p: WindowPane) => p.part >= 1 && (p.answer ?? 1) < 1;
const busy = (p: WindowPane) => (p.part < 1 && !p.waiting) || writing(p);
const time = (s: number) => (s < 60 ? `${s.toFixed(1)}s` : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`);

export function PlyfoldWindow({
  m,
  panes,
  focused = 0,
  theme,
  layout = "full",
  width = 1200,
  height = 760,
  class: className = "",
}: {
  m: DemoText;
  /** 1 to 4. One fills the window, two and three stand in columns, four make a square. */
  panes: WindowPane[];
  /** The pane with the focus. */
  focused?: number;
  /** One of the app's themes, for this window only. */
  theme?: AppTheme;
  /** For small screens: "panes" leaves out the rail and the sidebar, "rows" also stacks the panes without their message boxes. */
  layout?: WindowLayout;
  width?: number;
  height?: number;
  class?: string;
}) {
  const working = panes.some(busy);
  const rows = layout === "rows";
  const square = panes.length === 4 && !rows;
  const columns = rows ? 1 : square ? 2 : Math.max(1, panes.length);
  return (
    <div
      aria-hidden="true"
      inert
      data-app-theme={theme}
      class={`flex shrink-0 flex-col overflow-hidden rounded-xl border bg-background text-left text-[13px] leading-normal text-foreground select-none ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <TitleBar>
        <Views m={m} panes={panes} working={working} />
      </TitleBar>
      <div class="flex min-h-0 grow">
        {layout === "full" && <Rail />}
        {layout === "full" && <Sessions m={m} panes={panes} focused={focused} />}
        <div
          class="grid min-w-0 grow"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows ? Math.max(1, panes.length) : square ? 2 : 1}, minmax(0, 1fr))`,
          }}
        >
          {panes.map((p, i) => (
            <div key={p.agent} data-flip={p.agent} class={`flex min-h-0 min-w-0 ${i % columns > 0 ? "border-l" : ""} ${i >= columns ? "border-t" : ""}`}>
              <Pane m={m} pane={p} focused={i === focused} numbers={panes.length !== 3 && !rows} input={!rows} />
            </div>
          ))}
        </div>
      </div>
      <StatusBar m={m} agents={panes.map((p) => p.agent)} waiting={1 + panes.filter((p) => p.waiting).length} />
    </div>
  );
}

function Views({ m, panes, working }: { m: DemoText; panes: WindowPane[]; working: boolean }) {
  return (
    <>
      <ViewTab current>
        {panes.length > 1 && <Icon name="columns" size={14} />}
        <span class="flex shrink-0 items-center gap-1">
          {panes.slice(0, 3).map((p) => (
            <RacerLogo key={p.agent} agent={p.agent} size={14} />
          ))}
        </span>
        <span class="min-w-0 truncate">{m.title}</span>
        {panes.length > 1 && <span class="shrink-0 font-mono">×{panes.length}</span>}
        {working && <Spinner size={12} />}
      </ViewTab>
      <ViewTab>
        <RacerLogo agent="claude" size={14} />
        <span class="min-w-0 truncate">{m.other[0]}</span>
      </ViewTab>
    </>
  );
}

function Sessions({ m, panes, focused }: { m: DemoText; panes: WindowPane[]; focused: number }) {
  return (
    <div class="flex w-60 shrink-0 flex-col border-r bg-card">
      <div class="flex h-9 shrink-0 items-center gap-1 pr-2 pl-4 text-xs text-muted-foreground">
        <span class="grow">{m.win.sessions}</span>
        <span class="flex size-7 items-center justify-center">
          <Icon name="listFilter" />
        </span>
      </div>
      <div class="flex min-h-0 grow flex-col overflow-hidden px-2">
        <Group name="weather-board" count={panes.length + 2}>
          {panes.map((p, i) => (
            <Session key={p.agent} m={m} agent={p.agent} title={m.title} status={p.waiting ? "awaiting" : busy(p) ? "working" : "idle"} age={m.now} open={i === focused ? "focused" : "open"} />
          ))}
          <UltraRun m={m} />
          <Session m={m} agent="claude" title={m.other[0]!} status="idle" age={fill(m.minutes, { n: 26 })} />
        </Group>
        <Group name="station-app" count={2}>
          <Session m={m} agent="codex" title={m.stalledTitle} status="asking" age={fill(m.minutes, { n: 3 })} />
          <Session m={m} agent="opencode" title={m.other[1]!} status="idle" age={fill(m.minutes, { n: 48 })} />
        </Group>
      </div>
    </div>
  );
}

function Group({ name, count, children }: { name: string; count: number; children: ComponentChildren }) {
  return (
    <>
      <div class="mt-1 flex h-7 shrink-0 items-center text-xs text-muted-foreground">
        <span class="flex min-w-0 grow items-center gap-1 pl-1">
          <Icon name="chevronDown" size={14} />
          <span class="truncate">{name}</span>
        </span>
        <span class="pr-2 pl-1 font-mono">{count}</span>
      </div>
      {children}
    </>
  );
}

function Session({ m, agent, title, status, age, open }: { m: DemoText; agent: Racer; title: string; status: Status; age: string; open?: "focused" | "open" }) {
  return (
    <div class={`mb-1 flex shrink-0 flex-col gap-1 rounded-lg p-2 ${open === "focused" ? "bg-accent" : open ? "bg-accent/45" : ""}`}>
      <span class="flex min-w-0 items-center gap-2">
        <RacerLogo agent={agent} size={14} />
        <span class="min-w-0 grow truncate">{title}</span>
        <StatusIcon status={status} size={12} />
      </span>
      <span class="flex min-w-0 items-center gap-2 pl-[22px] text-xs text-muted-foreground">
        {status === "working" && <span class="shrink-0 text-working">{m.working}</span>}
        {status === "awaiting" && <span class="shrink-0 text-permission">{m.waiting}</span>}
        {status === "asking" && <span class="shrink-0 text-permission">{m.phone.awaitingAnswer}</span>}
        <span class="min-w-0 truncate">{profile[agent]}</span>
        <span class="ml-auto shrink-0 font-mono">{age}</span>
      </span>
    </div>
  );
}

/** An Ultra Workflow's one row, in place of its sessions (UltraRow.tsx). */
function UltraRun({ m }: { m: DemoText }) {
  return (
    <div class="mb-1 flex shrink-0 flex-col gap-1 rounded-lg p-2">
      <span class="flex min-w-0 items-center gap-2">
        <Icon name="workflow" size={14} class="text-muted-foreground" />
        <span class="min-w-0 grow truncate">{m.ultraTitle}</span>
        <Spinner size={12} />
      </span>
      <span class="flex min-w-0 items-center gap-2 pl-[22px] text-xs text-muted-foreground">
        <span class="shrink-0 text-working">{m.running}</span>
        <span class="shrink-0 font-mono">2/4</span>
        <span class="ml-auto shrink-0 font-mono">{fill(m.minutes, { n: 6 })}</span>
      </span>
    </div>
  );
}

// ---- A pane ----

function Pane({ m, pane, focused, numbers, input }: { m: DemoText; pane: WindowPane; focused: boolean; numbers: boolean; input: boolean }) {
  const { agent, part, result = "passed", waiting = false } = pane;
  const run = runs[agent];
  const working = busy(pane);
  const wrote = Math.min(1, Math.max(0, (part - EDIT) / (TEST - EDIT)));
  const lines = typed(raceCode[agent], wrote);
  const count = (mark: string) => lines.filter((line) => line.startsWith(mark)).length;
  const testing = part >= TEST;
  const tested = part >= 1;
  const failed = !working && !waiting && result === "failed";
  return (
    <div class="@container flex min-h-0 min-w-0 grow flex-col">
      <div class={`pane-tab-strip ${focused ? "bg-[color-mix(in_srgb,var(--accent)_45%,var(--card))]" : ""}`}>
        <div class="pane-tab">
          <span class="pane-tab-label max-w-40">
            <RacerLogo agent={agent} size={14} />
            {working && <Spinner size={14} />}
            {waiting && <StatusIcon status="awaiting" />}
            <span class="truncate">{m.title}</span>
          </span>
          <span class="pane-tab-close">
            <Icon name="x" size={12} />
          </span>
        </div>
        <span class="pane-tab-close">
          <Icon name="plus" size={14} />
        </span>
        <div class="ml-auto flex shrink-0 items-center gap-0.5 border-l px-1 text-xs text-muted-foreground">
          <span class="hidden h-6 items-center gap-1 px-1.5 font-mono @[30rem]:flex">
            <Icon name="diff" size={14} />
            <span class="font-sans">{m.diff}</span>
            {lines.length > 0 && (
              <>
                <span class="text-working">+{count("+")}</span>
                <span class="text-error">−{count("-")}</span>
              </>
            )}
          </span>
          <span class="flex size-6 items-center justify-center">
            <Icon name="panelRight" size={14} />
          </span>
          <span class="flex size-6 items-center justify-center">
            <Icon name="ellipsis" />
          </span>
        </div>
      </div>

      {/* The conversation keeps its last line in view, as the app does */}
      <div class="flex min-h-0 grow flex-col justify-end overflow-hidden">
        <div class="mb-auto flex shrink-0 flex-col gap-3 px-3 pt-4 pb-2 @[34rem]:px-5">
          <div class="ml-auto max-w-[85%] rounded-[10px] bg-muted px-3 py-1.5 leading-relaxed">{m.prompt}</div>
          {part >= SAY && <p class="leading-relaxed">{m.win.say[order.indexOf(agent)]}</p>}
          {part >= EDIT && (
            <div class="overflow-hidden rounded-[10px] border bg-card">
              <div class="flex items-center gap-2 px-2.5 py-2 text-xs">
                <Icon name="chevronDown" size={14} class="text-muted-foreground" />
                <span class={`min-w-0 truncate ${!tested && !waiting ? "shimmer [--shimmer-surface:var(--card)]" : "text-muted-foreground"}`}>
                  {fill(m.win.edited, { f: "cache.ts" })}
                  {testing && `, ${m.win.ran}`}
                </span>
                <span class="flex shrink-0 gap-1 font-mono">
                  <span class="text-working">+{count("+")}</span>
                  <span class="text-error">-{count("-")}</span>
                </span>
                {!tested && !waiting && <span class="ml-auto shrink-0 text-working">{m.oneRunning}</span>}
                {failed && <span class="ml-auto shrink-0 text-error">{m.win.oneFailed}</span>}
              </div>
              <div class="border-t">
                <Tool icon="pencil" title={FILE}>
                  <ToolStatus m={m} state={wrote < 1 ? "running" : "done"} />
                </Tool>
                <div class="px-2 pb-2">
                  <Diff lines={lines} numbers={numbers} />
                </div>
              </div>
              {testing && (
                <div class="border-t">
                  <Tool icon="squareTerminal" title={m.win.runTests} plain>
                    <ToolStatus m={m} state={waiting ? "waiting" : !tested ? "running" : failed ? "failed" : "done"} />
                  </Tool>
                </div>
              )}
            </div>
          )}
          {tested && <p class="leading-relaxed">{typed([failed ? m.win.failedSay : m.win.passedSay], pane.answer ?? 1)[0]}</p>}
          <div class="flex min-h-4 items-center gap-3 text-xs text-muted-foreground">
            {working && <span class="shimmer">{part < SAY ? m.win.thinking : part < EDIT || tested ? m.win.writing : m.win.runningNow}</span>}
            <span class="ml-auto flex shrink-0 items-center gap-2 font-mono">
              {!working && !waiting && (
                <span class="hidden items-center gap-2 @[24rem]:flex">
                  <Stat icon="gauge">{run.speed} tok/s</Stat>
                  <Stat icon="arrowUp">{run.input}</Stat>
                  <Stat icon="arrowDown">{run.output}</Stat>
                </span>
              )}
              <Stat icon="clock">{time(run.seconds * part)}</Stat>
            </span>
          </div>
        </div>
      </div>

      {waiting && (
        <div class="shrink-0 px-3 pb-2">
          <PermissionAsk m={m} agent={agent} />
        </div>
      )}
      {input && <Composer m={m} agent={agent} working={working || waiting} hint={waiting ? m.phone.answerToGo : undefined} context={Math.round(6 + (run.context - 6) * part)} />}
    </div>
  );
}

/** What the agent wants to run, above the message box (pane/PermissionCard.tsx). */
function PermissionAsk({ m, agent }: { m: DemoText; agent: Racer }) {
  return (
    <div class="nested-surface-3 flex flex-col gap-2.5 border border-permission/35 bg-card">
      <div class="flex items-start gap-2">
        <Icon name="shield" class="mt-0.5 text-permission" />
        <span class="min-w-0 font-medium">{m.win.runTests}</span>
      </div>
      <code class="rounded-lg bg-background px-2.5 py-1.5 font-mono text-xs leading-relaxed">{testCommand}</code>
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="inline-flex h-7 items-center gap-1.5 rounded-lg bg-primary px-2.5 text-xs font-medium text-primary-foreground">
          {m.allow}
          <Keys keys={["cornerDownLeft"]} class="border-primary-foreground/30" />
        </span>
        <span class="inline-flex h-7 items-center rounded-lg border border-input px-2.5 text-xs font-medium">{agent === "codex" ? m.phone.denyEnd : m.deny}</span>
      </div>
    </div>
  );
}

/** The beginning of a patch, as if it were being typed. */
export function typed(lines: readonly string[], part: number): string[] {
  if (part >= 1) return [...lines];
  let left = Math.ceil(lines.join("").length * part);
  const shown: string[] = [];
  for (const line of lines) {
    if (left <= 0) break;
    shown.push(line.slice(0, left));
    left -= line.length;
  }
  return shown;
}

export function Stat({ icon, children }: { icon: IconName; children: ComponentChildren }) {
  return (
    <span class="flex items-center gap-1 whitespace-nowrap">
      <Icon name={icon} size={12} />
      {children}
    </span>
  );
}

export function Tool({ icon, title, plain, children }: { icon: IconName; title: string; plain?: boolean; children: ComponentChildren }) {
  return (
    <div class="flex h-9 items-center gap-3 px-3">
      <Icon name={icon} class="text-muted-foreground" />
      <span class={`min-w-0 grow truncate text-xs ${plain ? "" : "font-mono"}`}>{title}</span>
      {children}
    </div>
  );
}

export function ToolStatus({ m, state }: { m: DemoText; state: "running" | "waiting" | "done" | "failed" }) {
  if (state === "waiting") {
    return (
      <span class="flex shrink-0 items-center gap-1 text-xs text-permission">
        <Icon name="shield" size={14} />
        {m.waiting}
      </span>
    );
  }
  const look = { running: "text-working", done: "text-muted-foreground", failed: "text-error" }[state];
  return (
    <span class={`flex shrink-0 items-center gap-1 text-xs ${look}`}>
      {state === "running" ? <Spinner size={14} /> : <Icon name={state === "done" ? "check" : "circleX"} size={14} />}
      {state === "running" ? (
        m.running
      ) : state === "done" ? (
        m.done
      ) : (
        <>
          {m.win.exitCode} <span class="font-mono">1</span>
        </>
      )}
    </span>
  );
}

/** A file's diff in the conversation. Line numbers need a pane about 400px wide. */
function Diff({ lines, numbers }: { lines: readonly string[]; numbers: boolean }) {
  let before = 11;
  let after = 11;
  const number = (n: number | "") => <span class="inline-block w-9 shrink-0 pr-2 text-right text-muted-foreground/70">{n}</span>;
  return (
    <div class="overflow-hidden rounded-[10px] border bg-background py-1 font-mono text-xs leading-5">
      {lines.map((line) => {
        const added = line.startsWith("+");
        const removed = line.startsWith("-");
        if (!added) before++;
        if (!removed) after++;
        return (
          <div class={`flex min-h-5 pl-1 ${added ? "bg-working/10" : removed ? "bg-error/10" : "text-foreground/85"}`}>
            {numbers && number(added ? "" : before)}
            {numbers && number(removed ? "" : after)}
            <span class="w-4 shrink-0 text-muted-foreground">{added ? "+" : removed ? "−" : ""}</span>
            <span class="whitespace-pre">{line.slice(1)}</span>
          </div>
        );
      })}
    </div>
  );
}
