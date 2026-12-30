// Plyfold's own window, rebuilt from its source for the live demos. Structure, classes and icons follow
// apps/desktop/src/components in the Plyfold repo (v0.33: Rail, Sidebar, ViewTabs, StatusBar, pane/*); React and Radix parts became plain HTML.
import type { ComponentChildren } from "preact";
import { Icon, PlyfoldMark, type IconName } from "./icons.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import claudeLogo from "../assets/agents/claude.svg";
import codexLogo from "../assets/agents/codex.svg";
import opencodeLogo from "../assets/agents/opencode.svg";

export type AgentKey = "claude" | "codex" | "opencode";
/** The app's built-in themes (styles/app-themes.css). */
export type AppTheme = "dark" | "black" | "midnight" | "espresso" | "neon" | "retro" | "lagoon" | "light" | "paper" | "bubblegum" | "citrus";
const logos: Record<AgentKey, string> = { claude: claudeLogo, codex: codexLogo, opencode: opencodeLogo };
/** The profile each agent runs under in the examples. An agent's own profile goes by the agent's name. */
export const profileOf: Record<AgentKey, string> = { claude: "claude-work", codex: "Codex", opencode: "OpenCode" };

export function Logo({ agent, size = 14 }: { agent: AgentKey; size?: number }) {
  return <img src={logos[agent]} alt="" width={size} height={size} class={`shrink-0 object-contain ${agent === "opencode" ? "logo-for-dark" : ""}`} style={{ width: size, height: size }} />;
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

/** `awaiting` is a permission, `asking` a question. */
export type Status = "working" | "awaiting" | "asking" | "stalled" | "idle";
const statusIcon: Record<Exclude<Status, "working">, [IconName, string]> = {
  awaiting: ["shield", "text-permission"],
  asking: ["circleQuestion", "text-permission"],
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
    <div role={onPick && "group"} aria-label={label} class="flex w-fit max-w-full flex-wrap rounded-[10px] bg-muted p-0.5">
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

// ---- The window's frame. Its parts follow the window's own width, not the screen's ----

/** The title bar: the window's buttons, the view tabs, a terminal and a browser. */
export function TitleBar({ children }: { children: ComponentChildren }) {
  const icon = (name: IconName) => (
    <span class="flex size-7 items-center justify-center">
      <Icon name={name} />
    </span>
  );
  return (
    <div class="@container shrink-0 border-b">
      <div class="grid h-10 grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-2">
        <div class="relative flex items-center gap-2 pl-[84px]">
          <span class="absolute left-[13px] flex gap-2">
            <i class="size-3 rounded-full bg-[#ff5f57]" />
            <i class="size-3 rounded-full bg-[#febc2e]" />
            <i class="size-3 rounded-full bg-[#28c840]" />
          </span>
          <span class="flex text-muted-foreground">{icon("panelLeft")}</span>
          <span class="hidden items-center gap-1.5 font-medium whitespace-nowrap @[40rem]:flex">
            <PlyfoldMark />
            Plyfold
          </span>
        </div>
        <div class="flex h-full min-w-0 items-center gap-1 overflow-hidden pl-2 @[40rem]:pr-10">
          {children}
          <span class="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
            <Icon name="plus" size={14} />
          </span>
          <span class="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
            <Icon name="chevronDown" size={14} />
          </span>
        </div>
        <div class="flex items-center gap-1 pr-2 text-muted-foreground">
          {icon("squareTerminal")}
          {icon("globe")}
        </div>
      </div>
    </div>
  );
}

/** A view's tab in the title bar: a set of panes shown together. */
export function ViewTab({ current, class: className = "", children }: { current?: boolean; class?: string; children: ComponentChildren }) {
  return (
    <div class={`h-7 max-w-72 min-w-28 shrink items-center rounded-md border text-xs ${className || "flex"} ${current ? "bg-accent text-foreground" : "border-transparent text-muted-foreground"}`}>
      <span class="flex h-full min-w-0 grow items-center gap-1.5 pl-2">{children}</span>
      <span class={`mx-0.5 flex size-6 shrink-0 items-center justify-center ${current ? "" : "opacity-0"}`}>
        <Icon name="x" size={12} />
      </span>
    </div>
  );
}

/** The icons down the left edge: Home, search, history, repositories, Plyfold Remote, extensions. Home is where the panes are. */
export function Rail({ class: className = "" }: { class?: string }) {
  const item = (name: IconName, on = false) => (
    <span class={`flex size-8 shrink-0 items-center justify-center rounded-lg ${on ? "bg-accent text-foreground" : "text-muted-foreground"}`}>
      <Icon name={name} />
    </span>
  );
  return (
    <div class={`w-11 shrink-0 flex-col items-center gap-1 border-r bg-card py-1.5 ${className || "flex"}`}>
      {item("house", true)}
      {item("search")}
      {item("history")}
      {item("folderGit2")}
      {item("monitorSmartphone")}
      {item("puzzle")}
      <span class="grow" />
      {item("trash")}
      {item("keyRound")}
      {item("settings")}
    </div>
  );
}

/** The bar along the bottom: how much of each plan is used (example numbers), the inbox and the notifications. */
export function StatusBar({ m, agents = [], waiting = 0, inboxOpen }: { m: DemoText; agents?: string[]; waiting?: number; inboxOpen?: boolean }) {
  // Only plans whose CLI reports its limits
  const plans = [
    { agent: "claude" as const, hours: 42, week: 18 },
    { agent: "codex" as const, hours: 27, week: 11 },
  ].filter((plan) => agents.includes(plan.agent));
  return (
    <div class="@container flex h-7 shrink-0 items-center gap-1 border-t bg-card px-4 text-xs text-muted-foreground">
      <span class="flex h-5 min-w-0 items-center gap-2.5 overflow-hidden px-1.5 whitespace-nowrap">
        {plans.length === 0 ? <Icon name="gauge" size={14} /> : <span>{m.win.used}</span>}
        {plans.map((plan) => (
          <span key={plan.agent} class="flex items-center gap-1">
            <Logo agent={plan.agent} size={12} />
            <span>
              5h <span class="font-mono text-foreground">{plan.hours}%</span>
            </span>
            <span class="hidden @[26rem]:inline">
              {m.win.week} <span class="font-mono text-foreground">{plan.week}%</span>
            </span>
          </span>
        ))}
      </span>
      <span class="grow" />
      <span class={`flex h-5 min-w-6 shrink-0 items-center justify-center gap-1 rounded-md px-1.5 ${inboxOpen ? "bg-accent text-foreground" : ""}`}>
        <Icon name="inbox" size={14} />
        {waiting > 0 && <span class="font-mono text-permission">{waiting}</span>}
      </span>
      <span class="flex h-5 w-6 shrink-0 items-center justify-center">
        <Icon name="bell" size={14} />
      </span>
    </div>
  );
}

/** The window: title bar with its view tabs, icon rail, body and status bar. */
export function AppWindow({ m, tabs, agents, waiting, theme, children, class: className = "" }: { m: DemoText; tabs: ComponentChildren; agents?: AgentKey[]; waiting?: number; theme?: AppTheme; children: ComponentChildren; class?: string }) {
  return (
    <div data-app-theme={theme} class={`overflow-hidden rounded-xl border bg-background text-left text-[13px] text-foreground ${className}`}>
      <TitleBar>{tabs}</TitleBar>
      <div class="flex">
        <Rail class="hidden sm:flex" />
        <div class="min-w-0 grow">{children}</div>
      </div>
      <StatusBar m={m} agents={agents} waiting={waiting} />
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
  const word: Record<Status, string> = { working: m.working, awaiting: m.waiting, asking: m.phone.awaitingAnswer, stalled: m.stalled, idle: "" };
  const color: Record<Status, string> = { working: "text-working", awaiting: "text-permission", asking: "text-permission", stalled: "text-stalled", idle: "" };
  return (
    <div class="hidden min-h-0 flex-col border-r bg-card lg:flex">
      <div class="flex h-9 shrink-0 items-center gap-1 pr-2 pl-4 text-xs text-muted-foreground">
        <span class="grow">{m.win.sessions}</span>
        <span class="flex size-7 items-center justify-center">
          <Icon name="listFilter" />
        </span>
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
    </div>
  );
}

// ---- Panes ----

/** A pane's tab strip with one open tab. `icon` stands for what is no session. `actions` are a session's: diff, comparison, side panel, menu. */
export function PaneTabs({ title, agent, icon, status, focused, actions }: { title: string; agent?: AgentKey; icon?: IconName; status?: Status; focused?: boolean; actions?: ComponentChildren }) {
  return (
    <div class={`pane-tab-strip ${focused ? "bg-[color-mix(in_srgb,var(--accent)_45%,var(--card))]" : ""}`}>
      <div class="pane-tab">
        <span class="pane-tab-label max-w-40">
          {agent && <Logo agent={agent} />}
          {icon && <Icon name={icon} size={14} class="text-muted-foreground" />}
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

/** The message box, with the mode, context and model inside its frame. Its pane needs `@container`. `quote` is what is being replied to; `children` replace the hint. */
export function Composer({ m, agent, working = false, context, hint, quote, children }: { m: DemoText; agent: AgentKey | "antigravity"; working?: boolean; context: number; hint?: string; quote?: string; children?: ComponentChildren }) {
  return (
    <div class="shrink-0 px-3 pb-1.5">
      <div class="nested-surface-1.5 flex flex-col gap-1 border border-input bg-card">
        {quote && (
          <span class="m-0.5 flex items-start gap-2 rounded-md bg-muted px-2.5 py-1.5">
            <Icon name="reply" size={14} class="mt-0.5 text-muted-foreground" />
            <span class="line-clamp-3 grow text-xs leading-relaxed text-muted-foreground">{quote}</span>
            <span class="flex size-5 shrink-0 items-center justify-center text-muted-foreground">
              <Icon name="x" size={12} />
            </span>
          </span>
        )}
        {children ? <span class="px-1.5 pt-0.5 text-sm leading-7">{children}</span> : <span class="truncate px-1.5 pt-0.5 text-sm leading-7 text-muted-foreground">{hint ?? (working ? m.followUp : m.message)}</span>}
        <div class="flex min-w-0 items-center gap-1 text-xs">
          <span class="flex size-7 shrink-0 items-center justify-center text-muted-foreground">
            <Icon name="plus" />
          </span>
          <span class="flex h-7 min-w-0 items-center gap-1 px-1.5 text-muted-foreground">
            <Icon name={agent === "codex" ? "repeat" : "hand"} size={14} />
            <span class="truncate">{agent === "codex" ? m.modeAuto : m.modeDefault}</span>
          </span>
          <span class="grow" />
          <span class="flex h-7 shrink-0 items-center gap-1.5 px-1.5 font-mono text-muted-foreground">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke-width="2.5" class="shrink-0 -rotate-90">
              <circle cx="8" cy="8" r="6" class="stroke-foreground/20" />
              <circle cx="8" cy="8" r="6" class="stroke-foreground" pathLength={100} stroke-dasharray={`${context} 100`} />
            </svg>
            <span class="hidden @[22rem]:inline">{context}%</span>
          </span>
          {(agent === "claude" || agent === "codex") && (
            <span class="flex h-7 shrink-0 items-center gap-1.5 px-1.5">
              {agent === "claude" && (
                <span class="flex items-center gap-1">
                  <Logo agent={agent} size={12} />
                  <span class="font-semibold">Opus 5.5</span>
                </span>
              )}
              <span class={`text-muted-foreground ${agent === "claude" ? "hidden @[26rem]:inline" : ""}`}>High</span>
              <Icon name="chevronsUpDown" size={12} class="text-muted-foreground" />
            </span>
          )}
          <span class={`flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground ${working || children ? "" : "opacity-40"}`}>
            {working ? <i class="size-3 rounded-[2px] bg-primary-foreground" /> : <Icon name="arrowUp" size={14} />}
          </span>
        </div>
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

/** A profile's chip on a workflow's rows; narrow cards keep the logo only. `bare`, on the map of a plan, is the logo and the name. */
export function ProfileChip({ agent, bare }: { agent: AgentKey; bare?: boolean }) {
  if (bare) {
    return (
      <span class="flex min-w-0 items-center gap-1.5 text-muted-foreground">
        <Logo agent={agent} size={12} />
        <span class="max-w-28 truncate">{profileOf[agent]}</span>
      </span>
    );
  }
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
