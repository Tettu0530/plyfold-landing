import { useEffect, useRef, useState } from "preact/hooks";
import { AntigravityMark, Icon, type IconName } from "../components/icons.tsx";
import { agentLinks } from "../components/agentLinks.ts";
import type { NavMenuProps } from "./NavMenu.tsx";

export interface MobileMenuProps extends NavMenuProps {
  openLabel: string;
  closeLabel: string;
}

/**
 * The header navigation below md: a menu button that opens a full-width sheet under the header
 * with the same three groups as the mega menu.
 */
export default function MobileMenu(props: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    // Close when the viewport grows into the desktop layout.
    const mq = window.matchMedia("(min-width: 48rem)");
    const onWide = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    // Keep the page behind the sheet from scrolling.
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  // Any link in the sheet closes it (in-page anchors don't navigate away).
  const onSheetClick = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  };

  const agents = agentLinks(props.agents.adapter, props.agents.registry);

  return (
    <div class="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? props.closeLabel : props.openLabel}
        onClick={() => setOpen(!open)}
        class="flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground aria-expanded:bg-secondary aria-expanded:text-foreground"
      >
        <Icon name={open ? "x" : "menu"} size={18} />
      </button>

      <div
        id="mobile-menu"
        // Anchored to the header (sticky, with backdrop-filter, so it is the containing block).
        ref={sheet}
        inert={!open}
        onClick={onSheetClick}
        class={`absolute inset-x-0 top-full h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain bg-background transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <nav aria-label={props.label} class="mx-auto max-w-6xl px-4 pt-2 pb-10">
          <Group label={props.features.label}>
            {props.features.items.map((item) => (
              <Row href={item.href} icon={item.icon as IconName} title={item.title} />
            ))}
          </Group>

          <Group label={props.agents.label}>
            {agents.map((a) => (
              <li>
                <a
                  href={`${props.agents.agentHref}#${a.id}`}
                  class="flex min-h-11 items-center gap-3 rounded-md px-2 text-[15px] transition-colors hover:bg-secondary"
                >
                  <span class="flex size-7 shrink-0 items-center justify-center rounded-md border bg-card">
                    {a.logo ? <img src={a.logo} alt="" width={16} height={16} class="size-4" /> : <AntigravityMark size={16} />}
                  </span>
                  {a.name}
                </a>
              </li>
            ))}
            <Row href={props.agents.guideHref} icon="arrowRight" title={props.agents.guide} muted />
          </Group>

          <Group label={props.resources.label}>
            <Row href={props.docs.href} icon="book" title={props.docs.label} />
            {props.resources.items.map((item) => (
              <Row href={item.href} icon={item.icon as IconName} title={item.title} />
            ))}
            <Row href={props.resources.releasesHref} icon="package" title={props.resources.latestTitle} />
          </Group>
        </nav>
      </div>
    </div>
  );
}

function Group({ label, children }: { label: string; children: preact.ComponentChildren }) {
  return (
    <section class="border-b py-3 last:border-b-0">
      <p class="px-2 pb-1 text-xs font-medium text-muted-foreground">{label}</p>
      <ul>{children}</ul>
    </section>
  );
}

function Row({ href, icon, title, muted }: { href: string; icon: IconName; title: string; muted?: boolean }) {
  const external = href.startsWith("http");
  return (
    <li>
      <a
        href={href}
        rel={external ? "noopener" : undefined}
        class={`flex min-h-11 items-center gap-3 rounded-md px-2 text-[15px] transition-colors hover:bg-secondary ${
          muted ? "text-muted-foreground hover:text-foreground" : ""
        }`}
      >
        <span class="flex size-7 shrink-0 items-center justify-center text-muted-foreground">
          <Icon name={icon} size={16} />
        </span>
        {title}
      </a>
    </li>
  );
}
