import { Band } from "./ui.tsx";
import { t, type Locale } from "../lib/i18n.ts";

export function Features({ locale }: { locale: Locale }) {
  const items = t(locale).features;
  return (
    <Band id="features" class="grid grid-cols-1 gap-10 py-20 sm:grid-cols-2 sm:py-24 lg:grid-cols-4">
      {items.map((f) => (
        <div>
          <h3 class="text-base font-semibold">{f.title}</h3>
          <p class="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
        </div>
      ))}
    </Band>
  );
}
