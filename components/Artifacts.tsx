import { Image } from "@nowaki-dev/runtime/image";
import shot from "../assets/open-artifact.png?image";
import { Band, Lead, MoreLink, SectionTitle, textLink } from "./ui.tsx";
import { links, pathFor, t, type Locale } from "../lib/i18n.ts";

export function Artifacts({ locale }: { locale: Locale }) {
  const m = t(locale).artifacts;
  return (
    <Band id="artifacts" class="grid items-center gap-12 py-24 sm:py-30 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div class="min-w-0">
        <SectionTitle>{m.title}</SectionTitle>
        <Lead>
          {m.before}{" "}
          <a href={links.openArtifact} class={textLink}>
            Open Artifact
          </a>
          {locale === "en" ? "" : " "}
          {m.after}
        </Lead>
        <MoreLink href={pathFor("/features/open-artifact", locale)} label={t(locale).nav.more} />
      </div>
      <figure class="m-0 min-w-0">
        <Image src={shot} alt={m.alt} sizes="(min-width: 1200px) 672px, calc(100vw - 48px)" class="block h-auto w-full rounded-xl border" />
      </figure>
    </Band>
  );
}
