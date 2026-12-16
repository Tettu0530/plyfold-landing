import { Icon } from "./icons.tsx";
import { Band, CheckList, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { pathFor, t, type Locale, type Messages } from "../lib/i18n.ts";
import claudeLogo from "../assets/agents/claude.svg";
import codexLogo from "../assets/agents/codex.svg";

// The numbers are the ones in Plyfold's README screenshot (docs/assets/compare-candidates.png).
const candidates = [
  { n: 1, agent: "Claude Code", logo: claudeLogo, time: "1:22", tokens: "↑18.6k ↓928", cost: "$0.07", added: 40, removed: 4, files: 3, picked: true },
  { n: 2, agent: "Codex", logo: codexLogo, time: "1:44", tokens: "↑22.3k ↓1.2k", cost: "$0.09", added: 59, removed: 8, files: 4, picked: false },
];
const checks = [
  { cmd: "npm test", took: "1.3s" },
  { cmd: "npm run typecheck", took: "0.8s" },
];

export function Compare({ locale }: { locale: Locale }) {
  const m = t(locale).compare;
  return (
    <Band id="compare" class="grid items-center gap-12 py-24 sm:py-30 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div class="min-w-0">
        <SectionTitle>{m.title}</SectionTitle>
        <Lead>{m.body}</Lead>
        <CheckList items={m.points} />
        <MoreLink href={pathFor("/features/compare", locale)} label={t(locale).nav.more} />
      </div>
      <figure role="img" aria-label={m.mockLabel} class="m-0 flex min-w-0 flex-col gap-3 text-[13px]">
        {candidates.map((c) => (
          <CandidateCard c={c} m={m} />
        ))}
      </figure>
    </Band>
  );
}

function CandidateCard({ c, m }: { c: (typeof candidates)[number]; m: Messages["compare"] }) {
  return (
    <div aria-hidden="true" class={`rounded-xl border bg-card px-4.5 py-4 ${c.picked ? "border-working/45" : ""}`}>
      <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 whitespace-nowrap">
        <img src={c.logo} alt="" width={16} height={16} class="size-4" />
        <span class="text-sm font-semibold">
          {m.candidate} {c.n}
        </span>
        <span class="text-muted-foreground">{c.agent}</span>
        {c.picked ? (
          <span class="ml-auto inline-flex items-center gap-1.5 text-working">
            <Icon name="scale" size={14} />
            {m.verdict}
          </span>
        ) : (
          <span class="ml-auto inline-flex items-center gap-1.5 text-muted-foreground">
            <Icon name="circle" size={14} />
            {m.idle}
          </span>
        )}
      </div>
      <dl class="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label={m.time}>{c.time}</Stat>
        <Stat label={m.tokens}>{c.tokens}</Stat>
        <Stat label={m.cost}>{c.cost}</Stat>
        <Stat label={m.changes}>
          <span class="text-working">+{c.added}</span> <span class="text-error">−{c.removed}</span>{" "}
          <span class="text-muted-foreground">{m.files(c.files)}</span>
        </Stat>
      </dl>
      <div class="mt-3.5 flex flex-col gap-1.5 border-t pt-3 font-mono">
        {checks.map((k) => (
          <div class="flex items-center gap-2">
            <Icon name="check" size={14} class="text-working" />
            {k.cmd}
            <span class="ml-auto text-working">
              {m.passed} {k.took}
            </span>
          </div>
        ))}
      </div>
      {c.picked && (
        <div class="mt-3.5 flex justify-end gap-2">
          <span class="inline-flex h-7.5 items-center rounded-md border px-3">{m.diff}</span>
          <span class="inline-flex h-7.5 items-center gap-1.5 rounded-md bg-primary px-3 font-medium text-primary-foreground">
            <Icon name="merge" size={14} />
            {m.merge}
          </span>
        </div>
      )}
    </div>
  );
}

function Stat({ label, children }: { label: string; children: preact.ComponentChildren }) {
  return (
    <div>
      <dt class="text-xs text-muted-foreground">{label}</dt>
      <dd class="m-0 font-mono">{children}</dd>
    </div>
  );
}
