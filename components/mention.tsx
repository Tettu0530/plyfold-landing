// Asking another profile with "@" (v0.33), as pictures without state: the candidates over the message box, the session
// that was asked, and its answer coming back. They follow pane/{Mention,ProfileMention,ChildCard,DelegatedSession,
// Transcript}.tsx in the Plyfold repo.
import type { ComponentChildren } from "preact";
import { Composer, Logo, PaneAction, PaneTabs, Spinner, type AgentKey } from "./app.tsx";
import { Icon } from "./icons.tsx";
import type { DemoText } from "../lib/demo.ts";

const chip = "rounded-sm bg-accent text-accent-foreground";
const branch = "plyfold/index-after-expiry-41d0";

/** "@Codex" in a message, the "@" drawn as the agent's logo. */
export function ProfileMention({ agent, name }: { agent: AgentKey; name: string }) {
  return (
    <span class={`${chip} px-0.5 whitespace-nowrap`}>
      <span class="mr-1 inline-block align-[-1.5px]">
        <Logo agent={agent} size={12} />
      </span>
      <span class="underline decoration-muted-foreground underline-offset-2">{name}</span>
    </span>
  );
}

/** The candidates for "@co": profiles first, then sessions, then files. `active` is the row the keyboard is on. */
export function MentionMenu({ m, active = 0 }: { m: DemoText; active?: number }) {
  const row = (i: number) => `flex h-7 items-center gap-2 rounded-md px-1.5 text-xs ${i === active ? "bg-accent" : ""}`;
  const heading = (text: string) => <p class="px-1.5 pt-0.5 pb-1 text-xs font-medium text-muted-foreground">{text}</p>;
  const profiles: { agent: AgentKey; name: string; of?: string }[] = [
    { agent: "codex", name: "Codex" },
    { agent: "claude", name: "claude-work", of: "Claude Code" },
    { agent: "opencode", name: "OpenCode" },
  ];
  return (
    <div class="nested-surface-1 flex w-full max-w-[28rem] flex-col border bg-popover text-left text-foreground shadow-md">
      {heading(m.ask.profiles)}
      {profiles.map((p, i) => (
        <div class={row(i)}>
          <Logo agent={p.agent} />
          <span class="min-w-0 truncate font-medium">{p.name}</span>
          {p.of && <span class="shrink-0 text-muted-foreground">{p.of}</span>}
        </div>
      ))}
      {heading(m.ask.sessions)}
      <div class={row(3)}>
        <Logo agent="codex" />
        <span class="min-w-0 truncate font-medium">{m.other[1]}</span>
        <span class="shrink-0 text-muted-foreground">Codex</span>
        <span class="min-w-0 truncate font-mono text-muted-foreground">plyfold/whole-degrees-5b18</span>
      </div>
      {heading(m.ask.files)}
      <div class={row(4)}>
        <Icon name="fileText" size={14} class="text-muted-foreground" />
        <span class="shrink-0 font-mono">config.ts</span>
        <span class="min-w-0 truncate font-mono text-muted-foreground">src</span>
      </div>
    </div>
  );
}

/** The session that was asked, in the asking session's conversation. */
export function AskedSession({ m, done = false, time = "0:48" }: { m: DemoText; done?: boolean; time?: string }) {
  return (
    <div class="flex min-w-0 items-center overflow-hidden rounded-[10px] border bg-card text-left text-xs">
      <div class="flex min-w-0 grow items-center gap-2 px-2.5 py-2">
        <Icon name="bot" size={14} class="text-muted-foreground" />
        <span class="flex min-w-0 grow flex-col gap-0.5">
          <span class="flex min-w-0 items-center gap-1.5">
            <span class="min-w-0 truncate font-medium">{m.ask.task}</span>
            <span class="flex shrink-0 items-center gap-1 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              <Logo agent="codex" size={12} />
              Codex
            </span>
          </span>
          <span class="truncate text-muted-foreground">{branch}</span>
        </span>
        <span class="flex shrink-0 items-center gap-1.5 text-muted-foreground">
          <span class={`flex items-center gap-1 ${done ? "" : "text-working"}`}>
            {done ? <Icon name="check" size={14} /> : <Spinner />}
            {done ? m.done : m.running}
          </span>
          <span class="font-mono">{time}</span>
          <Icon name="arrowUpRight" size={14} />
        </span>
      </div>
      {!done && (
        <span class="mr-1.5 flex h-6 shrink-0 items-center gap-1 px-2 text-error">
          <i class="size-2.5 rounded-[2px] bg-current" />
          {m.stop}
        </span>
      )}
    </div>
  );
}

/** The answer that came back. The app shows it folded, with its beginning on the row; `open` shows all of it. */
export function AnswerReceived({ m, open = false, time = "22:14" }: { m: DemoText; open?: boolean; time?: string }) {
  return (
    <div class="min-w-0 overflow-hidden rounded-[10px] border bg-card text-left text-xs">
      <div class="flex min-w-0 items-center gap-2 px-2.5 py-2 text-muted-foreground">
        <Icon name="chevronRight" size={14} class={open ? "rotate-90" : ""} />
        <Icon name="reply" size={14} />
        <span class="shrink-0">{m.ask.reply}</span>
        <span class="min-w-0 grow truncate">{!open && m.ask.answer}</span>
        <span class={`${chip} max-w-[40%] min-w-0 truncate underline decoration-muted-foreground underline-offset-2`}>@{m.ask.task}</span>
        <span class="shrink-0 font-mono">{time}</span>
      </div>
      {open && <p class="border-t px-3 py-2 leading-relaxed">{m.ask.answer}</p>}
    </div>
  );
}

/**
 * The whole exchange in one pane of the asking session. `step`: 0 picking the profile, 1 asked and running, 2 the answer
 * came back folded, 3 the answer opened and the work goes on.
 */
export function AskPane({ m, step, height = 420, class: className = "" }: { m: DemoText; step: 0 | 1 | 2 | 3; height?: number; class?: string }) {
  const say = (text: string): ComponentChildren => <p class="leading-relaxed">{text}</p>;
  return (
    <div aria-hidden="true" inert class={`@container flex min-w-0 flex-col overflow-hidden border bg-background text-left text-[13px] text-foreground select-none ${className}`} style={{ height: `${height}px` }}>
      <PaneTabs title={m.title} agent="claude" status={step === 1 || step === 3 ? "working" : "idle"} focused actions={<PaneAction icon="panelRight" />} />
      <div class="flex min-h-0 grow flex-col justify-end gap-3 overflow-hidden px-3 *:shrink-0 pt-4 pb-2 @[34rem]:px-5">
        {step > 0 && (
          <p class="ml-auto max-w-[85%] shrink-0 rounded-[10px] bg-muted px-3 py-1.5 leading-relaxed">
            <ProfileMention agent="codex" name="Codex" /> {m.ask.typed}
          </p>
        )}
        {step > 0 && say(m.ask.say)}
        {step > 0 && <AskedSession m={m} done={step > 1} time={step > 1 ? "1:36" : "0:48"} />}
        {step > 1 && <AnswerReceived m={m} open={step === 3} />}
        {step === 3 && say(m.ask.then)}
        {step === 0 && <MentionMenu m={m} />}
      </div>
      <Composer m={m} agent="claude" working={step === 1 || step === 3} context={26}>
        {step === 0 && (
          <span class="flex items-center">
            @co
            <i class="ml-px h-4 w-px bg-foreground" />
          </span>
        )}
      </Composer>
    </div>
  );
}
