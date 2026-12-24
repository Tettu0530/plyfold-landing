import { Band, pillOutline, pillPrimary, textLink, Title } from "./ui.tsx";
import { links, t, type Locale } from "../lib/i18n.ts";

export function Closing({ locale }: { locale: Locale }) {
  const m = t(locale).closing;
  return (
    <Band class="py-28 sm:py-36">
      <h2 class="max-w-[820px] text-[min(40px,10.2vw)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-[64px] sm:leading-[1.04]">
        <Title text={m.title} />
      </h2>
      <div class="mt-10 flex flex-wrap items-center gap-3">
        <a href="#install" class={`${pillPrimary} h-11 px-5.5 text-[15px]`}>
          {m.download}
        </a>
        <a href="#install" class={`${pillOutline} h-11 px-4.5 text-[15px]`}>
          {m.other}
        </a>
      </div>
      <p class="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        <span>{m.next}</span>
        <a href={links.roadmap} class={textLink}>
          {m.roadmap}
        </a>
      </p>
    </Band>
  );
}
