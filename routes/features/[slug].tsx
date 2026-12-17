import { getLocale } from "@nowaki-dev/runtime/navigation";
import { Header } from "../../components/Header.tsx";
import { Footer } from "../../components/Footer.tsx";
import { Icon } from "../../components/icons.tsx";
import { PageCta, PageIntro, PointGrid, Sources } from "../../components/Page.tsx";
import { Sections, ShotFigure } from "../../components/Sections.tsx";
import { Container } from "../../components/ui.tsx";
import { pathFor, toLocale, type Locale } from "../../lib/i18n.ts";
import { agentsPages, featurePages, featureSlugs, pageChrome, type FeatureSlug } from "../../lib/pages.ts";
import { featureExtras, type ScreenFile, type Shot } from "../../lib/sections.ts";
import { descriptions, shareMeta } from "../../lib/seo.ts";

export const staticPaths = featureSlugs.map((slug) => ({ slug }));

type Props = { params: { slug: string } };

function slugOf(params: { slug: string }): FeatureSlug {
  return (featureSlugs as readonly string[]).includes(params.slug) ? (params.slug as FeatureSlug) : "compare";
}

export const meta = ({ params }: Props) => {
  const locale = toLocale(getLocale());
  const slug = slugOf(params);
  const page = featurePages[locale][slug];
  return { title: `${page.name}: Plyfold`, description: descriptions[locale][slug], ...shareMeta(locale, slug, page.title) };
};

// The screenshot a page opens with when lib/sections.ts names none.
const defaultHero: Partial<Record<FeatureSlug, ScreenFile>> = { compare: "compare-candidates", "open-artifact": "open-artifact" };

export default function FeatureRoute({ params }: Props) {
  const locale = toLocale(getLocale());
  const slug = slugOf(params);
  const page = featurePages[locale][slug];
  const chrome = pageChrome[locale];
  const i = featureSlugs.indexOf(slug);
  const prev = i > 0 ? featureSlugs[i - 1] : null;
  const next = i < featureSlugs.length - 1 ? featureSlugs[i + 1] : null;
  const extra = featureExtras[locale][slug];
  const fallback = defaultHero[slug];
  const hero: Shot | undefined = extra?.hero ?? (fallback && page.shotAlt ? { file: fallback, alt: page.shotAlt } : undefined);

  return (
    <>
      <Header locale={locale} path={`/features/${slug}`} />
      <main id="top">
        <PageIntro
          icon={page.icon}
          eyebrow={chrome.features}
          eyebrowHref={`${pathFor("/", locale)}#compare`}
          name={page.name}
          title={page.title}
          lead={page.lead}
        />
        {hero && (
          <Container class="pb-16">
            <ShotFigure shot={hero} eager />
          </Container>
        )}
        {slug === "superweave" && <ScriptCard />}
        <Container class="pb-20">
          <PointGrid points={page.points} />
          {extra && extra.sections.length > 0 && (
            <div class="mt-20">
              <Sections sections={extra.sections} />
            </div>
          )}
          <Sources locale={locale} sources={page.sources} />
        </Container>
        <PrevNext locale={locale} prev={prev} next={next} />
        <PageCta locale={locale} />
      </main>
      <Footer locale={locale} path={`/features/${slug}`} />
    </>
  );
}

function PrevNext({ locale, prev, next }: { locale: Locale; prev: FeatureSlug | null; next: FeatureSlug | null }) {
  const chrome = pageChrome[locale];
  const cell = "flex flex-col gap-1 px-6 py-7 transition-colors hover:bg-card sm:px-8";
  const label = "flex items-center gap-1.5 text-[13px] text-muted-foreground";
  // After the last feature comes the agents page.
  const nextHref = next ? pathFor(`/features/${next}`, locale) : pathFor("/agents", locale);
  const nextName = next ? featurePages[locale][next].name : agentsPages[locale].name;
  return (
    <nav aria-label={chrome.features} class="border-t">
      <div class="mx-auto grid max-w-[1200px] grid-cols-2">
        {prev ? (
          <a href={pathFor(`/features/${prev}`, locale)} class={`${cell} border-r`}>
            <span class={label}>
              <Icon name="arrowLeft" size={14} />
              {chrome.previous}
            </span>
            <span class="text-[15px] font-medium">{featurePages[locale][prev].name}</span>
          </a>
        ) : (
          <span class="border-r" />
        )}
        <a href={nextHref} class={`${cell} items-end text-right`}>
          <span class={label}>
            {chrome.next}
            <Icon name="arrowRight" size={14} />
          </span>
          <span class="text-[15px] font-medium">{nextName}</span>
        </a>
      </div>
    </nav>
  );
}

// An illustrative workflow script, written against the script API in Plyfold's docs/workflows.md.
const script = `const modules = ["parse", "cache", "router", "auth"];

plyfold.phase("Tests");
const runs = await Promise.all(
  modules.map((name) =>
    plyfold.agent({
      prompt: \`Add tests for src/\${name}.ts\`,
      profile: name === "auth" ? "claude-work" : "codex-work",
      title: \`\${name} tests\`,
    }),
  ),
);

plyfold.phase("Review");
const done = runs.filter((r) => r.status === "done");
plyfold.log(\`\${done.length} of \${runs.length} done\`);

return { summary: "Tests added", sessions: runs.map((r) => r.session) };`;

function ScriptCard() {
  return (
    <Container class="pb-16">
      <figure class="m-0 overflow-hidden rounded-xl border bg-card">
        <figcaption class="flex items-center gap-2.5 border-b px-5 py-3 text-[13px]">
          <Icon name="workflow" class="text-muted-foreground" />
          <span class="font-semibold">Superweave</span>
          <span class="font-mono text-muted-foreground">run_workflow</span>
        </figcaption>
        <pre class="m-0 overflow-x-auto bg-background px-5 py-5 font-mono text-[13px] leading-[1.7] text-muted-foreground">
          <code>{script}</code>
        </pre>
      </figure>
    </Container>
  );
}
