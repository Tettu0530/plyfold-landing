import { Icon } from "./icons.tsx";
import { Band, CheckList, Lead, MoreLink, SectionTitle } from "./ui.tsx";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

// What a plugin can add, from Plyfold's docs/plugin-guide.md ("What a plugin is").
export function Plugins({ locale }: { locale: Locale }) {
  const m = t(locale).plugins;
  return (
    <Band id="plugins" class="grid items-center gap-12 py-24 sm:py-30 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
      <div class="min-w-0 lg:order-2">
        <SectionTitle>{m.title}</SectionTitle>
        <Lead>{m.body}</Lead>
        <CheckList items={m.points} />
        <MoreLink href={pathFor("/features/plugins", locale)} label={t(locale).nav.more} />
      </div>
      <div class="min-w-0 overflow-hidden rounded-xl border bg-card text-sm lg:order-1">
        <h3 class="flex items-center gap-2.5 border-b px-5 py-3.5 text-[13px] font-semibold">
          <Icon name="puzzle" class="text-muted-foreground" />
          {m.label}
        </h3>
        <ul class="divide-y">
          {m.items.map((item) => (
            <li class="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:items-baseline sm:gap-4">
              <span class="font-medium sm:w-40 sm:shrink-0">{item.title}</span>
              <span class="text-muted-foreground">{item.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
