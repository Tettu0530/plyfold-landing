import { Icon } from "./icons.tsx";
import { Container, iconButton, pillPrimary } from "./ui.tsx";
import NavMenu from "../islands/NavMenu.tsx";
import { links, localeHome, localeLabels, locales, t, type Locale } from "../lib/i18n.ts";

export function Header({ locale }: { locale: Locale }) {
  const { nav: m, menu, agents } = t(locale);
  return (
    <header class="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
      <Container class="flex h-14 items-center gap-6">
        <a href={localeHome(locale)} class="flex items-center gap-2 text-sm font-semibold">
          <img src="/icon.png" alt="" width={20} height={20} class="rounded-[4px]" />
          Plyfold
        </a>
        <NavMenu
          client:idle
          label={m.sections}
          features={{ label: menu.features, items: menu.featureItems }}
          agents={{
            label: menu.agents,
            adapter: agents.adapter,
            registry: agents.registry,
            more: menu.agentsMore,
            guide: menu.agentsGuide,
            guideHref: "https://github.com/Tettu0530/plyfold/blob/main/docs/agents.md",
            registryHref: "https://agentclientprotocol.com/registry",
          }}
          resources={{
            label: menu.resources,
            items: menu.resourceItems,
            latestLabel: menu.latestLabel,
            latestTitle: menu.latestTitle,
            latestDesc: menu.latestDesc,
            releasesHref: links.releases,
          }}
        />
        <div class="ml-auto flex items-center gap-1">
          <LanguageMenu locale={locale} label={m.language} />
          <a href={links.repo} aria-label={m.github} class={iconButton}>
            <Icon name="github" />
          </a>
          <a href="#install" class={`${pillPrimary} ml-2.5 h-8 px-3.5 text-[13px]`}>
            <Icon name="download" size={14} />
            {m.install}
          </a>
        </div>
      </Container>
    </header>
  );
}

/** A disclosure menu of plain links: no client JS. */
function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  return (
    <details class="group relative">
      <summary
        aria-label={`${label}: ${localeLabels[locale]}`}
        class="flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground group-open:bg-secondary group-open:text-foreground [&::-webkit-details-marker]:hidden"
      >
        <Icon name="globe" />
        <span class="hidden sm:inline">{localeLabels[locale]}</span>
      </summary>
      <ul class="absolute right-0 mt-1 min-w-36 rounded-lg border bg-card p-1 text-[13px] shadow-lg">
        {locales.map((code) => (
          <li>
            <a
              href={localeHome(code)}
              hreflang={code}
              lang={code}
              aria-current={code === locale ? "page" : undefined}
              class="flex h-8 items-center justify-between gap-4 rounded-md px-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground aria-[current=page]:text-foreground"
            >
              {localeLabels[code]}
              {code === locale && <Icon name="check" size={14} />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
