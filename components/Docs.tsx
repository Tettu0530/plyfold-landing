import type { ContentEntry } from "@nowaki-dev/runtime/content";
import DocSearch from "../islands/DocSearch.tsx";
import DocTools from "../islands/DocTools.tsx";
import { docGroups, docHtml, docPath, docSlugs, docsText } from "../lib/docs.ts";
import { links, pathFor, type Locale } from "../lib/i18n.ts";
import { Footer } from "./Footer.tsx";
import { Header } from "./Header.tsx";
import { Icon } from "./icons.tsx";
import { Container, Title } from "./ui.tsx";

export interface DocView {
  slug: string;
  entry: ContentEntry<{ title: string; description: string }>;
  /** Titles of the pages that exist, by slug. */
  titles: Record<string, string>;
}

function DocNav({ locale, slug, titles }: { locale: Locale; slug: string; titles: Record<string, string> }) {
  return (
    <ul class="flex flex-col gap-1 text-[13.5px]">
      {docGroups.map((g) => {
        const pages = g.pages.filter((p) => titles[p]);
        if (!pages.length) return null;
        return (
          <li>
            <details open={pages.includes(slug) || g === docGroups[0]} class="group">
              <summary class="flex h-8 cursor-pointer list-none items-center justify-between rounded-md px-2.5 font-medium transition-colors hover:bg-secondary [&::-webkit-details-marker]:hidden">
                {g.title[locale]}
                <span class="text-muted-foreground transition-transform group-open:rotate-90">
                  <Icon name="chevronRight" size={14} />
                </span>
              </summary>
              <ul class="mt-0.5 mb-2 ml-2.5 flex flex-col border-l pl-2">
                {pages.map((p) => (
                  <li>
                    <a
                      href={pathFor(docPath(p), locale)}
                      aria-current={p === slug ? "page" : undefined}
                      class="block rounded-md px-2.5 py-1.5 leading-snug text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-secondary aria-[current=page]:text-foreground"
                    >
                      {titles[p]}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

export function DocPage({ locale, view }: { locale: Locale; view: DocView }) {
  const { slug, entry, titles } = view;
  const m = docsText[locale];
  const order = docSlugs.filter((s) => titles[s]);
  const at = order.indexOf(slug);
  const prev = order[at - 1];
  const next = order[at + 1];
  const group = docGroups.find((g) => g.pages.includes(slug));
  const headings = (entry.headings ?? []).filter((h) => h.depth === 2 || h.depth === 3);
  const search = { index: `/docs-index/${locale}.json`, base: pathFor("/", locale), m: { search: m.search, hint: m.searchHint, none: m.none, loading: m.loading, failed: m.failed, close: m.close } };
  const step = "flex min-w-0 flex-col gap-1 rounded-lg border px-4 py-3 transition-colors hover:bg-card";
  return (
    <>
      <Header locale={locale} path={docPath(slug)} />
      <Container class="lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[232px_minmax(0,1fr)_184px]">
        <aside class="hidden lg:block">
          <div data-doc-nav class="sticky top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain py-8 pr-2">
            <DocSearch client:idle {...search} />
            <nav aria-label={m.menu} class="mt-5">
              <DocNav locale={locale} slug={slug} titles={titles} />
            </nav>
          </div>
        </aside>
        <div class="flex flex-col gap-2 pt-5 lg:hidden">
          <DocSearch client:idle {...search} />
          <details class="group rounded-lg border">
            <summary class="flex h-10 cursor-pointer list-none items-center gap-2.5 px-3 text-sm [&::-webkit-details-marker]:hidden">
              <Icon name="list" size={16} />
              {m.menu}
            </summary>
            <nav aria-label={m.menu} class="border-t p-2">
              <DocNav locale={locale} slug={slug} titles={titles} />
            </nav>
          </details>
        </div>
        <main id="top" class="min-w-0 pt-9 pb-20">
          {group && <p class="text-[13px] text-muted-foreground">{group.title[locale]}</p>}
          <h1 class="mt-2 text-[30px] leading-[1.2] font-semibold tracking-[-0.025em] sm:text-[36px]">
            <Title text={entry.data.title} />
          </h1>
          <p class="mt-4 text-[16px] leading-relaxed text-muted-foreground">{entry.data.description}</p>
          {entry.locale !== locale && <p class="mt-6 rounded-lg border px-4 py-3 text-sm text-muted-foreground">{m.untranslated}</p>}
          <article class="doc mt-9" lang={entry.locale} dangerouslySetInnerHTML={{ __html: docHtml(entry.html ?? "", locale) }} />
          <DocTools client:idle copy={m.copy} copied={m.copied} />
          <p class="mt-14 border-t pt-5 text-[13px]">
            <a href={`${links.site}/edit/main/${entry.file}`} rel="noopener" class="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
              <Icon name="pencil" size={13} />
              {m.edit}
            </a>
          </p>
          <nav aria-label={`${m.previous} / ${m.next}`} class="mt-5 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <a href={pathFor(docPath(prev), locale)} class={step}>
                <span class="text-[13px] text-muted-foreground">{m.previous}</span>
                <span class="text-[15px] font-medium">{titles[prev]}</span>
              </a>
            ) : (
              <span class="hidden sm:block" />
            )}
            {next && (
              <a href={pathFor(docPath(next), locale)} class={`${step} sm:items-end sm:text-right`}>
                <span class="text-[13px] text-muted-foreground">{m.next}</span>
                <span class="text-[15px] font-medium">{titles[next]}</span>
              </a>
            )}
          </nav>
        </main>
        <aside class="hidden xl:block">
          {headings.length > 1 && (
            <nav aria-label={m.onThisPage} data-doc-toc class="sticky top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto py-11 text-[13px]">
              <p class="font-medium">{m.onThisPage}</p>
              <ul class="mt-3 flex flex-col border-l">
                {headings.map((h) => (
                  <li>
                    <a
                      href={`#${h.id}`}
                      class={`-ml-px block border-l border-transparent py-1 leading-snug text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:border-foreground aria-[current=true]:text-foreground ${h.depth === 3 ? "pl-6" : "pl-3"}`}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </Container>
      <Footer locale={locale} path={docPath(slug)} />
    </>
  );
}
