import type { ComponentChildren } from "preact";
import { Icon } from "./icons.tsx";
import { pieces } from "../lib/phrases.ts";

// shadcn-style class recipes, kept here so every button reads the same.
export const pillPrimary =
  "inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground whitespace-nowrap font-medium text-primary-foreground transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2";
export const pillGhost =
  "inline-flex items-center gap-2 rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2";
export const pillOutline =
  "inline-flex items-center gap-2 rounded-full border transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2";
export const iconButton =
  "flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2";
export const textLink = "text-foreground underline underline-offset-3 hover:text-muted-foreground";

/** A quiet link from a home section to its own page. */
export function MoreLink({ href, label, class: className = "mt-8" }: { href: string; label: string; class?: string }) {
  return (
    <a href={href} class={`group inline-flex items-center gap-1.5 text-sm font-medium ${className}`}>
      {label}
      <span class="transition-transform group-hover:translate-x-0.5">
        <Icon name="arrowRight" size={14} />
      </span>
    </a>
  );
}

export function Container({ class: className = "", children }: { class?: string; children: ComponentChildren }) {
  return <div class={`mx-auto max-w-[1200px] px-6 sm:px-8 ${className}`}>{children}</div>;
}

/** A band on the page's grid: a hairline above, the column's lines at its sides, a cross where they meet.
 * `flush` leaves out the side padding, for cells that run to the lines. */
export function Band({ id, class: className = "", flush = false, children }: { id?: string; class?: string; flush?: boolean; children: ComponentChildren }) {
  return (
    <section id={id} class="scroll-mt-16 border-t">
      <div class="frame relative mx-auto max-w-[1200px] xl:border-x">
        <div class={`${flush ? "" : "px-6 sm:px-8"} ${className}`}>{children}</div>
      </div>
    </section>
  );
}

/** A headline's text. English wraps between sentences first; Japanese and Chinese after 、 and 。, then between phrases, in every
 * browser (CSS alone does this only in Chromium). */
export function Title({ text }: { text: string }) {
  const locale = /[ぁ-ヶ]/.test(text) ? "ja" : /[一-鿿]/.test(text) ? "zh-CN" : "en";
  if (locale === "en") {
    return (
      <>
        {text.split(/(?<=[.?!]) /).map((sentence, i) => (
          <>
            {i > 0 && " "}
            <span class="inline-block">{sentence}</span>
          </>
        ))}
      </>
    );
  }
  return (
    <>
      {text.split(/(?<=[、。，？！])/).map((clause) => (
        <span class="inline-block wrap-anywhere break-keep">
          {pieces(locale, clause).map((piece, i) => (
            <>
              {i > 0 && <wbr />}
              {piece}
            </>
          ))}
        </span>
      ))}
    </>
  );
}

export function SectionTitle({ children, class: className = "" }: { children: string; class?: string }) {
  return (
    <h2 class={`text-[min(34px,9.4vw)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl sm:leading-[1.05] ${className}`}>
      <Title text={children} />
    </h2>
  );
}

export function Lead({ children, class: className = "" }: { children: ComponentChildren; class?: string }) {
  return <p class={`mt-5 text-[17px] leading-relaxed text-muted-foreground ${className}`}>{children}</p>;
}

export function CheckList({ items, inline = false }: { items: readonly string[]; inline?: boolean }) {
  return (
    <ul
      class={
        inline
          ? "flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground"
          : "mt-7 flex flex-col gap-2.5 text-sm text-muted-foreground"
      }
    >
      {items.map((item) => (
        <li class="flex items-start gap-2.5">
          <Icon name="check" size={14} class="mt-[3px]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
