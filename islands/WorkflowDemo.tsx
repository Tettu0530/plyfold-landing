import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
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

/**
 * A workflow an agent asked for: allow it in the session's pane, then watch it in the side panel. An Ultra Workflow the
 * person started has a tab of its own and nothing to allow: it runs as soon as it is picked.
 */
export default function WorkflowDemo({ m, label }: { m: DemoText; label: string }) {
  const [ultra, setUltra] = useState(false);
  // Negative time is the workflow's approval card. As in the app, it does not run until Allow is pressed.
  const { ref, t, setT, playing, setPlaying } = usePlayback(-1, END, () => setPlaying(false), false);
  const [denied, setDenied] = useState(false);
  const [stopped, setStopped] = useState(false);
  const asking = !ultra && t < 0 && !denied;
  const over = denied || stopped || t >= END;

  function ask() {
    setDenied(false);
    setStopped(false);
    setT(-1);
    setPlaying(false);
  }
  function run() {
    setStopped(false);
    setT(0);
    setPlaying(true);
  }
  function stop() {
    setStopped(true);
    setPlaying(false);
  }
  function pick(next: boolean) {
    setUltra(next);
    ask();
    if (!next) return;
    // With Reduce motion it shows how it ended until Replay is pressed
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setT(END);
    else run();
  }

  return (
    <div ref={ref}>
      <div class="mb-3 flex min-h-7 flex-wrap items-center justify-between gap-2">
        <Segmented
          options={[m.workflow, m.ultra]}
          value={ultra ? 1 : 0}
          label={label}
          onPick={(i) => pick(i === 1)}
        />
        {!asking && (
          <button
            type="button"
            onClick={over ? (ultra ? run : ask) : () => setPlaying(!playing)}
            class={`flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground hover:bg-accent hover:text-foreground ${pressable}`}
          >
            <Icon name={over ? "rotate" : playing ? "pause" : "play"} size={12} />
            {over ? m.replay : playing ? m.pause : m.play}
          </button>
        )}
      </div>
      <div class="overflow-hidden rounded-xl border bg-background text-left text-[13px]">
        <div aria-hidden="true">
          {ultra ? (
            <PaneTabs title={m.ultraTitle} icon={over ? "workflow" : undefined} status={over ? undefined : "working"} />
          ) : (
            <PaneTabs title={m.other[0]!} agent="claude" status={asking ? "awaiting" : over ? "idle" : "working"} actions={<PaneAction icon="panelRight" on={!asking} />} />
          )}
        </div>
        {/* What can follow shares one cell with what is there, so the frame keeps its height as it changes. */}
        <div class="grid">
          {ultra ? (
            <>
              <View on={false}>
                <Ultra m={m} t={END} />
              </View>
              <View on>
                <Ultra m={m} t={Math.max(0, t)} stopped={stopped} onStop={stop} />
              </View>
            </>
          ) : (
            <>
              <View on={asking} class="p-3">
                <Approval m={m} onAllow={run} onDeny={() => setDenied(true)} />
              </View>
              <View on={!asking}>
                <Running m={m} t={Math.max(0, t)} denied={denied} stopped={stopped} onStop={stop} />
              </View>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function View({ on, class: className = "", children }: { on: boolean; class?: string; children: ComponentChildren }) {
  return <div class={`col-start-1 row-start-1 min-w-0 transition-opacity duration-200 ${on ? "" : "invisible opacity-0"} ${className}`}>{children}</div>;
}

/** The approval card over the composer (pane/WorkflowApproval.tsx). */
function Approval({ m, onAllow, onDeny }: { m: DemoText; onAllow: () => void; onDeny: () => void }) {
  const [access, setAccess] = useState(2);
  const [open, setOpen] = useState(false);
  const [warning, setWarning] = useState(false);
  const caps: [IconName, string, boolean][] = [
    ["fileSearch", m.capRead, true],
    ["filePen", m.capEdit, access > 0],
    ["squareTerminal", m.capRun, access > 1],
    ["folderOutput", m.capOutside, access > 2],
  ];
  return (
    <div class="nested-surface-3 relative flex flex-col gap-2.5 border border-permission/35 bg-card/80 shadow-[0_8px_24px_rgba(0,0,0,.45),inset_0_1px_0_rgba(255,255,255,.06)]">
      <div class="flex flex-col gap-2">
        <div class="flex items-start gap-2">
          <Icon name="network" class="mt-0.5 text-permission" />
          <span class="font-medium">{fill(m.wfAsk, { t: m.wfTitle })}</span>
        </div>
        <p class="text-xs text-muted-foreground">{m.wfAskBody}</p>
        <span class="flex flex-wrap gap-x-3 font-mono text-xs text-muted-foreground">
          <span>{fill(m.atATime, { n: 4 })}</span>
          <span>{fill(m.defaultProfile, { p: "claude-work" })}</span>
          <span>{fill(m.atMost, { n: 8 })}</span>
        </span>
        <span class="flex items-center gap-1 text-xs text-muted-foreground">
          <Icon name="squareTerminal" size={14} />
          {m.commandsAllowed}
        </span>
        <code class="font-mono text-xs">npm test</code>
        <Segmented options={[m.readOnly, m.workspaceWrite, m.fullAccess, m.unrestricted]} value={access} label={m.sandbox} onPick={(i) => (i === 3 && access !== 3 ? setWarning(true) : setAccess(i))} />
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
        <Fold label={m.script} open={open} onClick={() => setOpen(!open)}>
          <pre class="m-0 mt-1 overflow-x-auto rounded-md bg-background p-2 font-mono text-xs leading-5">{script.join("\n")}</pre>
        </Fold>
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
      {warning && (
        <Warning
          m={m}
          onClose={(use) => {
            setWarning(false);
            if (use) setAccess(3);
          }}
        />
      )}
    </div>
  );
}

/** What the app has the person read before they let go of every limit (WarningDialog.tsx). Here it covers the card. */
function Warning({ m, onClose }: { m: DemoText; onClose: (use: boolean) => void }) {
  const cancel = useRef<HTMLButtonElement>(null);
  useEffect(() => cancel.current?.focus({ preventScroll: true }), []);
  return (
    <div class="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-background/80 p-3" onKeyDown={(e) => e.key === "Escape" && onClose(false)}>
      <div role="alertdialog" aria-label={m.unrestrictedTitle} class="flex max-h-full w-full max-w-md flex-col gap-3 overflow-y-auto rounded-xl border bg-popover p-4 text-xs shadow-md">
        <p class="flex items-center gap-2 text-base font-semibold">
          <Icon name="alert" class="text-permission" />
          {m.unrestrictedTitle}
        </p>
        <p class="leading-relaxed text-muted-foreground">{m.unrestrictedBody}</p>
        <ul class="flex list-disc flex-col gap-1 pl-4">
          {m.unrestrictedPoints.map((point) => (
            <li>{point}</li>
          ))}
        </ul>
        <div class="flex flex-wrap justify-end gap-1.5">
          <button ref={cancel} type="button" onClick={() => onClose(false)} class={`${button} border-transparent hover:bg-accent ${pressable}`}>
            {m.cancel}
          </button>
          <button type="button" onClick={() => onClose(true)} class={`${button} text-error hover:bg-accent ${pressable}`}>
            <Icon name="folderOutput" size={14} />
            {m.unrestrictedUse}
          </button>
        </div>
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

/** The side panel's Workflows tab with the running card (pane/WorkflowPanel.tsx, pane/WorkflowCard.tsx). */
function Running({ m, t, denied, stopped, onStop }: { m: DemoText; t: number; denied: boolean; stopped: boolean; onStop: () => void }) {
  const over = stopped || t >= END;
  const finished = runs.filter((r) => t >= r.to).length;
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
            <span class="min-w-0 grow truncate font-medium">{m.wfTitle}</span>
            {!denied && <span class="hidden shrink-0 font-mono text-muted-foreground sm:inline">{fill(m.wfDone, { d: finished, n: runs.length })}</span>}
            {!denied && <span class="shrink-0 font-mono text-muted-foreground">{clock(t)}</span>}
            <StatusMark m={m} state={denied ? "denied" : stopped ? "stopped" : over ? "done" : "running"} />
            {!over && !denied && <Stop m={m} onClick={onStop} />}
          </div>
          {!denied && <Sessions m={m} t={t} stopped={stopped} finished={finished} />}
          <div class="flex gap-3 border-t px-2.5 py-1.5 text-muted-foreground">
            {m.fullAccess}
            <span class="font-mono">{fill(m.atMost, { n: 8 })}</span>
          </div>
        </div>
      </div>
    </>
  );
}

type RunState = "running" | "done" | "stopped" | "denied";

/** How a workflow, or a session of it, is (pane/workflowParts.tsx). */
function StateSign({ state }: { state: RunState }) {
  if (state === "running") return <Spinner />;
  if (state === "stopped") return <Icon name="square" size={12} class="text-muted-foreground" />;
  return <Icon name={state === "done" ? "circleCheck" : "circleX"} size={14} class="text-muted-foreground" />;
}

function StatusMark({ m, state }: { m: DemoText; state: RunState }) {
  return (
    <span class="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
      <StateSign state={state} />
      {m[state]}
    </span>
  );
}

function Stop({ m, onClick }: { m: DemoText; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} class={`flex h-6 shrink-0 items-center gap-1 rounded-md px-2 text-error hover:bg-accent ${pressable}`}>
      <i class="size-2.5 rounded-[2px] bg-error" />
      {m.stop}
    </button>
  );
}

const row = "@container flex min-h-8 min-w-0 items-center gap-2 rounded-md px-1.5 py-1";

/** One session of a workflow (AgentRow in pane/WorkflowCard.tsx). */
function RunRow({ title, agent, state, time }: { title: string; agent: AgentKey; state: RunState; time: string }) {
  return (
    <li class={row}>
      <Icon name="chevronRight" size={14} class="text-muted-foreground" />
      <span class="flex w-3.5 shrink-0 justify-center">
        <StateSign state={state} />
      </span>
      <span class="min-w-16 grow truncate">{title}</span>
      <ProfileChip agent={agent} />
      <span class="w-12 shrink-0 text-right font-mono text-muted-foreground">{time}</span>
      <span class="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
        <Icon name="arrowUpRight" size={14} />
      </span>
    </li>
  );
}

function Sessions({ m, t, stopped, finished }: { m: DemoText; t: number; stopped: boolean; finished: number }) {
  return (
    <div class="border-t">
      <div class="flex items-center gap-2 px-2.5 pt-2 pb-1 text-muted-foreground">
        <span class="grow font-medium text-foreground">{m.phase}</span>
        <span class="font-mono">{fill(m.wfDone, { d: finished, n: runs.length })}</span>
        <span class="font-mono">{clock(Math.min(t, 9))}</span>
      </div>
      <ul class="px-1 pb-1">
        {runs.map((r) => (
          <RunRow title={r.title} agent={r.agent} state={t >= r.to ? "done" : stopped ? "stopped" : "running"} time={clock(Math.min(t, r.to) - r.from)} />
        ))}
      </ul>
    </div>
  );
}

// ---- Ultra Workflow: a tab of its own (pane/UltraPane.tsx, pane/UltraFrame.tsx) ----

/** When the orchestrator has its plan. Until then there is no map. */
const PLANNED = 1.2;
/**
 * Survey, then two fixes at once, then the merge. A task's run ends, the orchestrator checks it, then it is done.
 * `one` and `two` are where it stands on a map one and two tasks wide, as state/ultraMap.ts places these four.
 */
const plan: { agent: AgentKey; start: number; end: number; judged: number; needs: number[]; one: [number, number]; two: [number, number] }[] = [
  { agent: "claude", start: 1.6, end: 3.2, judged: 3.8, needs: [], one: [16, 0], two: [120, 0] },
  { agent: "codex", start: 4, end: 6.4, judged: 7, needs: [0], one: [16, 104], two: [8, 104] },
  { agent: "claude", start: 4, end: 7, judged: 7.6, needs: [0], one: [16, 184], two: [232, 104] },
  { agent: "claude", start: 7.8, end: 9.8, judged: 10.6, needs: [1, 2], one: [16, 288], two: [120, 208] },
];
/** The lines between them, each with the task it comes from. */
const maps: { width: number; height: number; lines: [from: number, path: string][] }[] = [
  {
    width: 240,
    height: 356,
    lines: [
      [0, "M120 68V104"],
      [0, "M120 68Q120 74 126 74H226Q232 74 232 80V172Q232 178 226 178H126Q120 178 120 184"],
      [1, "M120 172Q120 178 126 178H226Q232 178 232 184V252C232 270 120 270 120 288"],
      [2, "M120 252V288"],
    ],
  },
  {
    width: 448,
    height: 276,
    lines: [
      [0, "M224 68C224 86 112 86 112 104"],
      [0, "M224 68C224 86 336 86 336 104"],
      [1, "M112 172C112 190 224 190 224 208"],
      [2, "M336 172C336 190 224 190 224 208"],
    ],
  },
];

function Ultra({ m, t, stopped = false, onStop }: { m: DemoText; t: number; stopped?: boolean; onStop?: () => void }) {
  // As in the app, the side column is beside the plan in a wide pane, and over it, once asked for, in a narrow one
  const [beside, setBeside] = useState(true);
  const [over, setOver] = useState(false);
  const ended = t >= END;
  const state: RunState = ended ? "done" : stopped ? "stopped" : "running";
  const label = "text-xs text-muted-foreground";
  const toggle = (on: boolean, set: (on: boolean) => void, at: string) => (
    <button
      type="button"
      aria-pressed={on}
      aria-label={m.overview}
      onClick={() => set(!on)}
      class={`${at} size-6 shrink-0 items-center justify-center rounded-md hover:bg-accent hover:text-foreground ${on ? "bg-accent text-foreground" : "text-muted-foreground"} ${pressable}`}
    >
      <Icon name={on ? "panelRightClose" : "panelRight"} size={14} />
    </button>
  );
  return (
    <div class="@container flex h-full flex-col">
      <div class="flex h-11 shrink-0 items-center gap-3 border-b px-4 text-xs">
        <Icon name="workflow" class="text-muted-foreground" />
        <span class="min-w-0 grow truncate text-sm font-medium">{m.ultraTitle}</span>
        {t >= PLANNED && (
          <span class="shrink-0 font-mono text-muted-foreground">
            {plan.filter((p) => t >= p.judged).length}/{plan.length}
          </span>
        )}
        <StatusMark m={m} state={state} />
        {state === "running" && <Stop m={m} onClick={onStop} />}
        {toggle(over, setOver, "flex @[800px]:hidden")}
        {toggle(beside, setBeside, "hidden @[800px]:flex")}
      </div>
      <div class="grid grow @[800px]:flex">
        <div class={`@container col-start-1 row-start-1 flex min-w-0 grow flex-col ${over ? "invisible @[800px]:visible" : ""}`}>
          <div class="flex grow flex-col gap-6 px-4 py-4">
            {ended && (
              <div class="demo-in flex flex-col gap-3">
                <div class="flex flex-col gap-1">
                  <span class={label}>{m.result}</span>
                  <p>{m.resultText}</p>
                </div>
                <div class="flex flex-col gap-0.5 text-xs">
                  <span class={label}>{m.branches}</span>
                  <span class="flex h-7 min-w-0 items-center gap-2 px-1.5">
                    <Icon name="gitBranch" size={14} class="text-muted-foreground" />
                    <span class="min-w-0 truncate font-mono">plyfold/one-branch-9e02</span>
                  </span>
                </div>
              </div>
            )}
            <div class="flex flex-col gap-1">
              <span class={label}>{m.goal}</span>
              <p class="text-sm">{m.goalText}</p>
            </div>
            <PlanMap m={m} t={t} state={state} />
          </div>
          {ended && (
            <div class="demo-in px-4 pt-2 pb-4" aria-hidden="true">
              <div class="flex items-center gap-1 rounded-xl border border-input bg-card p-2">
                <span class="flex size-7 shrink-0 items-center justify-center text-muted-foreground">
                  <Icon name="plus" />
                </span>
                <span class="min-w-0 grow truncate px-1.5 text-muted-foreground">{m.carryOn}</span>
                <span class={`${buttonPrimary} opacity-40`}>
                  <Icon name="arrowUp" size={14} />
                  {m.carryOnSend}
                </span>
              </div>
            </div>
          )}
        </div>
        <div class={`col-start-1 row-start-1 min-w-0 flex-col @[800px]:w-[40%] @[800px]:shrink-0 @[800px]:border-l ${over ? "flex" : "hidden"} ${beside ? "@[800px]:flex" : "@[800px]:hidden"}`}>
          <Overview m={m} t={t} stopped={stopped} />
        </div>
      </div>
    </div>
  );
}

/** The orchestrator, and its plan as a map: a task after every task it depends on. */
function PlanMap({ m, t, state }: { m: DemoText; t: number; state: RunState }) {
  // The orchestrator works while it plans, while a run waits for its verdict, and as it puts the result together.
  const busy = state === "running" && (t < plan[0]!.start || t >= plan[3]!.judged || plan.some((p) => t >= p.end && t < p.judged + 0.2));
  const planned = t >= PLANNED;
  return (
    <div class="flex flex-col gap-4 text-xs">
      <div class="flex h-9 items-center gap-2 rounded-[10px] border bg-card px-2.5">
        {busy ? <Spinner /> : <Icon name="workflow" size={14} class="text-muted-foreground" />}
        <span class="min-w-0 grow truncate font-medium">{m.orchestrator}</span>
        <ProfileChip agent="claude" bare />
      </div>
      {!planned && state === "running" && <p class="text-muted-foreground">{m.planEmpty}</p>}
      {planned && (
        <div class="demo-in relative mx-auto h-[356px] w-[240px] @[480px]:h-[276px] @[480px]:w-[448px]">
          {maps.map((map, i) => (
            <svg aria-hidden="true" width={map.width} height={map.height} fill="none" stroke-width="1.5" class={`absolute inset-0 ${i ? "hidden @[480px]:block" : "@[480px]:hidden"}`}>
              {map.lines.map(([from, d]) => (
                // Dashed until the task it comes from is done
                <path d={d} class="stroke-foreground/20" stroke-dasharray={t >= plan[from]!.judged ? undefined : "4 4"} />
              ))}
            </svg>
          ))}
          <ol>
            {plan.map((p, i) => (
              <li
                class="absolute top-(--y1) left-(--x1) flex h-[68px] w-[208px] flex-col justify-between rounded-[10px] border bg-card px-2.5 py-2 @[480px]:top-(--y2) @[480px]:left-(--x2)"
                style={{ "--x1": `${p.one[0]}px`, "--y1": `${p.one[1]}px`, "--x2": `${p.two[0]}px`, "--y2": `${p.two[1]}px` }}
              >
                <Task m={m} t={t} task={p} title={m.tasks[i]!} stopped={state === "stopped"} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

function Task({ m, t, task, title, stopped }: { m: DemoText; t: number; task: (typeof plan)[number]; title: string; stopped: boolean }) {
  const met = task.needs.every((n) => t >= plan[n]!.judged);
  const [icon, word]: [IconName | null, string] =
    t >= task.judged
      ? ["circleCheck", m.done]
      : t >= task.end
        ? ["circleDot", m.review]
        : t >= task.start
          ? stopped
            ? ["square", m.stopped]
            : [null, m.taskWorking]
          : met
            ? ["statusCircle", m.ready_]
            : ["circleDashed", m.blocked];
  return (
    <>
      <span class="flex min-w-0 items-start gap-2">
        <span title={word} class="mt-px flex size-3.5 shrink-0 items-center justify-center">
          {icon ? <Icon name={icon} size={icon === "square" ? 12 : 14} class="text-muted-foreground" /> : <Spinner />}
          <span class="sr-only">{word}</span>
        </span>
        <span class={`line-clamp-2 min-w-0 ${t >= task.judged || (t < task.start && !met) ? "text-muted-foreground" : ""}`}>{title}</span>
      </span>
      <span class="flex items-center gap-2 pl-5.5 text-muted-foreground">
        <ProfileChip agent={task.agent} bare />
        {t >= task.start && <span class="ml-auto font-mono">{clock(Math.min(t, task.end) - task.start)}</span>}
      </span>
    </>
  );
}

/** The side column: the limits and how much of them is used, and the sessions. */
function Overview({ m, t, stopped }: { m: DemoText; t: number; stopped: boolean }) {
  const [open, setOpen] = useState(false);
  const started = plan.map((p, i) => ({ ...p, title: m.tasks[i]! })).filter((p) => t >= p.start);
  const number = (text: string | number) => <span class="font-mono">{text}</span>;
  const facts: [string, ComponentChildren][] = [
    [m.orchestrator, <ProfileChip agent="claude" bare />],
    [m.sandbox, m.fullAccess],
    [m.factTime, number(clock(t))],
    [m.win.sessions, number(`${started.length} / 8`)],
    [m.factAtOnce, number(4)],
    [m.tokens, number(`${Math.round(t * 31)}k`)],
    [m.allowedProfiles, m.allProfiles],
  ];
  return (
    <div class="text-xs">
      <div class="flex h-10 items-center border-b px-3 font-medium">{m.overview}</div>
      <div class="flex flex-col gap-4 px-3 py-3">
        <dl class="flex flex-col gap-2">
          {facts.map(([name, value]) => (
            <div class="flex min-w-0 items-baseline gap-3">
              <dt class="w-28 shrink-0 text-muted-foreground">{name}</dt>
              <dd class="min-w-0">{value}</dd>
            </div>
          ))}
        </dl>
        <div class="flex flex-col gap-1">
          <span class="flex items-center gap-1 text-muted-foreground">
            <Icon name="squareTerminal" size={14} />
            {m.commandsAllowed}
          </span>
          <code class="font-mono">npm test</code>
        </div>
      </div>
      {started.length > 0 && (
        <div class="border-t">
          <Fold label={fill(m.sessionCount, { n: started.length + 1 })} open={open} onClick={() => setOpen(!open)} class="w-full px-2.5 py-1.5">
            <ul class="px-1 pb-1">
              <RunRow title={m.orchestrator} agent="claude" state={t >= END ? "done" : stopped ? "stopped" : "running"} time={clock(t)} />
              {started.map((p) => (
                <RunRow title={p.title} agent={p.agent} state={t >= p.end ? "done" : stopped ? "stopped" : "running"} time={clock(Math.min(t, p.end) - p.start)} />
              ))}
            </ul>
          </Fold>
        </div>
      )}
    </div>
  );
}
