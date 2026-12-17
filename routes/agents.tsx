import { getLocale } from "@nowaki-dev/runtime/navigation";
import { Header } from "../components/Header.tsx";
import { Footer } from "../components/Footer.tsx";
import { AntigravityMark, Icon } from "../components/icons.tsx";
import { PageCta, PageIntro, Rich, Sources } from "../components/Page.tsx";
import { Container } from "../components/ui.tsx";
import { pathFor, toLocale } from "../lib/i18n.ts";
import { agentsPages, type AgentId } from "../lib/pages.ts";
import claudeLogo from "../assets/agents/claude.svg";
import codexLogo from "../assets/agents/codex.svg";
import opencodeLogo from "../assets/agents/opencode.svg";
import { descriptions, shareMeta } from "../lib/seo.ts";

export const meta = () => {
  const locale = toLocale(getLocale());
  const page = agentsPages[locale];
  return { title: `${page.name}: Plyfold`, description: descriptions[locale].agents, ...shareMeta(locale, "agents", page.title) };
};

const logos: Record<AgentId, string | null> = {
  "claude-code": claudeLogo,
  codex: codexLogo,
  opencode: opencodeLogo,
  antigravity: null,
};

export default function AgentsRoute() {
  const locale = toLocale(getLocale());
  const page = agentsPages[locale];
  return (
    <>
      <Header locale={locale} path="/agents" />
      <main id="top">
        <PageIntro
          icon="plus"
          eyebrow="Plyfold"
          eyebrowHref={pathFor("/", locale)}
          name={page.name}
          title={page.title}
          lead={page.lead}
        />
        <Container class="pb-20">
          {/* Jump links, one per agent. */}
          <ul class="grid grid-cols-2 overflow-hidden rounded-xl border lg:grid-cols-4">
            {page.agents.map((a) => (
              <li class="-mt-px -ml-px border-t border-l">
                <a href={`#${a.id}`} class="flex items-center gap-3 px-5 py-4 transition-colors hover:bg-card">
                  <Logo id={a.id} size={24} />
                  <span class="text-[15px] font-medium">{a.name}</span>
                </a>
              </li>
            ))}
          </ul>

          <div class="mt-16 flex flex-col">
            {page.agents.map((a) => (
              <section id={a.id} class="grid scroll-mt-20 gap-6 border-t py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                <div class="flex items-center gap-3.5 self-start">
                  <Logo id={a.id} size={32} />
                  <h2 class="text-2xl font-semibold tracking-[-0.02em]">{a.name}</h2>
                </div>
                <dl class="grid gap-x-8 gap-y-5 text-sm sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)]">
                  <Row label={page.labels.start} text={a.start} />
                  <Row label={page.labels.signIn} text={a.signIn} />
                  <Row label={page.labels.profiles} text={a.profiles} />
                  <dt class="text-muted-foreground">{page.labels.notes}</dt>
                  <dd class="m-0">
                    <ul class="flex flex-col gap-1.5">
                      {a.notes.map((n) => (
                        <li class="flex items-start gap-2">
                          <Icon name="info" size={14} class="mt-[3px] shrink-0 text-muted-foreground" />
                          <span>
                            <Rich text={n} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </dl>
              </section>
            ))}

            <section id="more" class="grid scroll-mt-20 gap-6 border-t py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
              <div class="flex items-center gap-3.5 self-start">
                <span class="flex size-8 items-center justify-center rounded-md border text-muted-foreground">
                  <Icon name="plus" />
                </span>
                <h2 class="text-2xl font-semibold tracking-[-0.02em]">{page.more.title}</h2>
              </div>
              <div class="text-sm">
                <p class="leading-relaxed">
                  <Rich text={page.more.body} />
                </p>
                <ul class="mt-4 flex flex-col gap-2 text-muted-foreground">
                  {page.more.points.map((p) => (
                    <li class="flex items-start gap-2.5">
                      <Icon name="check" size={14} class="mt-[3px] shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
          <Sources locale={locale} sources={page.sources} />
        </Container>
        <PageCta locale={locale} />
      </main>
      <Footer locale={locale} path="/agents" />
    </>
  );
}

function Row({ label, text }: { label: string; text: string }) {
  return (
    <>
      <dt class="text-muted-foreground">{label}</dt>
      <dd class="m-0 leading-relaxed">
        <Rich text={text} />
      </dd>
    </>
  );
}

function Logo({ id, size }: { id: AgentId; size: number }) {
  const src = logos[id];
  return src ? <img src={src} alt="" width={size} height={size} style={{ width: `${size}px`, height: `${size}px` }} /> : <AntigravityMark size={size} />;
}
