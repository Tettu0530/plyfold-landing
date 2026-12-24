import AskDemo from "../islands/AskDemo.tsx";
import { Lead, SectionTitle } from "./ui.tsx";
import { demoText } from "../lib/demo.ts";
import { playText } from "../lib/play.ts";
import { t, type Locale } from "../lib/i18n.ts";

/** Asking another agent with "@". The section is tall, and its content stays put while scrolling plays the scene. */
export function Ask({ locale }: { locale: Locale }) {
  const m = t(locale).ask;
  return (
    <section id="ask" class="scroll-mt-16 border-t">
      <div data-scroll-scene class="h-[300svh]">
        <div class="sticky top-14 flex h-[calc(100svh-56px)] min-h-[600px] items-center overflow-hidden">
          <div class="mx-auto grid w-full max-w-[1200px] items-center gap-7 px-6 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div class="min-w-0">
              <SectionTitle class="sm:text-[64px] lg:text-[44px] xl:text-[54px]">{m.title}</SectionTitle>
              <Lead class="max-w-[520px] max-sm:mt-3 max-sm:text-[15px]">{m.body}</Lead>
            </div>
            {/* Short phones: a smaller scene, so all of it fits */}
            <div class="min-w-0 max-sm:[@media(max-height:760px)]:[zoom:0.76]">
              <AskDemo client:visible m={demoText[locale]} p={playText[locale]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
