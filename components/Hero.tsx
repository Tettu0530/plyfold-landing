import { Image } from "@nowaki-dev/runtime/image";
import parallel from "../assets/parallel-coding.png?image";
import { Icon } from "./icons.tsx";
import { Container, pillGhost, pillPrimary } from "./ui.tsx";
import { links, t, type Locale } from "../lib/i18n.ts";

export function Hero({ locale }: { locale: Locale }) {
  const { hero: m, menu, supporter } = t(locale);
  return (
    <Container class="pt-20 pb-20 sm:pt-28 sm:pb-24">
      <a
        href={links.releases}
        class="inline-flex h-7 items-center gap-2 rounded-md border px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-secondary"
      >
        <span class="font-mono text-foreground">{menu.latestTitle}</span>
        <span>{m.badge}</span>
        <Icon name="arrowRight" size={14} />
      </a>
      <h1 class="mt-7 max-w-[940px] text-[40px] leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-[64px] sm:leading-[1.04]">
        {m.title}
      </h1>
      <p class="mt-6 max-w-[640px] text-[17px] leading-relaxed text-muted-foreground sm:text-lg">{m.lead}</p>
      <div class="mt-10 flex flex-wrap items-center gap-3">
        <a href="#install" class={`${pillPrimary} h-11 px-5.5 text-[15px]`}>
          <Icon name="download" />
          {m.download}
        </a>
        <a href={links.repo} class={`${pillGhost} h-11 px-4 text-[15px]`}>
          <Icon name="github" />
          {m.source}
        </a>
      </div>
      <p class="mt-4 text-[13px] text-muted-foreground">
        {m.note}
        {locale === "en" ? " " : ""}
        {supporter.heroBefore}
        {supporter.heroBefore ? " " : ""}
        <a href={links.ungrange} class="text-foreground underline-offset-3 hover:underline">
          Ungrange
        </a>
        {supporter.heroAfter}
      </p>
      <figure class="mt-16 sm:mt-18">
        <Image
          src={parallel}
          alt={m.screenshotAlt}
          loading="eager"
          fetchpriority="high"
          sizes="(min-width: 1200px) 1136px, calc(100vw - 48px)"
          class="block h-auto w-full rounded-xl border"
        />
      </figure>
    </Container>
  );
}
