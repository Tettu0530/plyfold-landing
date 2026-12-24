import FuseDemo from "../islands/FuseDemo.tsx";
import { Band, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { playText } from "../lib/play.ts";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

export function Compare({ locale }: { locale: Locale }) {
  const m = t(locale).compare;
  return (
    <Band id="compare" class="py-24 sm:py-30">
      <SectionTitle class="sm:text-[64px]">{m.title}</SectionTitle>
      <Lead class="max-w-[640px]">{m.body}</Lead>
      <div class="mt-14">
        <FuseDemo client:visible m={demoText[locale]} p={playText[locale]} />
      </div>
      <MoreLink href={pathFor("/features/compare", locale)} label={t(locale).nav.more} />
    </Band>
  );
}
