import CombineDemo from "../islands/CombineDemo.tsx";
import { Band, CheckList, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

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
      <div class="reveal min-w-0">
        <CombineDemo client:visible m={demoText[locale]} />
        <p class="mt-3 text-[13px] text-muted-foreground">{m.tryIt}</p>
      </div>
    </Band>
  );
}
