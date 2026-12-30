// Plyfold on a phone (v0.33), as pictures without state, and the computer's side of pairing. Structure, classes and icons
// follow apps/desktop/src/remote and components/{RemoteView,RemoteAdd}.tsx in the Plyfold repo. The phone is always laid
// out at `width`: scale it with a transform. PhoneFrame draws the hardware around it, and the clock in the space kept at
// the top.
import type { ComponentChildren } from "preact";
import { pressable, Segmented, StatusIcon, type AppTheme, type Status } from "./app.tsx";
import { Icon, type IconName } from "./icons.tsx";
import { RacerLogo, type Racer } from "./play.tsx";
import { Stat, testCommand, typed } from "./window.tsx";
import { fill, type DemoText } from "../lib/demo.ts";
import { raceCode } from "../lib/playCode.ts";

export type PhoneScreen = "waiting" | "talk" | "sessions" | "changes";

/** The screen of a current 6.3-inch phone, in points, with the space it keeps free above the app. */
const SCREEN = { width: 402, height: 874, top: 62 };
/** The whole phone with its edge, for laying it out: scale it with a transform. */
export const PHONE = { width: 434, height: 906 };

/** The agent that asks, and whose conversation is shown. */
const AGENT: Racer = "codex";
const BRANCH = "plyfold/forecasts-are-cached-7c2e";
const code = raceCode[AGENT];
const count = (mark: string) => code.filter((line) => line.startsWith(mark)).length;
/** When the tests end and the answer is written. */
const ANSWER = 0.7;
/** The phone's letters are larger than the window's (remote.css). */
const TYPE = { "--text-xs": "13px", "--text-sm": "15px", "--text-base": "17px", "--text-lg": "22px" };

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
      // The site breaks Japanese at phrases; the app does not
      class={`flex shrink-0 flex-col overflow-hidden bg-card text-left text-sm [text-wrap:wrap] [word-break:normal] text-foreground select-none ${className}`}
      // The app starts 16px below the clock, under the edge iOS blurs
      style={{ ...TYPE, width: `${width}px`, height: `${height}px`, paddingTop: `${top + 16}px` }}
    >
      {screen === "waiting" && <Waiting m={m} bottom={bottom} live={live} onAllow={onAllow} onRefuse={onRefuse} />}
      {screen === "sessions" && <SessionList m={m} bottom={bottom} />}
      {screen === "talk" && <Talk m={m} part={part} bottom={bottom} />}
      {screen === "changes" && <ChangesView m={m} bottom={bottom} />}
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

function IconSpot({ name, size = 18, class: className = "size-11" }: { name: IconName; size?: number; class?: string }) {
  return (
    <span class={`grid shrink-0 place-items-center text-muted-foreground ${className}`}>
      <Icon name={name} size={size} />
    </span>
  );
}

/** The top of a tab. */
function Title({ text, children }: { text: string; children?: ComponentChildren }) {
  return (
    <div aria-hidden="true" class="flex h-14 shrink-0 items-center gap-2 pr-1.5 pl-4">
      <span class="min-w-0 grow truncate text-lg font-semibold">{text}</span>
      {children}
    </div>
  );
}

/** The top of a screen with something behind it. */
function TopBar({ title, detail, icon, children }: { title: string; detail: ComponentChildren; icon?: ComponentChildren; children: ComponentChildren }) {
  return (
    <div class="flex h-13 shrink-0 items-center border-b bg-card pr-1 pl-1">
      <IconSpot name="chevronLeft" size={24} />
      <span class="flex min-w-0 grow flex-col">
        <span class="flex min-w-0 items-center gap-2">
          {icon}
          <span class="min-w-0 truncate font-medium">{title}</span>
        </span>
        <span class="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">{detail}</span>
      </span>
      {children}
    </div>
  );
}

function Heading({ children }: { children: ComponentChildren }) {
  return <div class="mt-1 flex h-9 items-center px-2 text-xs text-muted-foreground">{children}</div>;
}

/** Starts a session, over the end of the list. */
function NewSession() {
  return (
    <span aria-hidden="true" class="absolute right-4 bottom-4 grid size-13 place-items-center rounded-[12px] bg-primary text-primary-foreground shadow-md">
      <Icon name="plus" size={24} />
    </span>
  );
}

function Tabs({ m, on, bottom }: { m: DemoText; on: "home" | "sessions"; bottom: number }) {
  const tabs: { id: string; icon: IconName; label: string; count?: number }[] = [
    { id: "home", icon: "house", label: m.phone.home, count: 2 },
    { id: "sessions", icon: "messagesSquare", label: m.win.sessions },
    { id: "settings", icon: "settings", label: m.settings },
  ];
  return (
    <div aria-hidden="true" class="flex shrink-0 border-t px-2" style={{ paddingBottom: `${Math.max(bottom, 4)}px` }}>
      {tabs.map((tab) => (
        <span key={tab.id} class={`flex h-13 min-w-0 grow basis-0 flex-col items-center justify-center gap-1 text-[11px] leading-none ${tab.id === on ? "text-foreground" : "text-muted-foreground"}`}>
          <span class={`relative ${tab.id === on ? "[&>svg]:stroke-[2.25]" : "[&>svg]:stroke-[1.75]"}`}>
            <Icon name={tab.icon} size={22} />
            {tab.count && (
              <span class="absolute -top-1 left-4 grid h-4 min-w-4 place-items-center rounded-lg bg-permission px-1 font-mono text-[10px] font-semibold text-background">{tab.count}</span>
            )}
          </span>
          <span class="max-w-full truncate">{tab.label}</span>
        </span>
      ))}
    </div>
  );
}

function Row({ m, agent, title, status, profile, repo, age }: { m: DemoText; agent: Racer; title: string; status: Status; profile: string; repo?: string; age: string }) {
  const word: Record<Status, string> = { working: m.working, awaiting: m.waiting, asking: m.phone.awaitingAnswer, stalled: m.stalled, idle: "" };
  const color = status === "working" ? "text-working" : status === "stalled" ? "text-stalled" : "text-permission";
  return (
    <div class="flex min-h-15 flex-col justify-center gap-1 rounded-lg px-2 py-2.5">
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

// ---- Home: what waits for the person, then what works ----

function From({ agent, title, status }: { agent: Racer; title: string; status: Status }) {
  return (
    <div aria-hidden="true" class="flex min-h-10 min-w-0 items-center gap-2 px-2">
      <StatusIcon status={status} size={14} />
      <RacerLogo agent={agent} size={14} />
      <span class="min-w-0 grow truncate">{title}</span>
      <Icon name="chevronRight" class="text-muted-foreground" />
    </div>
  );
}

const answer = "inline-flex h-10 min-w-24 items-center justify-center rounded-md px-4 font-medium whitespace-nowrap";

function Waiting({ m, bottom, live, onAllow, onRefuse }: { m: DemoText; bottom: number; live: boolean; onAllow?: () => void; onRefuse?: () => void }) {
  const allow = `${answer} bg-primary text-primary-foreground`;
  const refuse = `${answer} border border-input bg-input/30`;
  return (
    <>
      <Title text={m.phone.home} />
      <div class="relative min-h-0 grow overflow-hidden px-2">
        <div aria-hidden="true">
          <Heading>{m.needsYou}</Heading>
        </div>
        <div class="flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <From agent={AGENT} title={m.title} status="awaiting" />
            <div
              role={live ? "group" : undefined}
              aria-label={live ? m.waiting : undefined}
              class="nested-surface-3 flex flex-col gap-2.5 border border-permission/35 bg-card shadow-[0_8px_24px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.06)]"
            >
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
          <div aria-hidden="true" class="flex flex-col gap-1">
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
                <span class="flex h-11 items-center gap-1.5 px-2.5 text-muted-foreground">
                  <Icon name="skipForward" size={14} />
                  {m.phone.skip}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true">
          <Heading>{m.working}</Heading>
          <Row m={m} agent="claude" title={m.title} status="working" profile="claude-work" repo="weather-board" age={m.now} />
        </div>
        <NewSession />
      </div>
      <Tabs m={m} on="home" bottom={bottom} />
    </>
  );
}

// ---- The sessions ----

function SessionList({ m, bottom }: { m: DemoText; bottom: number }) {
  const heading = (name: string, n: number) => (
    <div class="flex h-10 items-center gap-1.5 px-2 text-xs text-muted-foreground">
      <Icon name="chevronDown" size={14} />
      <span class="min-w-0 truncate">{name}</span>
      <span class="ml-auto font-mono">{n}</span>
    </div>
  );
  return (
    <>
      <Title text={m.win.sessions}>
        <IconSpot name="gauge" size={20} />
      </Title>
      <div class="relative min-h-0 grow overflow-hidden px-2">
        <div class="px-1 pb-1">
          <div class="flex h-10 items-center gap-2 rounded-lg bg-muted px-2.5 text-[16px] text-muted-foreground">
            <Icon name="search" />
            <span class="truncate">{m.phone.search}</span>
          </div>
        </div>
        {heading("weather-board", 5)}
        <Row m={m} agent="codex" title={m.title} status="awaiting" profile="Codex" age={m.now} />
        <Row m={m} agent="claude" title={m.title} status="working" profile="claude-work" age={m.now} />
        <Row m={m} agent="opencode" title={m.title} status="working" profile="OpenCode" age={m.now} />
        <Row m={m} agent="antigravity" title={m.title} status="working" profile="Google Antigravity" age={m.now} />
        <Row m={m} agent="claude" title={m.other[0]!} status="idle" profile="claude-work" age={fill(m.minutes, { n: 26 })} />
        {heading("station-app", 2)}
        <Row m={m} agent="codex" title={m.stalledTitle} status="asking" profile="Codex" age={fill(m.minutes, { n: 3 })} />
        <Row m={m} agent="opencode" title={m.other[1]!} status="idle" profile="OpenCode" age={fill(m.minutes, { n: 48 })} />
        <div class="mt-3 flex h-12 items-center gap-2.5 px-2 text-muted-foreground">
          <Icon name="trash" />
          <span class="grow">{m.phone.trash}</span>
          <Icon name="chevronRight" />
        </div>
        <NewSession />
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
  const rule = <span class="h-px grow bg-border" />;
  return (
    <>
      <TopBar
        title={m.title}
        icon={
          <>
            <RacerLogo agent={AGENT} size={14} />
            <StatusIcon status={working ? "working" : "idle"} />
          </>
        }
        detail={
          <>
            <span class="shrink-0">weather-board</span>
            <span class="min-w-0 truncate font-mono">{BRANCH}</span>
          </>
        }
      >
        <IconSpot name="diff" />
        <IconSpot name="ellipsis" />
      </TopBar>
      <div class="flex min-h-0 grow flex-col justify-end overflow-hidden bg-background">
        <div class="mb-auto flex shrink-0 flex-col gap-4 px-4 pt-4 pb-3">
          <div class="flex items-center gap-3 py-1 text-xs text-muted-foreground">
            {rule}
            {m.today}
            {rule}
          </div>
          <div class="flex max-w-[85%] items-end gap-2 self-end">
            <span class="shrink-0 pb-1.5 font-mono text-xs text-muted-foreground">09:34</span>
            <div class="min-w-0 rounded-[10px] bg-muted px-3 py-1.5 leading-relaxed">{m.prompt}</div>
          </div>
          <p class="leading-[1.7]">{m.win.say[1]}</p>
          <div class="flex min-h-10 items-center gap-2 rounded-[10px] border bg-card px-2.5 py-2 text-xs">
            <Icon name="chevronRight" size={14} class="text-muted-foreground" />
            <span class={`min-w-0 truncate ${testing ? "shimmer [--shimmer-surface:var(--card)]" : "text-muted-foreground"}`}>
              {fill(m.win.edited, { f: "cache.ts" })}, {m.win.runTests}
            </span>
            <span class="flex shrink-0 gap-1 font-mono">
              <span class="text-working">+{count("+")}</span>
              <span class="text-error">-{count("-")}</span>
            </span>
            {testing && <span class="ml-auto shrink-0 text-working">{m.oneRunning}</span>}
          </div>
          {!testing && said && (
            <div class="flex flex-col gap-0.5">
              <p class="leading-[1.7]">{said}</p>
              {!working && (
                <div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
                  09:41
                  <span class="-ml-2.5 flex">
                    <IconSpot name="copy" size={16} class="size-10" />
                    <IconSpot name="reply" size={16} class="size-10" />
                    <IconSpot name="share" size={16} class="size-10" />
                  </span>
                  <span class="flex h-9 items-center gap-1.5 px-1.5">
                    <Icon name="fileDiff" size={14} />
                    <span>1</span>
                    <span class="text-working">+{count("+")}</span>
                    <span class="text-error">−{count("-")}</span>
                  </span>
                  <span class="ml-auto flex items-center gap-x-2">
                    <Stat icon="gauge">74 tok/s</Stat>
                    <Stat icon="arrowUp">143k</Stat>
                    <Stat icon="arrowDown">7.8k</Stat>
                    <Stat icon="clock">{elapsed}</Stat>
                  </span>
                </div>
              )}
            </div>
          )}
          {working && (
            <div class="flex items-center gap-3 font-mono text-xs text-muted-foreground">
              <span class="shimmer font-sans">{testing ? m.win.runningNow : m.win.writing}</span>
              <Stat icon="clock">{elapsed}</Stat>
            </div>
          )}
        </div>
      </div>
      <div class="shrink-0 bg-background px-3" style={{ paddingBottom: `${bottom + 8}px` }}>
        <PhoneComposer m={m} working={working} />
      </div>
    </>
  );
}

/** The message box while nobody writes in it: one line. */
function PhoneComposer({ m, working }: { m: DemoText; working: boolean }) {
  return (
    <div class="flex h-[50px] items-center gap-0.5 rounded-[25px] border border-input bg-card px-1">
      <span class="grid size-10 shrink-0 place-items-center rounded-[20px] bg-accent">
        <Icon name="plus" size={20} />
      </span>
      <span class="min-w-0 grow truncate px-2.5 text-[16px] leading-6 text-muted-foreground">{working ? m.followUp : m.message}</span>
      <span class={`grid size-10 shrink-0 place-items-center rounded-[20px] bg-primary text-primary-foreground ${working ? "" : "opacity-40"}`}>
        {working ? <Icon name="square" size={14} class="fill-current" /> : <Icon name="arrowUp" size={20} />}
      </span>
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

/** The line somebody has written a comment on. */
const COMMENTED = code.findIndex((line) => line.includes("versions.set("));

function ChangesView({ m, bottom }: { m: DemoText; bottom: number }) {
  let before = 11;
  let after = 11;
  return (
    <>
      <TopBar
        title={m.changes}
        detail={
          <>
            <span>{fill(m.phone.fileCount, { n: 1 })}</span>
            <Counts />
          </>
        }
      >
        <IconSpot name="rotateCw" />
      </TopBar>
      <div class="min-h-0 grow overflow-hidden bg-background">
        <div class="flex min-h-13 items-center gap-2.5 border-b px-4 py-2 text-xs">
          <Icon name="fileText" class="text-muted-foreground" />
          <span class="flex min-w-0 grow flex-col">
            <span class="truncate font-mono">cache.ts</span>
            <span class="truncate font-mono text-muted-foreground">src</span>
          </span>
          <Counts />
          <Icon name="chevronDown" class="text-muted-foreground" />
        </div>
        <div class="border-b pt-2 pb-2 font-mono text-xs leading-5">
          {code.map((line, i) => {
            const added = line.startsWith("+");
            const removed = line.startsWith("-");
            if (!added) before++;
            if (!removed) after++;
            return (
              <>
                <div class={`flex pr-3 ${added ? "bg-working/10" : removed ? "bg-error/10" : "text-foreground/85"}`}>
                  <span class="w-10 shrink-0 pr-1 text-right text-muted-foreground">{removed ? before : after}</span>
                  <span class="w-4 shrink-0 text-center text-muted-foreground">{added ? "+" : removed ? "−" : ""}</span>
                  <span class="min-h-5 min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{line.slice(1)}</span>
                </div>
                {i === COMMENTED && <p class="mx-3 my-1.5 rounded-lg border bg-card px-3 py-2 font-sans leading-relaxed">{m.phone.comment}</p>}
              </>
            );
          })}
        </div>
      </div>
      <div class="shrink-0 border-t px-4 pt-3" style={{ paddingBottom: `${bottom + 12}px` }}>
        <span class="flex h-12 items-center justify-center gap-2 rounded-md bg-primary font-medium text-primary-foreground">
          <Icon name="send" />
          {m.phone.commentSend}
        </span>
      </div>
    </>
  );
}

// ---- Pairing, on the computer ----

/** The Plyfold Remote screen while a phone is being added: the devices, and the steps with the address and the code. As
 * wide as its place; under 36rem the devices go above the steps. */
export function RemotePairing({ m, theme, class: className = "" }: { m: DemoText; theme?: AppTheme; class?: string }) {
  const p = m.phone;
  const device = (icon: IconName, name: string, state: string) => (
    <div class="flex items-start gap-2 px-2 py-1.5">
      <Icon name={icon} class="mt-0.5 text-muted-foreground" />
      <span class="flex min-w-0 flex-col">
        <span class="truncate">{name}</span>
        <span class="truncate text-xs text-muted-foreground">{state}</span>
      </span>
    </div>
  );
  return (
    <div aria-hidden="true" inert data-app-theme={theme} class={`@container overflow-hidden rounded-[10px] border bg-background text-left text-[13px] leading-normal text-foreground select-none ${className}`}>
      <p class="flex h-10 items-center border-b px-4 font-medium">{p.title}</p>
      <div class="flex flex-col @xl:flex-row">
        <div class="flex shrink-0 flex-col gap-4 border-b px-2 py-3 @xl:w-52 @xl:border-r @xl:border-b-0">
          {device("monitor", p.thisComputer, p.stateReady)}
          <div class="flex flex-col gap-0.5">
            <p class="px-2 pb-1 text-xs text-muted-foreground">{p.phones}</p>
            {device("smartphone", p.tabletName, p.stateOperate)}
          </div>
          <span class="flex h-8 items-center gap-2 rounded-md bg-accent px-2">
            <Icon name="plus" />
            {p.addDevice}
          </span>
        </div>
        <div class="flex min-w-0 grow flex-col gap-6 px-4 py-6 @xl:px-6 @xl:py-8">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm font-medium">{p.addDevice}</p>
            <Segmented options={[p.phone, p.computer]} value={0} />
          </div>
          <div class="flex flex-col gap-6">
            <Step n={1} title={p.stepTailscale} detail={p.stepTailscaleHint} />
            <Step n={2} title={p.stepScan}>
              <div class="flex flex-wrap items-end gap-x-4 gap-y-2">
                <QrPicture />
                <div class="flex min-w-0 items-center gap-1">
                  <code class="min-w-0 font-mono text-xs break-all text-muted-foreground">https://my-mac.example.ts.net</code>
                  <IconSpot name="copy" size={14} class="size-6" />
                </div>
              </div>
            </Step>
            <Step n={3} title={p.stepHome} detail={p.stepHomeHint} />
            <Step n={4} title={p.stepCode}>
              <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span class="rounded-md border border-input px-3 py-1.5 font-mono text-sm tracking-[0.3em]">204816</span>
                <span class="text-xs text-muted-foreground">{fill(p.codeLeft, { time: "9:52" })}</span>
              </div>
            </Step>
            <Step n={5} title={p.stepApprove} detail={p.stepApproveHint} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** One numbered step (components/SetupStep.tsx). */
function Step({ n, title, detail, children }: { n: number; title: string; detail?: string; children?: ComponentChildren }) {
  return (
    <div class="flex gap-3">
      <span class="flex size-5 shrink-0 items-center justify-center rounded-md border font-mono text-xs">{n}</span>
      <div class="flex min-w-0 grow flex-col gap-3">
        <div class="flex flex-col gap-1">
          <span class="font-medium">{title}</span>
          {detail && <p class="text-xs leading-relaxed text-muted-foreground">{detail}</p>}
        </div>
        {children}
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
