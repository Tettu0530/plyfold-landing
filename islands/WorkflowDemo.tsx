import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";
import { button, buttonPrimary, Keys, PaneAction, PaneTabs, pressable, ProfileChip, Segmented, Spinner, type AgentKey } from "../components/app.tsx";
import { Icon, type IconName } from "../components/icons.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import { usePlayback } from "../lib/usePlayback.ts";

const END = 12;
/** How many seconds of the example pass in one second of the demo. */
const PACE = 14;
const runs: { title: string; agent: AgentKey; from: number; to: number }[] = [
  { title: "parse tests", agent: "codex", from: 0.2, to: 4 },
  { title: "cache tests", agent: "claude", from: 0.4, to: 5.6 },
  { title: "router tests", agent: "opencode", from: 0.6, to: 7.4 },
  { title: "auth tests", agent: "claude", from: 0.8, to: 9 },
];
const script = ['const modules = ["parse", "cache", "router", "auth"];', "await Promise.all(modules.map((name) =>", "  plyfold.agent({ prompt: `Add tests for ${name}` })", "));", 'return { summary: "Tests added" };'];

const clock = (t: number) => {
  const s = Math.max(0, Math.floor(t * PACE));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** A workflow and an Ultra Workflow: allow it in the session's pane, then watch it in the side panel. */
export default function WorkflowDemo({ m, label }: { m: DemoText; label: string }) {
  const [ultra, setUltra] = useState(false);
  // Negative time is the approval card. As in the app, nothing runs until Allow is pressed.
  const { ref, t, setT, playing, setPlaying } = usePlayback(-1, END, () => setPlaying(false), false);
  const [denied, setDenied] = useState(false);
  const asking = t < 0 && !denied;
  const over = denied || t >= END;

  function ask() {
    setDenied(false);
    setT(-1);
    setPlaying(false);
  }
  function allow() {
    setT(0);
    setPlaying(true);
  }

  return (
    <div ref={ref}>
      <div class="mb-3 flex min-h-7 flex-wrap items-center justify-between gap-2">
        <Segmented
          options={[m.workflow, m.ultra]}
          value={ultra ? 1 : 0}
          label={label}
          onPick={(i) => {
            setUltra(i === 1);
            ask();
          }}
        />
        {!asking && (
          <button
            type="button"
            onClick={over ? ask : () => setPlaying(!playing)}
            class={`flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground hover:bg-accent hover:text-foreground ${pressable}`}
          >
            <Icon name={over ? "rotate" : playing ? "pause" : "play"} size={12} />
            {over ? m.replay : playing ? m.pause : m.play}
          </button>
        )}
      </div>
      <div class="overflow-hidden rounded-xl border bg-background text-left text-[13px]">
        <div aria-hidden="true">
          <PaneTabs title={m.other[0]!} agent="claude" status={asking ? "awaiting" : over ? "idle" : "working"} actions={<PaneAction icon="panelRight" on={!asking} />} />
        </div>
        {/* All views share one cell, so the frame keeps its height as they change. */}
        <div class="grid">
          {[false, true].map((u) => (
            <>
              <View on={asking && ultra === u} class="p-3">
                <Approval m={m} ultra={u} onAllow={allow} onDeny={() => setDenied(true)} />
              </View>
              <View on={!asking && ultra === u}>
                <Running m={m} ultra={u} t={Math.max(0, t)} denied={denied} onStop={() => setT(END)} />
              </View>
            </>
          ))}
        </div>
      </div>
    </div>
  );
}

function View({ on, class: className = "", children }: { on: boolean; class?: string; children: ComponentChildren }) {
  return <div class={`col-start-1 row-start-1 min-w-0 transition-opacity duration-200 ${on ? "" : "invisible opacity-0"} ${className}`}>{children}</div>;
}

/** The approval card over the composer (pane/WorkflowPending.tsx). */
function Approval({ m, ultra, onAllow, onDeny }: { m: DemoText; ultra: boolean; onAllow: () => void; onDeny: () => void }) {
  const [access, setAccess] = useState(2);
  const [open, setOpen] = useState(false);
  const caps: [IconName, string, boolean][] = [
    ["fileSearch", m.capRead, true],
    ["filePen", m.capEdit, access > 0],
    ["squareTerminal", m.capRun, access > 1],
    ["folderX", m.capOutside, false],
  ];
  return (
    <div class="nested-surface-3 flex flex-col gap-2.5 border border-permission/35 bg-card/80 shadow-[0_8px_24px_rgba(0,0,0,.45),inset_0_1px_0_rgba(255,255,255,.06)]">
      <div class="flex flex-col gap-2">
        <div class="flex items-start gap-2">
          <Icon name="network" class="mt-0.5 text-permission" />
          <span class="font-medium">{fill(m.wfAsk, { t: ultra ? m.ultraTitle : m.wfTitle })}</span>
        </div>
        <p class="text-xs text-muted-foreground">{ultra ? m.ultraAskBody : m.wfAskBody}</p>
        {ultra && <p class="text-xs">{m.goalText}</p>}
        <span class="flex flex-wrap gap-x-3 font-mono text-xs text-muted-foreground">
          <span>{fill(m.atATime, { n: 4 })}</span>
          <span>{fill(ultra ? m.orchestratorProfile : m.defaultProfile, { p: "claude-work" })}</span>
          <span>{fill(m.atMost, { n: 8 })}</span>
        </span>
        <span class="flex items-center gap-1 text-xs text-muted-foreground">
          <Icon name="squareTerminal" size={14} />
          {m.commandsAllowed}
        </span>
        <code class="font-mono text-xs">npm test</code>
        <Segmented options={[m.readOnly, m.workspaceWrite, m.fullAccess]} value={access} label={m.sandbox} onPick={setAccess} />
        <ul class="flex flex-col gap-1">
          {caps.map(([icon, text, ok]) => (
            <li class={`flex items-center gap-2 text-xs ${ok ? "" : "text-muted-foreground"}`}>
              <Icon name={icon} size={14} class="text-muted-foreground" />
              {text}
              <span class="ml-auto">
                <Icon name={ok ? "check" : "x"} size={14} class={ok ? "text-working" : ""} />
                <span class="sr-only">{ok ? m.allow : m.deny}</span>
              </span>
            </li>
          ))}
        </ul>
        {!ultra && (
          <Fold label={m.script} open={open} onClick={() => setOpen(!open)}>
            <pre class="m-0 mt-1 overflow-x-auto rounded-md bg-background p-2 font-mono text-xs leading-5">{script.join("\n")}</pre>
          </Fold>
        )}
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        <button type="button" onClick={onAllow} class={`${buttonPrimary} ${pressable}`}>
          {m.allow}
          <Keys keys={["cornerDownLeft"]} class="border-current/25 opacity-70" />
        </button>
        <button type="button" onClick={onDeny} class={`${button} hover:bg-accent ${pressable}`}>
          {m.deny}
        </button>
      </div>
    </div>
  );
}

function Fold({ label, open, onClick, class: className = "-ml-1 px-1", children }: { label: string; open: boolean; onClick: () => void; class?: string; children: ComponentChildren }) {
  return (
    <div class="min-w-0">
      <button type="button" aria-expanded={open} onClick={onClick} class={`flex items-center gap-1 rounded-md text-xs text-muted-foreground hover:text-foreground ${className} ${pressable}`}>
        <Icon name="chevronRight" size={14} class={`transition-transform ${open ? "rotate-90" : ""}`} />
        {label}
      </button>
      {open && children}
    </div>
  );
}

/** The side panel's Workflows tab with the running card (pane/WorkflowPanel.tsx, pane/WorkflowPlan.tsx). */
function Running({ m, ultra, t, denied, onStop }: { m: DemoText; ultra: boolean; t: number; denied: boolean; onStop: () => void }) {
  const [goal, setGoal] = useState(false);
  const over = t >= END;
  const finished = runs.filter((r) => t >= r.to).length;
  const [status, word] = denied ? (["circleX", m.denied] as const) : over ? (["circleCheck", m.done] as const) : ([null, m.running] as const);
  return (
    <>
      <div class="flex h-9 items-center gap-1 border-b px-1.5">
        <span class="flex h-6 items-center gap-1.5 rounded-md bg-accent px-1.5 text-xs">
          <Icon name="network" size={14} class={over || denied ? "text-muted-foreground" : "text-working"} />
          {m.workflows}
        </span>
      </div>
      <div class="p-1.5">
        <div class="overflow-hidden rounded-[10px] border bg-card text-xs">
          <div class="flex min-h-10 min-w-0 items-center gap-2 px-2.5 py-2">
            <Icon name="network" size={14} class="text-muted-foreground" />
            <span class="min-w-0 grow truncate font-medium">{ultra ? m.ultraTitle : m.wfTitle}</span>
            {!denied && !ultra && <span class="hidden shrink-0 font-mono text-muted-foreground sm:inline">{fill(m.wfDone, { d: finished, n: runs.length })}</span>}
            {!denied && <span class="shrink-0 font-mono text-muted-foreground">{clock(t)}</span>}
            <span class="flex shrink-0 items-center gap-1 text-muted-foreground">
              {status ? <Icon name={status} size={14} /> : <Spinner />}
              {word}
            </span>
            {!over && !denied && (
              <button type="button" onClick={onStop} class={`flex h-6 shrink-0 items-center gap-1 rounded-md px-2 text-error hover:bg-accent ${pressable}`}>
                <i class="size-2.5 rounded-[2px] bg-error" />
                {m.stop}
              </button>
            )}
          </div>
          {!denied && (ultra ? <Plan m={m} t={t} /> : <Sessions m={m} t={t} finished={finished} />)}
          {ultra && (
            <div class="border-t">
              <Fold label={m.goal} open={goal} onClick={() => setGoal(!goal)} class="w-full px-2.5 py-1.5">
                <p class="px-2.5 pb-2">{m.goalText}</p>
              </Fold>
            </div>
          )}
          <div class="flex gap-3 border-t px-2.5 py-1.5 text-muted-foreground">
            {m.fullAccess}
            <span class="font-mono">{fill(m.atMost, { n: 8 })}</span>
          </div>
        </div>
      </div>
    </>
  );
}

const row = "@container flex min-h-8 min-w-0 items-center gap-2 rounded-md px-1.5 py-1";

function OpenRun() {
  return (
    <span class="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
      <Icon name="arrowUpRight" size={14} />
    </span>
  );
}

function Sessions({ m, t, finished }: { m: DemoText; t: number; finished: number }) {
  return (
    <div class="border-t">
      <div class="flex items-center gap-2 px-2.5 pt-2 pb-1 text-muted-foreground">
        <span class="grow font-medium text-foreground">{m.phase}</span>
        <span class="font-mono">{fill(m.wfDone, { d: finished, n: runs.length })}</span>
        <span class="font-mono">{clock(Math.min(t, 9))}</span>
      </div>
      <ul class="px-1 pb-1">
        {runs.map((r) => (
          <li class={row}>
            <Icon name="chevronRight" size={14} class="text-muted-foreground" />
            {t >= r.to ? <Icon name="circleCheck" size={14} class="text-muted-foreground" /> : <Spinner />}
            <span class="min-w-16 grow truncate">{r.title}</span>
            <ProfileChip agent={r.agent} />
            <span class="w-12 shrink-0 text-right font-mono text-muted-foreground">{clock(Math.min(t, r.to) - r.from)}</span>
            <OpenRun />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Survey, then two fixes at once, then the merge. A task's run ends, the orchestrator checks it, then it is done.
const plan: { agent: AgentKey; start: number; end: number; judged: number; needs: number[] }[] = [
  { agent: "claude", start: 0.6, end: 2.6, judged: 3.4, needs: [] },
  { agent: "codex", start: 3.6, end: 6.2, judged: 7, needs: [0] },
  { agent: "claude", start: 3.6, end: 6.8, judged: 7.6, needs: [0] },
  { agent: "claude", start: 7.8, end: 9.8, judged: 10.6, needs: [1, 2] },
];

function Plan({ m, t }: { m: DemoText; t: number }) {
  const [shown, setShown] = useState(false);
  const done = plan.map((p, i) => ({ ...p, title: m.tasks[i]! })).filter((p) => t >= p.judged);
  const open = plan.map((p, i) => ({ ...p, title: m.tasks[i]! })).filter((p) => t < p.judged);
  // The orchestrator works while it plans and while a run waits for its verdict.
  const judging = t < 0.6 || plan.some((p) => t >= p.end && t < p.judged + 0.2);
  return (
    // Holds the room of a full plan, so the card doesn't shrink as tasks fold away.
    <div class="flex min-h-[170px] flex-col gap-0.5 border-t px-1 py-1">
      <div class={row}>
        <Icon name="workflow" size={14} class="text-muted-foreground" />
        <span class="min-w-0 grow truncate font-medium">{m.orchestrator}</span>
        {judging ? <Spinner /> : <Icon name="statusCircle" size={14} class="text-muted-foreground" />}
        <ProfileChip agent="claude" />
        <OpenRun />
      </div>
      <ol>
        {open.map((p) => {
          const met = p.needs.every((n) => t >= plan[n]!.judged);
          const [icon, text]: [IconName | null, string] = t >= p.end ? ["circleDot", m.review] : t >= p.start ? [null, m.working] : met ? ["statusCircle", m.ready_] : ["circleDashed", m.blocked];
          return (
            <li class={row}>
              <Icon name="chevronRight" size={14} class="text-muted-foreground" />
              <span title={text} class="flex shrink-0">
                {icon ? <Icon name={icon} size={14} class="text-muted-foreground" /> : <Spinner />}
                <span class="sr-only">{text}</span>
              </span>
              <span class="min-w-0 grow truncate">{p.title}</span>
              <ProfileChip agent={p.agent} />
              {t >= p.start && <OpenRun />}
            </li>
          );
        })}
      </ol>
      {done.length > 0 && (
        <div>
          <button type="button" aria-expanded={shown} onClick={() => setShown(!shown)} class={`${row} w-full text-left text-muted-foreground hover:bg-accent ${pressable}`}>
            <Icon name="chevronRight" size={14} class={`transition-transform ${shown ? "rotate-90" : ""}`} />
            <Icon name="circleCheck" size={14} />
            {done.length === 1 ? m.finishedTasks[0] : fill(m.finishedTasks[1]!, { n: done.length })}
          </button>
          {shown && (
            <ol>
              {done.map((p) => (
                <li class={row}>
                  <Icon name="chevronRight" size={14} class="text-muted-foreground" />
                  <Icon name="circleCheck" size={14} class="text-muted-foreground" />
                  <span class="min-w-0 grow truncate">{p.title}</span>
                  <ProfileChip agent={p.agent} />
                  <OpenRun />
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}
