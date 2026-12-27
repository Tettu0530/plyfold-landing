// Plyfold on a phone (v0.30), as pictures without state, and the computer's side of pairing (v0.31). Structure, classes and
// icons follow apps/desktop/src/remote and components/RemoteSettings.tsx in the Plyfold repo. The phone is always laid
// out at `width`: scale it with a transform. PhoneFrame draws the hardware around it, and the clock in the space kept at
// the top.
import type { ComponentChildren } from "preact";
import { Logo, pressable, StatusIcon, type AppTheme, type Status } from "./app.tsx";
import { Icon, type IconName } from "./icons.tsx";
import { RacerLogo, type Racer } from "./play.tsx";
import { Stat, testCommand, Tool, ToolStatus, typed } from "./window.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import { raceCode } from "../lib/playCode.ts";

export type PhoneScreen = "waiting" | "talk" | "sessions" | "changes";

/** The screen of a current 6.3-inch phone, in points, with the space it keeps free above the app. */
const SCREEN = { width: 402, height: 874, top: 62 };
/** The whole phone with its edge, for laying it out: scale it with a transform. */
export const PHONE = { width: 434, height: 906 };

const FILE = "src/cache.ts";
/** The agent that asks, and whose conversation is shown. */
const AGENT: Racer = "codex";
const code = raceCode[AGENT];
const count = (mark: string) => code.filter((line) => line.startsWith(mark)).length;
/** When the tests end and the answer is written. */
const ANSWER = 0.7;

export function PlyfoldPhone({
  m,
  screen,
  part = 0,
  theme,
  width = SCREEN.width,
  height = SCREEN.height,
  top = SCREEN.top,
  bottom = 34,
  onAllow,
  onRefuse,
  class: className = "",
}: {
  m: DemoText;
  screen: PhoneScreen;
  /** "talk" only: from just allowed (0), through the tests, to the end of the turn (1). */
  part?: number;
  /** One of the app's themes, for this phone only. */
  theme?: AppTheme;
  width?: number;
  height?: number;
  /** Kept free for the phone's own clock and home indicator. */
  top?: number;
  bottom?: number;
  /** With either of these, the permission's two buttons in "waiting" are real ones. Nothing else ever is. */
  onAllow?: () => void;
  onRefuse?: () => void;
  class?: string;
}) {
  const live = screen === "waiting" && !!(onAllow || onRefuse);
  return (
    <div
      {...(live ? {} : { "aria-hidden": "true" as const, inert: true })}
      data-app-theme={theme}
      class={`flex shrink-0 flex-col overflow-hidden bg-card text-left text-sm text-foreground select-none ${className}`}
      // The app starts 16px below the clock, under the edge iOS blurs
      style={{ width: `${width}px`, height: `${height}px`, paddingTop: `${top + 16}px` }}
    >
      {screen === "waiting" && <Waiting m={m} bottom={bottom} live={live} onAllow={onAllow} onRefuse={onRefuse} />}
      {screen === "sessions" && <SessionList m={m} bottom={bottom} />}
      {screen === "talk" && <Talk m={m} part={part} bottom={bottom} />}
      {screen === "changes" && <ChangesView m={m} />}
    </div>
  );
}

/** A phone around a screen, with what the phone itself draws: the clock, the levels and the home indicator. Drawn here, to
 * the proportions of a real one: a 402 x 874 screen with corners of 62, a 16 edge (6 of metal, 10 of black), and the
 * clock and the levels level with the middle of the island. */
export function PhoneFrame({ children, class: className = "" }: { children: ComponentChildren; class?: string }) {
  const key = "absolute w-[3px] bg-secondary";
  const line = "absolute h-[5px] w-[6px] bg-background/45";
  return (
    <div class={`relative shrink-0 rounded-[78px] bg-secondary p-4 ring-1 ring-foreground/25 ring-inset ${className}`} style={{ width: `${PHONE.width}px`, height: `${PHONE.height}px` }}>
      {/* The keys: action, volume, side */}
      <i aria-hidden="true" class={`${key} top-[158px] -left-[3px] h-[34px] rounded-l-[2px]`} />
      <i aria-hidden="true" class={`${key} top-[219px] -left-[3px] h-16 rounded-l-[2px]`} />
      <i aria-hidden="true" class={`${key} top-[298px] -left-[3px] h-16 rounded-l-[2px]`} />
      <i aria-hidden="true" class={`${key} top-[260px] -right-[3px] h-[101px] rounded-r-[2px]`} />
      {/* The breaks in the metal for the antennas */}
      <i aria-hidden="true" class={`${line} top-[92px] left-0`} />
      <i aria-hidden="true" class={`${line} top-[92px] right-0`} />
      <i aria-hidden="true" class={`${line} bottom-[92px] left-0`} />
      <i aria-hidden="true" class={`${line} right-0 bottom-[92px]`} />
      <i aria-hidden="true" class="absolute inset-[6px] rounded-[72px] bg-black" />
      <div class="relative overflow-hidden rounded-[62px]">
        <div aria-hidden="true" class="absolute inset-x-0 top-[14px] z-10 flex h-[37px] items-center">
          <span class="flex grow basis-0 justify-center pr-1 pl-3.5 text-[17px] leading-none font-semibold">9:41</span>
          <i class="h-full w-[125px] shrink-0 rounded-full bg-black" />
          <span class="flex grow basis-0 items-center justify-center gap-[7px] pr-3.5 pl-1">
            <Levels />
          </span>
        </div>
        {children}
        <i aria-hidden="true" class="absolute bottom-2 left-1/2 z-10 h-[5px] w-[139px] -translate-x-1/2 rounded-full bg-foreground/80" />
      </div>
    </div>
  );
}

/** Signal, Wi-Fi and battery, all full. */
function Levels() {
  return (
    <>
      <svg viewBox="0 0 19 12" width="19" height="12" fill="currentColor">
        <rect x="0" y="8" width="3.2" height="4" rx="1" />
        <rect x="5.2" y="5.6" width="3.2" height="6.4" rx="1" />
        <rect x="10.4" y="3" width="3.2" height="9" rx="1" />
        <rect x="15.6" y="0" width="3.2" height="12" rx="1" />
      </svg>
      <svg viewBox="0 0 17 12" width="17" height="12" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M1.1 4.4a10.6 10.6 0 0 1 14.8 0" />
        <path d="M3.9 7.3a6.6 6.6 0 0 1 9.2 0" />
        <path d="M8.5 12 6.2 9.6a3.3 3.3 0 0 1 4.6 0Z" fill="currentColor" stroke="none" />
      </svg>
      <svg viewBox="0 0 27 13" width="27" height="13" fill="none">
        <rect x="0.5" y="0.5" width="24" height="12" rx="3.8" stroke="currentColor" stroke-opacity="0.4" />
        <rect x="2" y="2" width="21" height="9" rx="2.5" fill="currentColor" />
        <path d="M26 4.5v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" fill-opacity="0.45" />
      </svg>
    </>
  );
}

// ---- Parts of every screen ----

function IconSpot({ name, size = 16, class: className = "size-10" }: { name: IconName; size?: number; class?: string }) {
  return (
    <span class={`grid shrink-0 place-items-center text-muted-foreground ${className}`}>
      <Icon name={name} size={size} />
    </span>
  );
}

function HomeBar({ title }: { title: string }) {
  return (
    <div aria-hidden="true" class="flex h-11 shrink-0 items-center gap-1 pr-1 pl-4 text-muted-foreground">
      <span class="min-w-0 grow truncate text-xs">{title}</span>
      <IconSpot name="plus" />
    </div>
  );
}

function PageBar({ title, icon, children }: { title: string; icon?: ComponentChildren; children?: ComponentChildren }) {
  return (
    <div class="flex h-11 shrink-0 items-center gap-1 border-b bg-card pr-1 pl-1">
      <IconSpot name="chevronLeft" />
      {icon}
      <span class={`min-w-0 grow truncate ${icon ? "pl-1" : ""}`}>{title}</span>
      {children}
    </div>
  );
}

function Tabs({ m, on, bottom }: { m: DemoText; on: "waiting" | "sessions"; bottom: number }) {
  const tabs: { id: string; icon: IconName; label: string; count?: number }[] = [
    { id: "waiting", icon: "inbox", label: m.needsYou, count: 2 },
    { id: "sessions", icon: "messagesSquare", label: m.win.sessions },
    { id: "settings", icon: "settings", label: m.settings },
  ];
  return (
    <div aria-hidden="true" class="flex shrink-0 gap-1 border-t px-2 pt-1" style={{ paddingBottom: `${bottom + 4}px` }}>
      {tabs.map((tab) => (
        <span key={tab.id} class={`flex h-11 min-w-0 grow basis-0 flex-col items-center justify-center gap-0.5 rounded-lg text-xs ${tab.id === on ? "bg-accent text-foreground" : "text-muted-foreground"}`}>
          <Icon name={tab.icon} />
          <span class="flex max-w-full gap-1">
            <span class="truncate">{tab.label}</span>
            {tab.count && <span class="font-mono text-permission">{tab.count}</span>}
          </span>
        </span>
      ))}
    </div>
  );
}

function Row({ m, agent, title, status, profile, repo, age }: { m: DemoText; agent: Racer; title: string; status: Status; profile: string; repo?: string; age: string }) {
  const word: Record<Status, string> = { working: m.working, awaiting: m.waiting, asking: m.phone.awaitingAnswer, stalled: m.stalled, idle: "" };
  const color = status === "working" ? "text-working" : status === "stalled" ? "text-stalled" : "text-permission";
  return (
    <div class="mb-1 flex flex-col gap-1 rounded-lg p-2">
      <span class="flex min-w-0 items-center gap-2">
        <RacerLogo agent={agent} size={14} />
        <span class="min-w-0 grow truncate">{title}</span>
        <StatusIcon status={status} size={12} />
      </span>
      <span class="flex min-w-0 items-center gap-2 pl-[22px] text-xs text-muted-foreground">
        {word[status] && <span class={`shrink-0 ${color}`}>{word[status]}</span>}
        <span class="min-w-0 truncate">{profile}</span>
        {repo && <span class="min-w-0 truncate">{repo}</span>}
        <span class="ml-auto shrink-0 font-mono">{age}</span>
      </span>
    </div>
  );
}

// ---- What waits for the person ----

function From({ agent, title, status }: { agent: Racer; title: string; status: Status }) {
  return (
    <div aria-hidden="true" class="flex min-h-9 min-w-0 items-center gap-2 px-2 text-xs text-muted-foreground">
      <StatusIcon status={status} size={12} />
      <RacerLogo agent={agent} size={12} />
      <span class="min-w-0 grow truncate">{title}</span>
      <Icon name="chevronRight" size={14} />
    </div>
  );
}

const answer = "inline-flex h-10 min-w-24 items-center justify-center rounded-lg px-4 text-xs font-medium whitespace-nowrap";

function Waiting({ m, bottom, live, onAllow, onRefuse }: { m: DemoText; bottom: number; live: boolean; onAllow?: () => void; onRefuse?: () => void }) {
  const allow = `${answer} bg-primary text-primary-foreground`;
  const refuse = `${answer} border border-input`;
  return (
    <>
      <HomeBar title={m.needsYou} />
      <div class="flex min-h-0 grow flex-col gap-3 overflow-hidden px-2">
        <div class="flex shrink-0 flex-col gap-1">
          <From agent={AGENT} title={m.title} status="awaiting" />
          <div role={live ? "group" : undefined} aria-label={live ? m.waiting : undefined} class="nested-surface-3 flex flex-col gap-2.5 border border-permission/35 bg-card">
            <div class="flex items-start gap-2">
              <Icon name="shield" class="mt-0.5 text-permission" />
              <span class="min-w-0 font-medium">{m.win.runTests}</span>
            </div>
            <code class="rounded-lg bg-background px-2.5 py-1.5 font-mono text-xs leading-relaxed">{testCommand}</code>
            <div class="flex flex-wrap items-center gap-1.5">
              {live ? (
                <>
                  <button type="button" onClick={onAllow} class={`${allow} ${pressable}`}>
                    {m.allow}
                  </button>
                  <button type="button" onClick={onRefuse} class={`${refuse} hover:bg-accent ${pressable}`}>
                    {m.phone.denyEnd}
                  </button>
                </>
              ) : (
                <>
                  <span class={allow}>{m.allow}</span>
                  <span class={refuse}>{m.phone.denyEnd}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div aria-hidden="true" class="flex shrink-0 flex-col gap-1">
          <From agent="codex" title={m.stalledTitle} status="asking" />
          <div class="nested-surface-3 flex flex-col gap-3 border bg-card">
            <div class="flex items-start gap-2">
              <Icon name="questionMessage" class="mt-0.5 text-muted-foreground" />
              <span class="min-w-0 font-medium">{m.phone.question}</span>
            </div>
            <div class="flex flex-col gap-1.5">
              <span class="font-medium">{m.phone.field}</span>
              {m.phone.options.map((option, i) => (
                <span key={option} class={`flex min-h-11 items-center gap-2 rounded-md border px-2.5 ${i === 0 ? "border-foreground/40 bg-muted" : "border-input"}`}>
                  <Icon name="check" size={12} class={i === 0 ? "" : "invisible"} />
                  {option}
                </span>
              ))}
            </div>
            <div class="flex flex-wrap gap-2">
              <span class="flex h-11 items-center gap-1.5 rounded-md bg-primary px-2.5 text-primary-foreground">
                <Icon name="check" size={14} />
                {m.phone.send}
              </span>
              <span class="flex h-11 items-center px-2.5 text-muted-foreground">{m.phone.skip}</span>
            </div>
          </div>
        </div>
        <div aria-hidden="true" class="shrink-0">
          <div class="flex h-7 items-center px-2 text-xs text-muted-foreground">{m.working}</div>
          <Row m={m} agent="claude" title={m.title} status="working" profile="claude-work" repo="weather-board" age={m.now} />
        </div>
      </div>
      <Tabs m={m} on="waiting" bottom={bottom} />
    </>
  );
}

// ---- The sessions ----

function SessionList({ m, bottom }: { m: DemoText; bottom: number }) {
  const heading = (name: string, n: number) => (
    <div class="flex h-9 items-center gap-1.5 px-2 text-xs text-muted-foreground">
      <Icon name="chevronDown" size={12} />
      <span class="min-w-0 truncate">{name}</span>
      <span class="ml-auto font-mono">{n}</span>
    </div>
  );
  return (
    <>
      <HomeBar title={m.win.sessions} />
      <div class="min-h-0 grow overflow-hidden px-2">
        <div class="mb-1 flex h-10 items-center gap-2 rounded-lg border border-input px-2.5 text-base text-muted-foreground">
          <Icon name="search" size={14} />
          <span class="truncate">{m.phone.search}</span>
        </div>
        {heading("weather-board", 5)}
        <Row m={m} agent="codex" title={m.title} status="awaiting" profile="Codex" age={m.now} />
        <Row m={m} agent="claude" title={m.title} status="working" profile="claude-work" age={m.now} />
        <Row m={m} agent="opencode" title={m.title} status="working" profile="OpenCode" age={m.now} />
        <Row m={m} agent="antigravity" title={m.title} status="working" profile="Antigravity" age={m.now} />
        <Row m={m} agent="claude" title={m.other[0]!} status="idle" profile="claude-work" age={fill(m.minutes, { n: 26 })} />
        {heading("station-app", 2)}
        <Row m={m} agent="codex" title={m.stalledTitle} status="asking" profile="Codex" age={fill(m.minutes, { n: 3 })} />
        <Row m={m} agent="opencode" title={m.other[1]!} status="idle" profile="OpenCode" age={fill(m.minutes, { n: 48 })} />
      </div>
      <Tabs m={m} on="sessions" bottom={bottom} />
    </>
  );
}

// ---- A conversation ----

function Talk({ m, part, bottom }: { m: DemoText; part: number; bottom: number }) {
  const working = part < 1;
  const testing = part < ANSWER;
  const said = typed([m.win.passedSay], (part - ANSWER) / (1 - ANSWER))[0];
  const seconds = 291 + Math.floor(81 * Math.min(1, part));
  const elapsed = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  return (
    <>
      <PageBar
        title={m.title}
        icon={
          <>
            <RacerLogo agent={AGENT} size={14} />
            <span class="ml-1.5 flex">
              <StatusIcon status={working ? "working" : "idle"} size={12} />
            </span>
          </>
        }
      >
        <IconSpot name="diff" />
        <IconSpot name="ellipsis" />
      </PageBar>
      <div class="flex min-h-0 grow flex-col justify-end overflow-hidden bg-background">
        <div class="mb-auto flex shrink-0 flex-col gap-3 px-3 pt-4 pb-3">
          <div class="ml-auto max-w-[85%] rounded-[10px] bg-muted px-3 py-1.5 leading-relaxed">{m.prompt}</div>
          <p class="leading-relaxed">{m.win.say[1]}</p>
          <div class="overflow-hidden rounded-[10px] border bg-card">
            <div class="flex items-center gap-2 px-2.5 py-2 text-xs">
              <Icon name="chevronDown" size={14} class="text-muted-foreground" />
              <span class={`min-w-0 truncate ${testing ? "shimmer [--shimmer-surface:var(--card)]" : "text-muted-foreground"}`}>
                {fill(m.win.edited, { f: "cache.ts" })}, {m.win.ran}
              </span>
              <Counts />
              {testing && <span class="ml-auto shrink-0 text-working">{m.oneRunning}</span>}
            </div>
            <div class="border-t">
              <Tool icon="pencil" title={FILE}>
                <ToolStatus m={m} state="done" />
              </Tool>
            </div>
            <div class="border-t">
              <Tool icon="squareTerminal" title={m.win.runTests} plain>
                <ToolStatus m={m} state={testing ? "running" : "done"} />
              </Tool>
            </div>
          </div>
          {!testing && said && <p class="leading-relaxed">{said}</p>}
          <div class="flex min-h-4 items-center gap-3 text-xs text-muted-foreground">
            {working && <span class="shimmer">{testing ? m.win.runningNow : m.win.writing}</span>}
            <span class={`flex shrink-0 items-center gap-2 font-mono ${working ? "" : "ml-auto"}`}>
              {!working && (
                <>
                  <Stat icon="gauge">74 tok/s</Stat>
                  <Stat icon="arrowUp">143k</Stat>
                  <Stat icon="arrowDown">7.8k</Stat>
                </>
              )}
              <Stat icon="clock">{elapsed}</Stat>
            </span>
          </div>
        </div>
      </div>
      <div class="shrink-0 bg-background px-3" style={{ paddingBottom: `${bottom + 8}px` }}>
        <PhoneComposer m={m} working={working} />
      </div>
    </>
  );
}

function PhoneComposer({ m, working }: { m: DemoText; working: boolean }) {
  return (
    <div class="nested-surface-1.5 flex flex-col border border-input bg-card">
      <span class="truncate px-1.5 py-1 text-base leading-6 text-muted-foreground">{working ? m.followUp : m.message}</span>
      <div class="flex min-w-0 items-center gap-0.5 text-xs">
        <IconSpot name="plus" class="size-9" />
        <IconSpot name="repeat" size={14} class="h-9 px-1.5" />
        <span class="grow" />
        <span class="flex h-9 shrink-0 items-center gap-1 px-1.5 font-mono text-muted-foreground">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke-width="2.5" class="shrink-0 -rotate-90">
            <circle cx="8" cy="8" r="6" class="stroke-foreground/20" />
            <circle cx="8" cy="8" r="6" class="stroke-foreground" pathLength={100} stroke-dasharray="19 100" />
          </svg>
          19%
        </span>
        <span class="flex h-9 shrink-0 items-center gap-1 px-1.5 text-muted-foreground">
          <Logo agent="codex" size={12} />
          High
          <Icon name="chevronsUpDown" size={12} />
        </span>
        <span class={`flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground ${working ? "" : "opacity-40"}`}>
          {working ? <i class="size-3 rounded-[2px] bg-primary-foreground" /> : <Icon name="arrowUp" />}
        </span>
      </div>
    </div>
  );
}

function Counts() {
  return (
    <span class="flex shrink-0 gap-1.5 font-mono text-xs">
      <span class="text-working">+{count("+")}</span>
      <span class="text-error">−{count("-")}</span>
    </span>
  );
}

// ---- The changes ----

function ChangesView({ m }: { m: DemoText }) {
  let before = 11;
  let after = 11;
  return (
    <>
      <PageBar title={m.changes}>
        <span class="shrink-0 pr-1.5 text-xs text-muted-foreground">{fill(m.phone.fileCount, { n: 1 })}</span>
        <Counts />
        <IconSpot name="rotateCw" size={14} />
      </PageBar>
      <div class="min-h-0 grow overflow-hidden bg-background">
        <div class="flex min-h-11 items-center gap-2 border-b px-3 py-1.5 text-xs">
          <Icon name="fileText" size={14} class="text-muted-foreground" />
          <span class="flex min-w-0 grow flex-col">
            <span class="truncate font-mono">cache.ts</span>
            <span class="truncate font-mono text-muted-foreground">src</span>
          </span>
          <Counts />
          <Icon name="chevronDown" size={14} class="text-muted-foreground" />
        </div>
        <div class="border-b pt-2 font-mono text-xs leading-5">
          {code.map((line) => {
            const added = line.startsWith("+");
            const removed = line.startsWith("-");
            if (!added) before++;
            if (!removed) after++;
            return (
              <div class={`flex pr-3 ${added ? "bg-working/10" : removed ? "bg-error/10" : ""}`}>
                <span class="w-10 shrink-0 pr-1 text-right text-muted-foreground">{removed ? before : after}</span>
                <span class="w-4 shrink-0 text-center text-muted-foreground">{added ? "+" : removed ? "−" : ""}</span>
                <span class="min-h-5 min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{line.slice(1)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ---- Pairing, on the computer ----

/** Settings → Connections while a phone is being paired: the address, the code and the devices. As wide as its place;
 * under 32rem the QR code goes above the text. */
export function RemotePairing({ m, theme, class: className = "" }: { m: DemoText; theme?: AppTheme; class?: string }) {
  const p = m.phone;
  const small = "inline-flex h-7 shrink-0 items-center rounded-lg border border-input px-2.5 text-xs font-medium whitespace-nowrap";
  const hint = "text-xs leading-relaxed text-muted-foreground";
  const toggle = (on: boolean) => (
    <span class={`flex h-[18px] w-8 shrink-0 items-center rounded-full px-px ${on ? "justify-end bg-primary" : "bg-input"}`}>
      <i class={`size-4 rounded-full ${on ? "bg-primary-foreground" : "bg-foreground"}`} />
    </span>
  );
  return (
    <div aria-hidden="true" inert data-app-theme={theme} class={`@container bg-background text-left text-[13px] leading-normal text-foreground select-none ${className}`}>
      <div class="flex flex-col gap-5">
        <p class="text-base font-medium">{p.connections}</p>
        <div class="flex items-start gap-6">
          <div class="flex min-w-0 grow items-center gap-2">
            <p class="font-medium">{p.enable}</p>
            <span class="rounded-sm border px-1.5 text-xs text-muted-foreground">{p.beta}</span>
          </div>
          {toggle(true)}
        </div>
        <div class="flex flex-col items-start gap-6 @lg:flex-row">
          <QrPicture />
          <div class="flex min-w-0 flex-col gap-3">
            <p class="text-xs leading-relaxed">{p.addressHint}</p>
            <div class="flex items-center gap-1">
              <code class="min-w-0 font-mono text-xs break-all">https://my-mac.example.ts.net</code>
              <IconSpot name="copy" size={14} class="size-6" />
            </div>
            <div class="flex flex-col gap-1">
              <span class="font-mono text-base tracking-widest">204816</span>
              <p class="text-xs text-muted-foreground">{p.codeHint}</p>
            </div>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <p class="font-medium">{p.devices}</p>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="grow">{p.phoneName}</span>
            <span class="text-xs text-permission">{p.awaitingApproval}</span>
            <span class={small}>{p.approve}</span>
            <span class={small}>{p.refuse}</span>
          </div>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="grow">{p.tabletName}</span>
            <span class="text-xs text-muted-foreground">{fill(p.lastSeen, { time: fill(m.minutes, { n: 12 }) })}</span>
            <span class="flex items-center gap-2 text-xs">
              {p.operate}
              {toggle(false)}
            </span>
            <span class={small}>{p.remove}</span>
          </div>
          <p class={hint}>{p.operateHint}</p>
        </div>
      </div>
    </div>
  );
}

const QR = 25;

/** Looks like a QR code, and holds nothing: the cells are a fixed scatter, and one of the three corner marks a reader
 * needs is broken. */
function QrPicture() {
  const corner = (x: number, y: number) => (x < 8 && (y < 8 || y > QR - 9)) || (x > QR - 9 && y < 8);
  let seed = 7;
  let cells = "";
  for (let y = 0; y < QR; y++) {
    for (let x = 0; x < QR; x++) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      if (!corner(x, y) && seed / 2147483648 < 0.48) cells += `M${x} ${y}h1v1h-1z`;
    }
  }
  const mark = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg viewBox={`-3 -3 ${QR + 6} ${QR + 6}`} width="160" height="160" shape-rendering="crispEdges" class="shrink-0 rounded-md bg-white">
      <path d={cells + mark(0, 0) + mark(QR - 7, 0)} fill="#0a0a0a" />
      <path d={`M0 ${QR - 7}h7v7h-7zM1 ${QR - 6}v5h5v-5zM3 ${QR - 5}h2v1h-2zM2 ${QR - 3}h1v1h-1z`} fill="#0a0a0a" />
    </svg>
  );
}
