import { Icon } from "./icons.tsx";
import { Container, iconButton, pillPrimary } from "./ui.tsx";
import NavMenu, { type NavMenuProps } from "../islands/NavMenu.tsx";
import MobileMenu from "../islands/MobileMenu.tsx";
import { links, localeLabels, locales, pathFor, t, type Locale } from "../lib/i18n.ts";
import { featurePages, featureSlugs } from "../lib/pages.ts";
import { faqs } from "../lib/sections.ts";
import { docsText } from "../lib/docs.ts";

/** `path` is the current page's route path ("/", "/agents"), for the language links. */
export function Header({ locale, path = "/" }: { locale: Locale; path?: string }) {
  const { nav: m, menu, agents } = t(locale);
  const home = pathFor("/", locale);
  const features = featureSlugs.map((slug) => {
    const page = featurePages[locale][slug];
    return { icon: page.icon, title: page.name, desc: page.short, href: pathFor(`/features/${slug}`, locale) };
  });
  const nav: NavMenuProps = {
    label: m.sections,
    docs: { label: docsText[locale].name, desc: docsText[locale].lead, href: pathFor("/docs", locale) },
    features: { label: menu.features, items: features },
    agents: {
      label: menu.agents,
      adapter: agents.adapter,
      registry: agents.registry,
      more: menu.agentsMore,
      guide: menu.agentsGuide,
      guideHref: pathFor("/agents", locale),
      agentHref: pathFor("/agents", locale),
      registryHref: "https://agentclientprotocol.com/registry",
    },
    resources: {
      label: menu.resources,
      items: [{ icon: "info", title: faqs[locale].name, desc: faqs[locale].lead, href: pathFor("/faq", locale) }, ...menu.resourceItems],
      latestLabel: menu.latestLabel,
      latestTitle: menu.latestTitle,
      latestDesc: menu.latestDesc,
      releasesHref: links.releases,
    },
  };
  return (
    <header class="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
      <Container class="flex h-14 items-center gap-6 max-[359px]:gap-2">
        <a href={home} class="flex items-center gap-2 text-sm font-semibold">
          <img src="/icon.png" alt="" width={20} height={20} class="rounded-[4px]" />
          Plyfold
        </a>
        <NavMenu client:idle {...nav} />
        <div class="ml-auto flex items-center gap-1">
          <LanguageMenu locale={locale} label={m.language} path={path} />
          <a href={links.repo} aria-label={m.github} class={`${iconButton} max-[359px]:hidden`}>
            <Icon name="github" />
          </a>
          <a href={`${home}#install`} class={`${pillPrimary} ml-2.5 h-8 px-3.5 text-[13px]`}>
            <Icon name="download" size={14} class="max-[359px]:hidden" />
            {m.install}
          </a>
          <span class="ml-1.5">
            <MobileMenu client:idle {...nav} openLabel={m.openMenu} closeLabel={m.closeMenu} />
          </span>
        </div>
      </Container>
    </header>
  );
}

/** A disclosure menu of plain links: no client JS. */
function LanguageMenu({ locale, label, path }: { locale: Locale; label: string; path: string }) {
  return (
    <details class="group relative">
      <summary
        aria-label={`${label}: ${localeLabels[locale]}`}
        class="flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground group-open:bg-secondary group-open:text-foreground [&::-webkit-details-marker]:hidden"
      >
        <Icon name="globe" />
        <span class="hidden sm:inline md:hidden lg:inline">{localeLabels[locale]}</span>
      </summary>
      <ul class="absolute right-0 mt-1 min-w-36 rounded-lg border bg-card p-1 text-[13px] shadow-lg">
        {locales.map((code) => (
          <li>
            <a
              href={pathFor(path, code)}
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
