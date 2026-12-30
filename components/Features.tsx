import type { ComponentChildren } from "preact";
import { Changes, Composer, Keys, Segmented } from "./app.tsx";
import { Icon, type IconName } from "./icons.tsx";
import { Band, SectionTitle } from "./ui.tsx";
import { demoText, fill, type DemoText } from "../lib/demo.ts";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

// The page each item links to, in the order of the items in lib/i18n.ts.
const pages = ["git-and-diffs", "sessions", "built-in-tools", "built-in-tools", "sessions", "sessions"];

/** Features in hairline cells, each with a small piece of the app. No client JS. */
export function Features({ locale }: { locale: Locale }) {
  const m = t(locale).features;
  const d = demoText[locale];
  const pictures = [<Git m={d} />, <Rewind m={d} />, <Lines m={d} />, <Editor m={d} />, <GithubPicker m={d} />, <QuoteReply m={d} />];
  return (
    <Band id="features" flush>
      <SectionTitle class="max-w-[720px] px-6 pt-24 pb-14 sm:px-8 sm:pt-30">{m.title}</SectionTitle>
      <div class="grid border-t md:grid-cols-2">
        {m.items.map((f, i) => (
          <a
            href={pathFor(`/features/${pages[i]}`, locale)}
            class={`group flex min-w-0 flex-col gap-8 p-6 transition-colors hover:bg-card/50 sm:p-8 ${i > 0 ? "border-t" : ""} ${i === 1 ? "md:border-t-0" : ""} ${i % 2 === 1 ? "md:border-l" : ""}`}
          >
            <div class="flex h-[300px] items-center justify-center overflow-hidden" aria-hidden="true" inert>
              <div class="reveal w-full max-w-[400px] text-[13px]">{pictures[i]}</div>
            </div>
            <div>
              <h3 class="flex items-center gap-1.5 text-base font-semibold">
                {f.title}
                <span class="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground">
                  <Icon name="arrowRight" size={14} />
                </span>
              </h3>
              <p class="mt-1.5 max-w-[460px] text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          </a>
        ))}
      </div>
    </Band>
  );
}

// GitWorkspacePane's own button size, a little taller than the comparison's.
const gitButton = "inline-flex min-h-8 shrink-0 items-center gap-2 rounded-lg border border-input px-3 text-xs whitespace-nowrap";
const branch = "plyfold/forecasts-are-cached-7c2e";

/** The Git pane (pane/GitWorkspacePane.tsx): the commit form, and the pane's one next step. `full` adds what is around them. */
export function Git({ m, full = false }: { m: DemoText; full?: boolean }) {
  const files = [
    { path: "src/lib/cache.ts", added: 38, removed: 4 },
    { path: "src/lib/cache.test.ts", added: 23, removed: 0 },
  ];
  return (
    <div class="overflow-hidden rounded-xl border bg-background text-left">
      {full && (
        <div class="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
          <Segmented options={[m.overview, m.historyGraph]} value={0} />
          <Segmented options={[m.thisSession, m.originalFolder]} value={0} />
        </div>
      )}
      <div class="flex flex-col gap-4 p-4">
        <div class="flex min-w-0 flex-wrap items-center gap-2">
          <Icon name="gitBranch" class="text-muted-foreground" />
          <span class="min-w-0 truncate font-mono">{branch}</span>
          <span class="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <Icon name="arrowRight" size={14} />
            main
            <span class="flex items-center gap-1">
              <Icon name="arrowUp" size={12} />2
            </span>
            <span class="flex items-center gap-1">
              <Icon name="arrowDown" size={12} />0
            </span>
          </span>
        </div>
        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between text-xs text-muted-foreground">
            {m.commitLabel}
            <span class={`${gitButton} text-foreground`}>
              <Icon name="penLine" size={14} />
              {m.generate}
            </span>
          </div>
          <span class="truncate rounded-md border border-input bg-input/30 px-3 py-2">{m.commitMsg}</span>
          <div class="flex flex-col">
            <div class="flex min-w-0 items-center gap-2 px-1 py-0.5 text-xs text-muted-foreground">
              <input type="checkbox" checked class="m-0 size-3.5 shrink-0" />
              <span class="truncate">{fill(m.commitAll, { branch })}</span>
            </div>
            {files.map((f) => (
              <div class="flex min-w-0 items-center gap-2 px-1 py-0.5 text-xs">
                <input type="checkbox" checked class="m-0 size-3.5 shrink-0" />
                <span class="min-w-0 grow truncate font-mono">{f.path}</span>
                <Changes added={f.added} removed={f.removed} />
              </div>
            ))}
          </div>
          <span class={`${gitButton} w-fit border-primary bg-primary text-primary-foreground`}>
            <Icon name="commit" size={14} />
            {m.commit}
            <Keys keys={["command", "cornerDownLeft"]} class="border-current/25 opacity-70" />
          </span>
        </div>
        {full && (
          <>
            <div class="flex items-center justify-between gap-2 border-t pt-4">
              <span class={gitButton}>
                <Icon name="pullRequest" size={14} />
                {m.pushPr}
              </span>
              <span class={gitButton}>
                <Icon name="ellipsis" />
              </span>
            </div>
            <dl class="m-0 flex flex-col divide-y border-y text-xs">
              {[
                [m.remote, m.notPushed],
                [m.pullRequest, m.noPr],
              ].map(([k, v]) => (
                <div class="flex items-center justify-between gap-2 py-2">
                  <dt class="text-muted-foreground">{k}</dt>
                  <dd class="m-0">{v}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </div>
  );
}

function MessageButton({ icon, on }: { icon: IconName; on?: boolean }) {
  return (
    <span class={`flex size-6 items-center justify-center rounded-md ${on ? "bg-accent text-foreground" : "text-muted-foreground"}`}>
      <Icon name={icon} size={14} />
    </span>
  );
}

/** A turn with its action rows, and Rewind's popover open (pane/MessageActions.tsx). */
function Rewind({ m }: { m: DemoText }) {
  const choice = "flex h-7 items-center gap-2 rounded-md px-2";
  return (
    <div class="flex flex-col">
      <div class="flex flex-col items-end">
        <p class="rounded-[10px] bg-muted px-3 py-1.5 leading-relaxed">{m.prTitleText}</p>
        <div class="mt-1 flex">
          <MessageButton icon="copy" />
          <MessageButton icon="reply" />
          <MessageButton icon="history" on />
          <MessageButton icon="pencil" />
          <MessageButton icon="rotate" />
        </div>
        <div class="nested-surface-1.5 mt-1 flex w-64 flex-col gap-1 border bg-popover shadow-md">
          <p class="px-2 py-1 text-xs text-muted-foreground">{m.rewindHint}</p>
          <span class={choice}>
            <Icon name="messagesSquare" size={14} class="text-muted-foreground" />
            {m.rewindOnly}
          </span>
          <span class={`${choice} bg-accent`}>
            <Icon name="fileClock" size={14} class="text-muted-foreground" />
            {m.rewindFiles}
          </span>
        </div>
      </div>
      <p class="mt-3 line-clamp-2 leading-[1.7]">{m.claudeSay}</p>
      <div class="mt-1 flex">
        <MessageButton icon="copy" />
        <MessageButton icon="reply" />
        <MessageButton icon="questionMessage" />
        <MessageButton icon="gitFork" />
      </div>
    </div>
  );
}

/** A file's header row in the Files pane. */
function FileBar({ name, dir, children }: { name: string; dir: string; children?: ComponentChildren }) {
  return (
    <div class="flex h-10 items-center gap-1 border-b px-2">
      <span class="flex min-w-0 grow items-baseline gap-1.5 pl-2 font-mono text-xs">
        {name}
        <span class="truncate text-muted-foreground">{dir}</span>
      </span>
      {children}
    </div>
  );
}

/** Lines picked in a file, and what to ask about them (pane/FilesPane.tsx, pane/FileAsk.tsx). */
function Lines({ m }: { m: DemoText }) {
  const code = ["export function upcoming(f, from, hours = 12) {", "  const start = f.hourly.findIndex(", "    (p) => p.hour >= from,", "  );", "  return f.hourly.slice(start, start + hours);", "}"];
  const actions: [IconName, string][] = [
    ["questionMessage", m.explain],
    ["scanEye", m.reviewLines],
    ["wrench", m.fix],
    ["textQuote", m.quote],
  ];
  return (
    <div class="overflow-hidden rounded-xl border bg-background">
      <FileBar name="forecast.ts" dir="src/lib">
        <span class="flex size-7 items-center justify-center text-muted-foreground">
          <Icon name="copy" size={14} />
        </span>
      </FileBar>
      <div class="py-2 font-mono text-xs leading-5">
        {code.map((line, i) => {
          const picked = i > 0 && i < 4;
          return (
            <div class={`flex whitespace-pre ${picked ? "bg-foreground/10" : ""}`}>
              <span class={`w-[5ch] shrink-0 pr-3 text-right ${picked ? "" : "text-muted-foreground"}`}>{i + 27}</span>
              <span class="min-w-0 overflow-hidden">{line}</span>
            </div>
          );
        })}
      </div>
      <div class="flex flex-wrap items-center gap-1 border-t bg-card px-2 py-1.5">
        <span class="grow px-1 font-mono text-xs text-muted-foreground">{fill(m.lines, { n: "28–30" })}</span>
        {actions.map(([icon, label]) => (
          <span class="flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground">
            <Icon name={icon} size={14} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The Markdown editor with its slash menu open (pane/MarkdownEditor.tsx, pane/mdEditorUi.tsx). */
function Editor({ m }: { m: DemoText }) {
  const icons: IconName[] = ["heading1", "heading2", "heading3", "list"];
  return (
    <div class="relative h-[272px]">
      <div class="h-full overflow-hidden rounded-xl border bg-background">
        <FileBar name="caching.md" dir="docs">
          <Segmented options={[m.preview, m.edit, m.sourceView]} value={1} />
        </FileBar>
        <div class="py-4 pr-5 pl-8">
          <p class="text-base font-semibold">{m.slashTitle}</p>
          <p class="mt-2 flex items-center">
            /<i class="ml-px h-4 w-px bg-foreground" />
          </p>
        </div>
      </div>
      <ul class="nested-surface-1.5 absolute top-[116px] left-8 w-56 border bg-popover shadow-md">
        {m.slash.map((name, i) => (
          <li class={`flex h-7 items-center gap-2 rounded-md px-1.5 ${i === 0 ? "bg-accent" : ""}`}>
            <Icon name={icons[i]!} class="text-muted-foreground" />
            <span class="grow truncate">{name}</span>
            {i === 0 && <Keys keys={["cornerDownLeft"]} class="text-muted-foreground" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Starting from GitHub: a repository's issues, with one about to be chosen (pane/GithubPicker.tsx). */
function GithubPicker({ m }: { m: DemoText }) {
  const kinds: [IconName, string][] = [
    ["circleDot", m.issues],
    ["pullRequest", m.pulls],
    ["gitBranch", m.branches],
  ];
  return (
    <div class="nested-surface-1.5 flex flex-col gap-1.5 border bg-popover text-xs shadow-md">
      <div class="flex min-h-7 items-center gap-1">
        <span class="flex size-7 shrink-0 items-center justify-center text-muted-foreground">
          <Icon name="chevronLeft" size={14} />
        </span>
        <span class="min-w-0 truncate px-1 font-mono">octo/weather-board</span>
      </div>
      <div class="flex flex-wrap gap-1">
        {kinds.map(([icon, label], i) => (
          <span class={`flex h-7 items-center gap-1.5 rounded-md px-2 whitespace-nowrap ${i === 0 ? "bg-accent" : "text-muted-foreground"}`}>
            <Icon name={icon} size={14} />
            {label}
          </span>
        ))}
      </div>
      <span class="flex h-8 items-center gap-2 rounded-md border border-ring px-2 text-muted-foreground">
        <Icon name="search" size={14} />
        {m.searchIssues}
      </span>
      <ul>
        {m.issueTitles.map((title, i) => (
          <li class={`flex h-8 min-w-0 items-center gap-2 rounded-md px-2 ${i === 0 ? "bg-accent" : ""}`}>
            <Icon name="circleDot" size={14} class="text-muted-foreground" />
            <span class="shrink-0 font-mono text-muted-foreground">#{[482, 479, 471][i]}</span>
            <span class="min-w-0 truncate">{title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A sentence picked in the conversation, and the message box replying to it (pane/Transcript.tsx, pane/QuoteCard.tsx). */
function QuoteReply({ m }: { m: DemoText }) {
  const [, picked, rest] = m.codexSay.match(/^([^.。]+[.。])(.*)$/)!;
  return (
    <div class="@container flex flex-col gap-5">
      <div class="px-3">
        <span class="mb-1.5 ml-20 flex h-7 w-fit items-center gap-1.5 rounded-md border bg-popover px-2 text-xs shadow-md">
          <Icon name="reply" size={14} />
          {m.reply}
        </span>
        <p class="leading-[1.7]">
          <span class="bg-foreground/20 box-decoration-clone py-0.5">{picked}</span>
          {rest}
        </p>
      </div>
      <Composer m={m} agent="codex" context={19} quote={picked} />
    </div>
  );
}

/** The Git pane's piece on its own, for the Git page. */
export function GitPicture({ locale }: { locale: Locale }) {
  return (
    <div aria-hidden="true" inert class="mx-auto w-full max-w-[560px] text-[13px]">
      <Git m={demoText[locale]} full />
    </div>
  );
}
