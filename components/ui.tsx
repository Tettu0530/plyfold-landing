import type { ComponentChildren } from "preact";
import { Icon } from "./icons.tsx";

// shadcn-style class recipes, kept here so every button reads the same.
export const pillPrimary =
  "inline-flex items-center gap-2 rounded-full bg-foreground font-medium text-primary-foreground transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2";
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

/** A full-width band separated from the previous one by a hairline. */
export function Band({ id, class: className = "", children }: { id?: string; class?: string; children: ComponentChildren }) {
  return (
    <section id={id} class="scroll-mt-16 border-t">
      <Container class={className}>{children}</Container>
    </section>
  );
}

export function SectionTitle({ children, class: className = "" }: { children: ComponentChildren; class?: string }) {
  return (
    <h2 class={`text-[34px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl sm:leading-[1.05] ${className}`}>
      {children}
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
