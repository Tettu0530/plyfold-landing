// Plyfold's own window, rebuilt from its source for the live demos. Structure, classes and icons follow
// apps/desktop/src/components in the Plyfold repo (Header, Sidebar, pane/*); React and Radix parts became plain HTML.
import type { ComponentChildren } from "preact";
import { Icon, PlyfoldMark, type IconName } from "./icons.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import claudeLogo from "../assets/agents/claude.svg";
import codexLogo from "../assets/agents/codex.svg";
import opencodeLogo from "../assets/agents/opencode.svg";

export type AgentKey = "claude" | "codex" | "opencode";
const logos: Record<AgentKey, string> = { claude: claudeLogo, codex: codexLogo, opencode: opencodeLogo };
/** The profile each agent runs under in the examples. An agent's own profile goes by the agent's name. */
export const profileOf: Record<AgentKey, string> = { claude: "claude-work", codex: "Codex", opencode: "OpenCode" };

export function Logo({ agent, size = 14 }: { agent: AgentKey; size?: number }) {
  return <img src={logos[agent]} alt="" width={size} height={size} class="shrink-0 object-contain" style={{ width: size, height: size }} />;
}

/** The app's twelve-bar spinner. */
export function Spinner({ class: className = "text-working", size = 14 }: { class?: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" class={`spinner shrink-0 ${className}`}>
      {Array.from({ length: 12 }, (_, i) => (
        <rect x="11" y="1.5" width="2" height="6" rx="1" transform={`rotate(${i * 30} 12 12)`} opacity={0.15 + (0.85 * i) / 11} />
      ))}
    </svg>
  );
}

export type Status = "working" | "awaiting" | "stalled" | "idle";
const statusIcon: Record<Exclude<Status, "working">, [IconName, string]> = {
  awaiting: ["shield", "text-permission"],
  stalled: ["hourglass", "text-stalled"],
  idle: ["statusCircle", "text-muted-foreground"],
};

export function StatusIcon({ status, size = 14 }: { status: Status; size?: number }) {
  if (status === "working") return <Spinner size={size} />;
  const [name, color] = statusIcon[status];
  return <Icon name={name} size={size} class={color} />;
}

// ComparePane's action buttons.
export const button = "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg border border-input px-2 text-xs whitespace-nowrap";
export const buttonPrimary = "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-2 text-xs whitespace-nowrap text-primary-foreground";
/** Added to buttons a visitor can press. */
export const pressable =
  "cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-40";

/** A shortcut drawn as key caps. */
export function Keys({ keys, class: className = "" }: { keys: (IconName | { text: string })[]; class?: string }) {
  return (
    <span class={`inline-flex shrink-0 items-center gap-0.5 ${className}`}>
      {keys.map((k) => (
        <kbd class="inline-flex h-4 min-w-4 items-center justify-center rounded-[4px] border border-[inherit] px-[3px] font-mono text-[11px] leading-none">
          {typeof k === "string" ? <Icon name={k} size={10} /> : k.text}
        </kbd>
      ))}
    </span>
  );
}

/** One choice out of a few, as in the app's Segmented. Without `onPick` it is a picture. */
export function Segmented({ options, value, label, onPick }: { options: string[]; value: number; label?: string; onPick?: (i: number) => void }) {
  const item = (on: boolean) => `flex h-[22px] min-w-[26px] items-center justify-center rounded-md px-1.5 text-xs whitespace-nowrap sm:px-2 ${on ? "bg-background text-foreground shadow-[0_1px_2px_rgba(0,0,0,.4)]" : "text-muted-foreground"}`;
  return (
    <div role={onPick && "group"} aria-label={label} class="flex w-fit max-w-full rounded-[10px] bg-muted p-0.5">
      {options.map((name, i) =>
        onPick ? (
          <button type="button" aria-pressed={i === value} onClick={() => onPick(i)} class={`${item(i === value)} hover:text-foreground ${pressable}`}>
            {name}
          </button>
        ) : (
          <span class={item(i === value)}>{name}</span>
        ),
      )}
    </div>
  );
}

/** A square icon button of the title bar. */
function BarIcon({ name, on, children }: { name: IconName; on?: boolean; children?: ComponentChildren }) {
  return (
    <span class={`relative flex h-7 min-w-7 items-center justify-center gap-1 rounded-md ${on ? "bg-accent px-1.5 text-foreground" : "text-muted-foreground"}`}>
      <Icon name={name} />
      {children}
    </span>
  );
}

/** The title bar's right side. `waiting` is the count on the inbox. */
export function BarIcons({ waiting = 0, inboxOpen = false }: { waiting?: number; inboxOpen?: boolean }) {
  return (
    <div class="flex items-center gap-2 justify-self-end pr-2">
      <span class="hidden gap-2 sm:flex">
        <BarIcon name="gauge" />
        <BarIcon name="appWindow" />
        <BarIcon name="squareTerminal" />
        <BarIcon name="globe" />
      </span>
      <BarIcon name="inbox" on={inboxOpen}>
        {waiting > 0 && <span class="font-mono text-xs text-permission">{waiting}</span>}
      </BarIcon>
      <BarIcon name="bell">
        <i class="absolute top-1 right-1 size-[7px] rounded-full border-2 border-background bg-permission" />
      </BarIcon>
    </div>
  );
}

/** The window: title bar and body. */
export function AppWindow({ title, waiting, children, class: className = "" }: { title: string; waiting?: number; children: ComponentChildren; class?: string }) {
  return (
    <div class={`overflow-hidden rounded-xl border bg-background text-left text-[13px] ${className}`}>
      <div class="grid h-11 grid-cols-[minmax(max-content,1fr)_minmax(0,40%)_minmax(max-content,1fr)] items-center gap-2 border-b">
        <div class="relative flex items-center gap-2 pl-[84px]">
          <span class="absolute left-[13px] flex gap-2">
            <i class="size-3 rounded-full bg-[#ff5f57]" />
            <i class="size-3 rounded-full bg-[#febc2e]" />
            <i class="size-3 rounded-full bg-[#28c840]" />
          </span>
          <BarIcon name="panelLeft" />
          <span class="hidden items-center gap-2 font-medium sm:flex">
            <PlyfoldMark />
            Plyfold
          </span>
        </div>
        <span class="max-w-full truncate justify-self-center font-medium">{title}</span>
        <BarIcons waiting={waiting} />
      </div>
      {children}
    </div>
  );
}

// ---- Sidebar ----

export interface SidebarSession {
  agent: AgentKey;
  title: string;
  profile: string;
  status: Status;
  age: string;
  /** Focused, or open in another pane. */
  open?: "focused" | "open";
}

export function Sidebar({ m, groups }: { m: DemoText; groups: { name: string; sessions: SidebarSession[] }[] }) {
  const word: Record<Status, string> = { working: m.working, awaiting: m.waiting, stalled: m.stalled, idle: "" };
  const color: Record<Status, string> = { working: "text-working", awaiting: "text-permission", stalled: "text-stalled", idle: "" };
  const item = "flex h-7 items-center gap-2 rounded-lg px-2 text-muted-foreground";
  return (
    <div class="hidden min-h-0 flex-col border-r bg-card lg:flex">
      <div class="flex flex-col p-2">
        <div class={item}>
          <Icon name="search" />
          <span class="grow">{m.search}</span>
          <Keys keys={["command", { text: "K" }]} />
        </div>
        <div class={item}>
          <Icon name="history" />
          <span class="grow truncate">{m.history}</span>
          <Icon name="listFilter" />
        </div>
      </div>
      <div class="flex min-h-0 grow flex-col overflow-hidden px-2">
        {groups.map((g) => (
          <>
            <div class="mt-1 flex h-7 shrink-0 items-center text-xs text-muted-foreground">
              <span class="flex min-w-0 grow items-center gap-1 pl-1">
                <Icon name="chevronDown" size={14} />
                <span class="truncate">{g.name}</span>
              </span>
              <span class="pr-2 pl-1 font-mono">{g.sessions.length}</span>
            </div>
            {g.sessions.map((s) => (
              <div class={`mb-1 flex shrink-0 flex-col gap-1 rounded-lg p-2 ${s.open === "focused" ? "bg-accent" : s.open ? "bg-accent/45" : ""}`}>
                <span class="flex min-w-0 items-center gap-2">
                  <Logo agent={s.agent} />
                  <span class="min-w-0 grow truncate">{s.title}</span>
                  <StatusIcon status={s.status} size={12} />
                </span>
                <span class="flex min-w-0 items-center gap-2 pl-[22px] text-xs text-muted-foreground">
                  {word[s.status] && <span class={`shrink-0 ${color[s.status]}`}>{word[s.status]}</span>}
                  <span class="min-w-0 truncate">{s.profile}</span>
                  <span class="ml-auto shrink-0 font-mono">{s.age}</span>
                </span>
              </div>
            ))}
          </>
        ))}
      </div>
      <div class="flex flex-col border-t p-2">
        <div class={item}>
          <Icon name="keyRound" />
          {m.profiles}
        </div>
        <div class={item}>
          <Icon name="settings" />
          <span class="grow">{m.settings}</span>
          <Keys keys={["command", { text: "," }]} />
        </div>
      </div>
    </div>
  );
}

// ---- Panes ----

/** A pane's tab strip with one open tab. `actions` are a session's: diff, comparison, side panel, menu. */
export function PaneTabs({ title, agent, status, focused, actions }: { title: string; agent?: AgentKey; status?: Status; focused?: boolean; actions?: ComponentChildren }) {
  return (
    <div class={`pane-tab-strip ${focused ? "bg-[color-mix(in_srgb,var(--accent)_45%,var(--card))]" : ""}`}>
      <div class="pane-tab">
        <span class="pane-tab-label max-w-40">
          {agent && <Logo agent={agent} />}
          {status && <StatusIcon status={status} />}
          <span class="truncate">{title}</span>
        </span>
        <span class="pane-tab-close">
          <Icon name="x" size={12} />
        </span>
      </div>
      <span class="pane-tab-close">
        <Icon name="plus" size={14} />
      </span>
      <span class="flex w-5 shrink-0 items-center justify-center text-muted-foreground">
        <Icon name="chevronDown" size={12} />
      </span>
      {actions && <div class="ml-auto hidden shrink-0 items-center gap-0.5 border-l px-1 sm:flex">{actions}</div>}
    </div>
  );
}

export function PaneAction({ icon, size = 14, on, children }: { icon: IconName; size?: number; on?: boolean; children?: ComponentChildren }) {
  return (
    <span class={`flex h-6 min-w-6 shrink-0 items-center justify-center gap-1 rounded-md px-1.5 font-mono text-xs ${on ? "bg-accent text-foreground" : "text-muted-foreground"}`}>
      <Icon name={icon} size={size} />
      {children}
    </span>
  );
}

/** The row over the input (model, mode, context) and the input. */
export function Composer({ m, agent, working, context }: { m: DemoText; agent: AgentKey; working: boolean; context: number }) {
  return (
    <div class="flex shrink-0 flex-col gap-1 px-3 pb-3">
      <div class="flex min-w-0 items-center gap-0.5 text-xs">
        <span class="flex h-6 min-w-0 items-center gap-1.5 rounded-md px-1.5">
          {agent === "claude" && (
            <>
              <Logo agent={agent} size={12} />
              <span class="truncate font-semibold">Opus 5.5</span>
            </>
          )}
          <span class="text-muted-foreground">High</span>
          <Icon name="chevronsUpDown" size={12} class="text-muted-foreground" />
        </span>
        <span class="flex h-6 shrink-0 items-center gap-1.5 rounded-md border px-1.5">
          <Icon name={agent === "claude" ? "hand" : "repeat"} size={12} class="text-muted-foreground" />
          {agent === "claude" ? m.modeDefault : m.modeAuto}
        </span>
        <span class="ml-auto flex h-6 shrink-0 items-center gap-1.5 px-1.5 font-mono text-muted-foreground">
          <span class="h-1 w-10 overflow-hidden rounded-sm bg-muted">
            <i class="block h-full bg-foreground" style={{ width: `${context}%` }} />
          </span>
          <span class="font-sans">{m.context}</span>
          {context}%
        </span>
      </div>
      <div class="nested-surface-1.5 flex items-center gap-1.5 border border-input bg-card">
        <span class="flex size-7 shrink-0 items-center justify-center text-muted-foreground">
          <Icon name="plus" />
        </span>
        <span class="min-w-0 grow truncate leading-5 text-muted-foreground">{working ? m.followUp : m.message}</span>
        <span class={`flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground ${working ? "" : "opacity-40"}`}>
          {working ? <i class="size-2.5 rounded-[2px] bg-primary-foreground" /> : <Icon name="arrowUp" size={14} />}
        </span>
      </div>
    </div>
  );
}

/** A folded group of tool calls in the conversation. */
export function ToolGroup({ summary, running, added, aside }: { summary: string; running?: boolean; added?: number; aside?: string }) {
  return (
    <div class="flex items-center gap-2 rounded-[10px] border bg-card px-2.5 py-2 text-xs">
      <Icon name="chevronRight" size={14} class="text-muted-foreground" />
      <span class={`min-w-0 truncate ${running ? "shimmer [--shimmer-surface:var(--card)]" : "text-muted-foreground"}`}>{summary}</span>
      {added && <span class="shrink-0 font-mono text-working">+{added}</span>}
      {aside && <span class="ml-auto shrink-0 text-working">{aside}</span>}
    </div>
  );
}

/** A profile's chip on a workflow's rows; narrow cards keep the logo only. */
export function ProfileChip({ agent }: { agent: AgentKey }) {
  return (
    <span class="flex shrink-0 items-center gap-1.5 rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
      <Logo agent={agent} size={12} />
      <span class="hidden max-w-28 truncate @xs:inline">{profileOf[agent]}</span>
    </span>
  );
}

export function Changes({ added, removed, files }: { added: number; removed: number; files?: string }) {
  return (
    <span class="font-mono text-xs">
      <span class="text-working">+{added}</span> <span class="text-error">−{removed}</span>
      {files && <span class="text-muted-foreground"> {files}</span>}
    </span>
  );
}

/** Lines of a patch, colored as the app does. */
export function Patch({ lines }: { lines: string[] }) {
  return (
    <pre class="m-0 overflow-x-auto font-mono text-xs leading-5">
      {lines.map((line) => (
        <div class={`px-1 whitespace-pre ${line.startsWith("+") ? "bg-working/10 text-working" : line.startsWith("-") ? "bg-error/10 text-error" : ""}`}>{line}</div>
      ))}
    </pre>
  );
}

/** "Candidate 1 (claude-work)", as the app names a run. */
export const candidateName = (m: DemoText, n: number, agent: AgentKey) => fill(m.candidateName, { n, p: profileOf[agent] });
