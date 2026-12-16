import { Icon } from "./icons.tsx";
import { Band, CheckList, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

// Illustrative rows: what a Superweave card shows while its sessions run (docs/workflows.md).
const rows = [
  { title: "parse tests", profile: "codex-work", added: 42, removed: 3, done: true },
  { title: "cache tests", profile: "claude-work", added: 18, removed: 0, done: true },
  { title: "router tests", profile: "opencode", done: false },
  { title: "auth tests", profile: "antigravity", done: false },
];

export function Superweave({ locale }: { locale: Locale }) {
  const m = t(locale).superweave;
  return (
    <Band id="superweave" class="grid items-center gap-12 py-24 sm:py-30 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
      <figure role="img" aria-label={m.mockLabel} class="order-2 m-0 min-w-0 overflow-hidden rounded-xl border bg-card text-[13px] lg:order-1">
        <div aria-hidden="true">
          <div class="flex items-center gap-2.5 border-b px-4.5 py-3.5">
            <Icon name="workflow" class="text-muted-foreground" />
            <span class="text-sm font-semibold">Superweave</span>
            <span class="truncate text-muted-foreground">{m.task}</span>
            <span class="ml-auto inline-flex items-center gap-1.5 text-working">
              <Icon name="loader" size={14} />
              {m.working}
            </span>
          </div>
          <pre class="m-0 overflow-x-auto border-b bg-background px-4.5 py-4 font-mono text-xs leading-[1.7] text-muted-foreground">
            <code>
              <span class="text-foreground">const</span> runs = <span class="text-foreground">await</span>{" "}
              {"Promise.all(modules.map((m) =>\n  plyfold.agent({ prompt: `Add tests for ${m}`, profile: pick(m) })\n));\nplyfold.phase("}
              <span class="text-foreground">"Review"</span>
              {");"}
            </code>
          </pre>
          <ul class="py-1.5">
            {rows.map((r) => (
              <li class="flex items-center gap-3 px-4.5 py-2">
                <Icon name={r.done ? "check" : "loader"} size={14} class="text-working" />
                <span class="w-28 truncate sm:w-36">{r.title}</span>
                <span class="hidden font-mono text-muted-foreground sm:inline">{r.profile}</span>
                <span class="ml-auto font-mono">
                  {r.done ? (
                    <>
                      <span class="text-working">+{r.added}</span> <span class="text-error">−{r.removed}</span>
                    </>
                  ) : (
                    <span class="text-muted-foreground">—</span>
                  )}
                </span>
                <span class={`w-16 text-right ${r.done ? "text-muted-foreground" : "text-working"}`}>
                  {r.done ? m.done : m.working}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </figure>
      <div class="order-1 min-w-0 lg:order-2">
        <SectionTitle>{m.title}</SectionTitle>
        <Lead>{m.body}</Lead>
        <CheckList items={m.points} />
        <MoreLink href={pathFor("/features/superweave", locale)} label={t(locale).nav.more} />
      </div>
    </Band>
  );
}
