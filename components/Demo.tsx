import CombineDemo from "../islands/CombineDemo.tsx";
import InboxDemo from "../islands/InboxDemo.tsx";
import { GitPicture } from "./Features.tsx";
import { PhoneFrame, PlyfoldPhone, RemotePairing, type PhoneScreen } from "./phone.tsx";
import { demoText } from "../lib/demo.ts";
import { playText } from "../lib/play.ts";
import { t, type Locale } from "../lib/i18n.ts";
import type { DemoName } from "../lib/sections.ts";

const phoneScreens: PhoneScreen[] = ["sessions", "talk", "changes"];

/** What a phone shows, screen by screen. Small screens scroll it sideways. */
function Phones({ locale }: { locale: Locale }) {
  const m = demoText[locale];
  const names = playText[locale].phones;
  return (
    <div role="group" aria-label={playText[locale].phonesLabel} tabIndex={0} class="-mx-6 overflow-x-auto overflow-y-hidden px-6 focus-visible:outline-2 sm:-mx-8 sm:px-8 min-[1100px]:overflow-x-hidden">
      <ul class="flex w-max gap-6 min-[1100px]:w-full min-[1100px]:justify-between min-[1100px]:gap-0">
        {phoneScreens.map((screen, i) => (
          <li>
            {/* PHONE, 434 x 906, at 0.768. Cut to that size, with room for the keys at the sides, so
                that the size before scaling is never something to scroll to */}
            <div role="img" aria-label={names[i]} class="-mx-[3px] h-[696px] w-[339px] overflow-hidden px-[3px]">
              <PhoneFrame class="origin-top-left scale-[0.768]">
                <PlyfoldPhone m={m} screen={screen} part={1} />
              </PhoneFrame>
            </div>
            <p aria-hidden="true" class="mt-4 text-center text-sm text-muted-foreground">
              {names[i]}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A rebuilt piece of the app inside a feature page. */
export function Demo({ name, locale }: { name: DemoName; locale: Locale }) {
  if (name === "phones") return <Phones locale={locale} />;
  return (
    <div class="rounded-xl border px-4 py-10 sm:px-8 sm:py-14">
      {name === "git" ? (
        <GitPicture locale={locale} />
      ) : name === "pairing" ? (
        <div role="img" aria-label={playText[locale].pairing} class="mx-auto max-w-[680px]">
          <RemotePairing m={demoText[locale]} />
        </div>
      ) : (
        <div class="mx-auto max-w-[680px]">
          {name === "combine" ? <CombineDemo client:visible m={demoText[locale]} /> : <InboxDemo client:visible m={demoText[locale]} />}
          {name === "combine" && <p class="mt-3 text-[13px] text-muted-foreground">{t(locale).compare.tryIt}</p>}
        </div>
      )}
    </div>
  );
}
