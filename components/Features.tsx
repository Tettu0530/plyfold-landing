import { Icon } from "./icons.tsx";
import { Band } from "./ui.tsx";
import { pathFor, t, type Locale } from "../lib/i18n.ts";

// The page each item links to, in the order of the items in lib/i18n.ts.
const pages = ["sessions", "sessions", "git-and-diffs", "built-in-tools"];

export function Features({ locale }: { locale: Locale }) {
  const items = t(locale).features;
  return (
    <Band id="features" class="grid grid-cols-1 gap-10 py-20 sm:grid-cols-2 sm:py-24 lg:grid-cols-4">
      {items.map((f, i) => (
        <a href={pathFor(`/features/${pages[i]}`, locale)} class="group block">
          <h3 class="flex items-center gap-1.5 text-base font-semibold">
            {f.title}
            <span class="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground">
              <Icon name="arrowRight" size={14} />
            </span>
          </h3>
          <p class="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
        </a>
      ))}
    </Band>
  );
}
