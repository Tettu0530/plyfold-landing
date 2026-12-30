import { Image } from "@nowaki-dev/runtime/image";
import compareCandidates from "../assets/compare-candidates.png?image";
import sideChat from "../assets/side-chat.png?image";
import openArtifact from "../assets/open-artifact.png?image";
import panes from "../assets/screens/panes.png?image";
import composer from "../assets/screens/composer.png?image";
import gitAndDiffs from "../assets/screens/git-and-diffs.png?image";
import profiles from "../assets/screens/profiles.png?image";
import usageLimits from "../assets/screens/usage-limits.png?image";
import browserPane from "../assets/screens/browser-pane.png?image";
import { Demo } from "./Demo.tsx";
import { Icon } from "./icons.tsx";
import { Rich } from "./Page.tsx";
import { Title } from "./ui.tsx";
import type { Locale } from "../lib/i18n.ts";
import type { ScreenFile, Section, Shot } from "../lib/sections.ts";

const screens: Record<ScreenFile, typeof panes> = {
  "compare-candidates": compareCandidates,
  "side-chat": sideChat,
  "open-artifact": openArtifact,
  panes,
  composer,
  "git-and-diffs": gitAndDiffs,
  profiles,
  "usage-limits": usageLimits,
  "browser-pane": browserPane,
};

/** A screenshot at full width; the composer crop stays at its own, smaller size. */
/** On a phone, a table of four columns has less room beside its short cells than one of three. */
const fitPad = (columns: string[]) => (columns.length > 3 ? "px-1.5 text-[13px] sm:text-sm" : "px-3");

export function ShotFigure({ shot, eager = false }: { shot: Shot; eager?: boolean }) {
  const narrow = shot.file === "composer";
  return (
    <figure class={`m-0 ${narrow ? "max-w-[476px]" : ""}`}>
      <Image
        src={screens[shot.file]}
        alt={shot.alt}
        loading={eager ? "eager" : "lazy"}
        sizes={narrow ? "476px" : "(min-width: 1200px) 1136px, calc(100vw - 48px)"}
        class="block h-auto w-full rounded-xl border"
      />
      {shot.caption && <figcaption class="mt-3 text-[13px] text-muted-foreground">{shot.caption}</figcaption>}
    </figure>
  );
}

/** Shortcut keys as key caps; groups are separated by two spaces. System font, since Geist has no proper ⇧. */
function Keys({ text }: { text: string }) {
  return (
    <span class="flex flex-wrap gap-1.5">
      {text.split("  ").map((k) => (
        <kbd class="inline-flex h-6 items-center rounded-md border bg-card px-1.5 [font-family:system-ui,-apple-system,sans-serif] text-[13px] font-medium tracking-wide">{k}</kbd>
      ))}
    </span>
  );
}

function SectionHeading({ children }: { children: string }) {
  return <h2 class="text-2xl font-semibold tracking-[-0.02em] sm:text-[28px]"><Title text={children} /></h2>;
}

export function Sections({ sections, locale }: { sections: Section[]; locale: Locale }) {
  return (
    <div class="flex flex-col gap-16">
      {sections.map((s) => {
        switch (s.kind) {
          case "steps":
            return (
              <section>
                <SectionHeading>{s.title}</SectionHeading>
                <ol class="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
                  {s.items.map((item, i) => (
                    <li class="bg-background px-5 py-6">
                      <span class="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <h3 class="mt-3 text-[15px] font-semibold">
                        <Rich text={item.title} />
                      </h3>
                      <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
                        <Rich text={item.body} />
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          case "list":
            return (
              <section class="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                <SectionHeading>{s.title}</SectionHeading>
                <div>
                  <ul class="flex flex-col gap-2.5 text-sm">
                    {s.items.map((item) => (
                      <li class="flex items-start gap-2.5">
                        <Icon name="check" size={14} class="mt-[3px] shrink-0 text-muted-foreground" />
                        <span>
                          <Rich text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {s.note && <p class="mt-5 text-sm text-muted-foreground">{s.note}</p>}
                </div>
              </section>
            );
          case "table":
            return (
              <section>
                <SectionHeading>{s.title}</SectionHeading>
                <div class="mt-8 overflow-x-auto rounded-xl border">
                  <table class={`w-full border-collapse text-left text-sm ${s.fit ? "" : "min-w-[560px]"}`}>
                    <thead>
                      <tr class="border-b bg-card">
                        {s.columns.map((c) => (
                          <th scope="col" class={`py-3 font-medium text-muted-foreground ${s.fit ? `${fitPad(s.columns)} first:pl-4 sm:px-5 sm:first:pl-5 [html:lang(zh-CN)_&]:break-keep` : "px-5"}`}>
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.rows.map((row) => (
                        <tr class="border-b last:border-b-0">
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th scope="row" class={`py-3.5 align-top font-medium ${s.keys ? "px-5 whitespace-nowrap" : s.fit ? "px-3 pl-4 sm:px-5" : "min-w-44 px-5 sm:whitespace-nowrap"}`}>
                                {s.keys ? <Keys text={cell} /> : <Rich text={cell} />}
                              </th>
                            ) : (
                              <td class={`py-3.5 align-top leading-relaxed text-muted-foreground ${s.fit ? `${fitPad(s.columns)} whitespace-nowrap sm:px-5` : "min-w-44 px-5"}`}>
                                <Rich text={cell} />
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {s.note && <p class="mt-4 text-[13px] text-muted-foreground">{s.note}</p>}
              </section>
            );
          case "shot":
            return <ShotFigure shot={s.shot} />;
          case "demo":
            return <Demo name={s.demo} locale={locale} />;
          case "callout":
            return (
              <p class="flex items-start gap-3 rounded-xl border bg-card px-5 py-4 text-sm leading-relaxed">
                <Icon name="info" size={16} class="mt-0.5 shrink-0 text-muted-foreground" />
                <span>
                  <Rich text={s.body} />
                </span>
              </p>
            );
        }
      })}
    </div>
  );
}
