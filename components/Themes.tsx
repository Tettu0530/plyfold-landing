import ThemeDemo from "../islands/ThemeDemo.tsx";
import { Band, Lead, SectionTitle } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { playText } from "../lib/play.ts";
import { t, type Locale } from "../lib/i18n.ts";

export function Themes({ locale }: { locale: Locale }) {
  const m = t(locale).themes;
  return (
    <Band id="themes" class="py-24 sm:py-30">
      <SectionTitle class="sm:text-[64px]">{m.title}</SectionTitle>
      <Lead>{m.body}</Lead>
      <ThemeDemo client:visible m={demoText[locale]} p={playText[locale]} />
    </Band>
  );
}
