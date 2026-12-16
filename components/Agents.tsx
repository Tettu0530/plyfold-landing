import { AntigravityMark } from "./icons.tsx";
import { Band, CheckList, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { pathFor, t, type Locale } from "../lib/i18n.ts";
import claudeLogo from "../assets/agents/claude.svg";
import codexLogo from "../assets/agents/codex.svg";
import opencodeLogo from "../assets/agents/opencode.svg";

// How Plyfold starts each agent: README.md, "Supported agents".
export function Agents({ locale }: { locale: Locale }) {
  const m = t(locale).agents;
  const agents = [
    { name: "Claude Code", how: m.adapter, logo: claudeLogo },
    { name: "Codex", how: m.adapter, logo: codexLogo },
    { name: "OpenCode", how: "opencode acp", logo: opencodeLogo },
    { name: "Antigravity", how: m.registry, logo: null },
  ];
  return (
    <Band id="agents" class="py-24 sm:py-30">
      <SectionTitle>{m.title}</SectionTitle>
      <Lead class="max-w-[640px]">{m.body}</Lead>
      <ul class="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((a) => (
          <li class="-mt-px -ml-px flex items-center gap-3.5 border-t border-l px-5.5 py-5">
            {a.logo ? <img src={a.logo} alt="" width={28} height={28} class="size-7" /> : <AntigravityMark />}
            <div>
              <div class="text-[15px] font-medium">{a.name}</div>
              <div class="font-mono text-xs text-muted-foreground">{a.how}</div>
            </div>
          </li>
        ))}
      </ul>
      <div class="mt-6 border-t pt-6">
        <CheckList items={m.points} inline />
      </div>
      <MoreLink href={pathFor("/agents", locale)} label={t(locale).nav.more} />
    </Band>
  );
}
