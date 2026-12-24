import RemoteDemo from "../islands/RemoteDemo.tsx";
import { Band, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

export function Remote({ locale }: { locale: Locale }) {
  const m = t(locale).remote;
  return (
    <Band id="remote" class="pt-24 sm:pt-30">
      <SectionTitle class="sm:text-[64px]">{m.title}</SectionTitle>
      <Lead class="max-w-[640px]">{m.body}</Lead>
      <p class="mt-3 max-w-[640px] text-[13px] leading-relaxed text-muted-foreground">{m.note}</p>
      <MoreLink href={pathFor("/features/remote", locale)} label={t(locale).nav.more} class="mt-6" />
      <div class="mt-12">
        <RemoteDemo client:visible m={demoText[locale]} r={m} />
      </div>
    </Band>
  );
}
