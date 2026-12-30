import type { ComponentChildren } from "preact";
import { Icon, type IconName } from "./icons.tsx";
import { Container, pillOutline, pillPrimary, Title } from "./ui.tsx";
import { pathFor, t, type Locale } from "../lib/i18n.ts";
import { pageChrome, type Point, type Source } from "../lib/pages.ts";

/** Renders `backticks` in copy as inline code. */
export function Rich({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <code class="rounded-sm bg-secondary px-1 py-px font-mono text-[0.9em] text-foreground">{part}</code> : part,
      )}
    </>
  );
}

/** The top of a sub page: an eyebrow linking back, the claim and the lead. */
export function PageIntro({
  icon,
  eyebrow,
  eyebrowHref,
  name,
  title,
  lead,
}: {
  icon: string;
  eyebrow: string;
  eyebrowHref: string;
  name: string;
  title: string;
  lead: string;
}) {
  return (
    <Container class="pt-16 pb-14 sm:pt-24 sm:pb-16">
      <div class="flex items-center gap-2 text-[13px] text-muted-foreground">
        <a href={eyebrowHref} class="transition-colors hover:text-foreground">
          {eyebrow}
        </a>
        <span aria-hidden="true">/</span>
        <span class="flex items-center gap-1.5 text-foreground">
          <Icon name={icon as IconName} size={14} />
          {name}
        </span>
      </div>
      <h1 class="mt-6 max-w-[880px] text-[36px] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-[56px] sm:leading-[1.04]">
        <Title text={title} />
      </h1>
      <p class="mt-6 max-w-[680px] text-[17px] leading-relaxed text-muted-foreground">
        <Rich text={lead} />
      </p>
    </Container>
  );
}

/** Points in a grid of hairline cells. */
export function PointGrid({ points }: { points: Point[] }) {
  return (
    <ul class="grid grid-cols-1 overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-3">
      {points.map((p) => (
        <li class="-mt-px -ml-px border-t border-l px-6 py-6 sm:max-lg:last:odd:col-span-2 lg:last:nth-[3n+1]:col-span-3">
          <h2 class="text-[15px] font-semibold">{p.title}</h2>
          <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
            <Rich text={p.body} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Sources({ locale, sources }: { locale: Locale; sources: Source[] }) {
  return (
    <div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
      <span>{pageChrome[locale].sources}</span>
      {sources.map((s) => (
        <a href={s.href} rel="noopener" class="inline-flex items-center gap-1 underline-offset-3 transition-colors hover:text-foreground hover:underline">
          {s.label}
          <Icon name="arrowRight" size={12} />
        </a>
      ))}
    </div>
  );
}

/** The closing band of a sub page: one claim and the download. */
export function PageCta({ locale, children }: { locale: Locale; children?: ComponentChildren }) {
  const m = t(locale);
  return (
    <section class="border-t">
      <Container class="flex flex-col items-start gap-6 py-20 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-[28px] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
          <Title text={pageChrome[locale].ctaTitle} />
        </h2>
        <div class="flex flex-wrap gap-3">
          <a href={`${pathFor("/", locale)}#install`} class={`${pillPrimary} h-11 px-5 text-[15px]`}>
            <Icon name="download" />
            {m.hero.download}
          </a>
          {children}
          <a href={pathFor("/", locale)} class={`${pillOutline} h-11 px-5 text-[15px]`}>
            Plyfold
            <Icon name="arrowRight" size={14} />
          </a>
        </div>
      </Container>
    </section>
  );
}
