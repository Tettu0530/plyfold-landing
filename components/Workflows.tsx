import FlowDemo from "../islands/FlowDemo.tsx";
import { Band, MoreLink, SectionTitle } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { pieces } from "../lib/phrases.ts";
import { playText } from "../lib/play.ts";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

export function Workflows({ locale }: { locale: Locale }) {
  const m = t(locale).workflows;
  // Zero-width spaces where a task's name may break: the cards are narrow on a phone.
  const tasks = playText[locale].flowTasks.map((name) => pieces(locale, name).join(locale === "en" ? "" : "\u200b"));
  return (
    <Band id="workflows" class="py-24 sm:py-30">
      <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <SectionTitle>{m.title}</SectionTitle>
        <MoreLink href={pathFor("/features/workflows", locale)} label={t(locale).nav.more} class="mb-1.5" />
      </div>
      <div class="mt-10 sm:mt-14">
        <FlowDemo client:visible m={demoText[locale]} p={playText[locale]} label={m.kinds} texts={m.kindsText} tasks={tasks} />
      </div>
    </Band>
  );
}
