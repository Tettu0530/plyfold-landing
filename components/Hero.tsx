import RaceDemo from "../islands/RaceDemo.tsx";
import { Icon } from "./icons.tsx";
import { Container, pillGhost, pillPrimary, Title } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { playText } from "../lib/play.ts";
import { links, t, type Locale } from "../lib/i18n.ts";

export function Hero({ locale }: { locale: Locale }) {
  const { hero: m, menu, supporter } = t(locale);
  return (
    // The window hangs over the right edge
    <div class="overflow-x-clip pb-20 sm:pb-28">
      <Container class="pt-14 sm:pt-18">
        <a
          href={links.releases}
          class="inline-flex min-h-7 items-center gap-2 rounded-md border px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-secondary"
        >
          <span class="font-mono text-foreground">{menu.latestTitle}</span>
          <span>{m.badge}</span>
          <Icon name="arrowRight" size={14} />
        </a>
        <h1 class="mt-7 text-[min(44px,9.7vw)] leading-[1.06] font-semibold tracking-[-0.04em] sm:text-[80px] sm:leading-[1.02] xl:text-[96px]">
          <Title text={m.title} />
        </h1>
        <div class="mt-7 lg:max-w-[440px]">
          <p class="max-w-[560px] text-[17px] leading-relaxed text-muted-foreground sm:text-lg">{m.lead}</p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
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
        </div>
      </Container>
      <div class="mt-12">
        <RaceDemo client:load m={demoText[locale]} p={playText[locale]} />
      </div>
    </div>
  );
}
