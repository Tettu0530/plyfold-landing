import { UngrangeWordmark } from "./icons.tsx";
import { Container } from "./ui.tsx";
import { faqs } from "../lib/sections.ts";
import { docsText } from "../lib/docs.ts";
import { links, localeLabels, locales, pathFor, t, type Locale } from "../lib/i18n.ts";

export function Footer({ locale, path = "/" }: { locale: Locale; path?: string }) {
  const m = t(locale);
  const link = "text-muted-foreground transition-colors hover:text-foreground";
  return (
    <footer class="border-t">
      <Container class="flex flex-wrap items-center gap-x-7 gap-y-4 py-8 text-[13px] text-muted-foreground">
        <span class="flex items-center gap-2 text-foreground">
          <img src="/icon.png" alt="" width={16} height={16} class="rounded-[3px]" />
          Plyfold
        </span>
        <span>{m.footer.license}</span>
        <a href={links.repo} class={link}>GitHub</a>
        <a href={links.releases} class={link}>{m.footer.releases}</a>
        <a href={links.changelog} class={link}>{m.footer.changelog}</a>
        <a href={pathFor("/docs", locale)} class={link}>{docsText[locale].name}</a>
        <a href={pathFor("/faq", locale)} class={link}>{faqs[locale].name}</a>
        <a href={links.ungrange} class="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground">
          {m.supporter.label}
          <UngrangeWordmark height={11} title="Ungrange" />
        </a>
        <nav aria-label={m.nav.language} class="flex gap-4 sm:ml-auto">
          {locales.map((code) =>
            code === locale ? (
              <span aria-current="page" lang={code} class="text-foreground">{localeLabels[code]}</span>
            ) : (
              <a href={pathFor(path, code)} hreflang={code} lang={code} class={link}>{localeLabels[code]}</a>
            ),
          )}
        </nav>
      </Container>
    </footer>
  );
}
