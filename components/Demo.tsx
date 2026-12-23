import CombineDemo from "../islands/CombineDemo.tsx";
import InboxDemo from "../islands/InboxDemo.tsx";
import { GitPicture } from "./Features.tsx";
import { demoText } from "../lib/demo.ts";
import { t, type Locale } from "../lib/i18n.ts";
import type { DemoName } from "../lib/sections.ts";

/** A rebuilt piece of the app inside a feature page. */
export function Demo({ name, locale }: { name: DemoName; locale: Locale }) {
  return (
    <div class="rounded-xl border px-4 py-10 sm:px-8 sm:py-14">
      {name === "git" ? (
        <GitPicture locale={locale} />
      ) : (
        <div class="mx-auto max-w-[680px]">
          {name === "combine" ? <CombineDemo client:visible m={demoText[locale]} /> : <InboxDemo client:visible m={demoText[locale]} />}
          {name === "combine" && <p class="mt-3 text-[13px] text-muted-foreground">{t(locale).compare.tryIt}</p>}
        </div>
      )}
    </div>
  );
}
