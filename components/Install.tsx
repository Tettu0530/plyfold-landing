import InstallCommand from "../islands/InstallCommand.tsx";
import { Icon } from "./icons.tsx";
import { Band, SectionTitle, textLink } from "./ui.tsx";
import { installCommands, links, t, type Locale, type OS } from "../lib/i18n.ts";

const osLabels: Record<OS, string> = { macos: "macOS", linux: "Linux", windows: "Windows" };

export function Install({ locale }: { locale: Locale }) {
  const m = t(locale).install;
  const tabs = (Object.keys(osLabels) as OS[]).map((id) => ({
    id,
    label: osLabels[id],
    ...installCommands[id],
    note: m.notes[id],
  }));
  return (
    <Band id="install" class="py-24 sm:py-30">
      <SectionTitle>{m.title}</SectionTitle>
      <div class="mt-9 max-w-[720px]">
        <InstallCommand client:visible labels={{ os: m.os, copy: m.copy, copied: m.copied }} tabs={tabs} />
        <p class="mt-5 flex gap-2.5 text-[13px] text-muted-foreground">
          <Icon name="info" class="mt-0.5" />
          <span>
            {m.unsignedBefore}
            {locale === "ja" ? "" : " "}
            <a href={links.releases} class={textLink}>
              {m.releases}
            </a>
            {locale === "ja" ? "" : " "}
            {m.unsignedAfter}
          </span>
        </p>
      </div>
    </Band>
  );
}
