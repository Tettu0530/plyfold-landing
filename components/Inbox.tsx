import InboxDemo from "../islands/InboxDemo.tsx";
import { Band, CheckList, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

export function Inbox({ locale }: { locale: Locale }) {
  const m = t(locale).inbox;
  return (
    <Band id="needs-you" class="grid items-center gap-12 py-24 sm:py-30 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
      <div class="min-w-0 lg:order-2">
        <SectionTitle>{m.title}</SectionTitle>
        <Lead>{m.body}</Lead>
        <CheckList items={m.points} />
        <MoreLink href={pathFor("/features/sessions", locale)} label={t(locale).nav.more} />
      </div>
      <div class="reveal min-w-0 lg:order-1">
        <InboxDemo client:visible m={demoText[locale]} />
      </div>
    </Band>
  );
}
