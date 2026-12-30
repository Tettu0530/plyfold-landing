import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { AntigravityMark, Icon, type IconName } from "../components/icons.tsx";
import { agentLinks } from "../components/agentLinks.ts";

type Link = { icon: string; title: string; desc: string; href: string };

export interface NavMenuProps {
  label: string;
  /** The docs: a plain link after the menus */
  docs: { label: string; desc: string; href: string };
  features: { label: string; items: Link[] };
  agents: {
    label: string;
    adapter: string;
    registry: string;
    more: string;
    guide: string;
    guideHref: string;
    /** The agents page; each agent links to its section. */
    agentHref: string;
    registryHref: string;
  };
  resources: { label: string; items: Link[]; latestLabel: string; latestTitle: string; latestDesc: string; releasesHref: string };
}

const CLOSE_DELAY = 140;

/**
 * Header navigation with a mega menu: hovering (or focusing) a trigger opens one large card under
 * the header; moving between triggers slides the card's content left or right and cross-fades it.
 */
export default function NavMenu(props: NavMenuProps) {
  const sections = [
    { id: "features", label: props.features.label },
    { id: "agents", label: props.agents.label },
    { id: "resources", label: props.resources.label },
  ];
  const [active, setActive] = useState<number | null>(null);
  // When the card opens from closed, its content appears in place; it only slides between triggers.
  const [instant, setInstant] = useState(true);
  const closeTimer = useRef<number | undefined>(undefined);
  const root = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  // Focus returned to a trigger by Escape should not reopen the menu.
  const skipFocusOpen = useRef(false);
  // Each panel's height, kept current by a ResizeObserver; the card follows the active one.
  const [heights, setHeights] = useState<number[]>([]);

  function open(i: number) {
    window.clearTimeout(closeTimer.current);
    setInstant(active === null);
    setActive(i);
  }
  function scheduleClose() {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActive(null), CLOSE_DELAY);
  }
  function close() {
    window.clearTimeout(closeTimer.current);
    setActive(null);
  }

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        skipFocusOpen.current = true;
        root.current?.querySelector<HTMLButtonElement>(`[data-trigger="${active}"]`)?.focus();
        skipFocusOpen.current = false;
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [active]);

  // After the first frame of an open, let later switches animate.
  useEffect(() => {
    if (!instant) return;
    const id = requestAnimationFrame(() => setInstant(false));
    return () => cancelAnimationFrame(id);
  }, [instant, active]);

  useLayoutEffect(() => {
    const measure = () => setHeights(panels.current.map((el) => el?.offsetHeight ?? 0));
    measure();
    const ro = new ResizeObserver(measure);
    for (const el of panels.current) if (el) ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const height = active === null ? heights[0] : heights[active];

  const isOpen = active !== null;

  return (
    <div
      ref={root}
      class="relative hidden self-stretch md:flex"
      onMouseEnter={() => window.clearTimeout(closeTimer.current)}
      onMouseLeave={scheduleClose}
      onFocusOut={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node)) scheduleClose();
      }}
    >
      <nav aria-label={props.label} class="flex items-center gap-1">
        {sections.map((s, i) => (
          <button
            type="button"
            data-trigger={i}
            aria-expanded={active === i}
            aria-controls={`menu-${s.id}`}
            onMouseEnter={() => open(i)}
            onFocus={() => {
              if (!skipFocusOpen.current) open(i);
            }}
            onClick={() => (active === i ? close() : open(i))}
            class="flex h-8 cursor-pointer items-center gap-1 rounded-full px-2.5 text-sm text-muted-foreground lg:px-3 transition-colors hover:text-foreground aria-expanded:bg-secondary aria-expanded:text-foreground"
          >
            {s.label}
            <span class={`transition-transform duration-200 ${active === i ? "rotate-180" : ""}`}>
              <Icon name="chevronDown" size={14} />
            </span>
          </button>
        ))}
        <a
          href={props.docs.href}
          onMouseEnter={scheduleClose}
          onFocus={close}
          class="flex h-8 items-center rounded-full px-2.5 text-sm whitespace-nowrap lg:px-3 text-muted-foreground transition-colors hover:text-foreground"
        >
          {props.docs.label}
        </a>
      </nav>

      {/* The card. pt-2 is a hover bridge between the triggers and the card. */}
      <div
        class={`absolute top-full -left-3 pt-2 transition-[opacity,transform] duration-150 ease-out ${
          isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div class="w-[min(680px,calc(100vw-144px))] overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/50">
          <div
            class="relative"
            style={{
              height: height === undefined ? undefined : `${height}px`,
              transition: instant ? "none" : "height 260ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {sections.map((s, i) => {
              const offset = active === null ? 0 : i - active;
              return (
                <div
                  ref={(el) => {
                    panels.current[i] = el;
                  }}
                  id={`menu-${s.id}`}
                  aria-hidden={active !== i}
                  inert={active !== i}
                  style={{
                    position: "absolute",
                    inset: "0 0 auto 0",
                    transform: `translateX(${Math.sign(offset) * 40}px)`,
                    opacity: offset === 0 && isOpen ? 1 : 0,
                    transition: instant
                      ? "none"
                      : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out",
                    pointerEvents: active === i ? "auto" : "none",
                  }}
                >
                  {s.id === "features" && <FeaturesPanel {...props.features} onPick={close} />}
                  {s.id === "agents" && <AgentsPanel {...props.agents} />}
                  {s.id === "resources" && <ResourcesPanel {...props.resources} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ItemLink({ item, onClick }: { item: Link; onClick?: () => void }) {
  const external = item.href.startsWith("http");
  return (
    <a
      href={item.href}
      onClick={onClick}
      {...(external ? { rel: "noopener" } : {})}
      class="group/item flex gap-3 rounded-lg p-3 transition-colors hover:bg-secondary focus-visible:bg-secondary"
    >
      <span class="flex size-9 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors group-hover/item:text-foreground">
        <Icon name={item.icon as IconName} />
      </span>
      <span class="min-w-0">
        <span class="block text-sm font-medium text-foreground">{item.title}</span>
        <span class="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{item.desc}</span>
      </span>
    </a>
  );
}

function FeaturesPanel({ items, onPick }: { items: Link[]; onPick: () => void }) {
  return (
    <div class="grid grid-cols-2 gap-1 p-2">
      {items.map((item, i) => (
        // An odd last item spans both columns.
        <div class={items.length % 2 === 1 && i === items.length - 1 ? "col-span-2" : ""}>
          <ItemLink item={item} onClick={onPick} />
        </div>
      ))}
    </div>
  );
}

function AgentsPanel(p: NavMenuProps["agents"]) {
  const agents = agentLinks(p.adapter, p.registry);
  return (
    <div class="p-2">
      <div class="grid grid-cols-2 gap-1">
        {agents.map((a) => (
          <a href={`${p.agentHref}#${a.id}`} class="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-secondary focus-visible:bg-secondary">
            <span class="flex size-9 shrink-0 items-center justify-center rounded-md border bg-background">
              {a.logo ? <img src={a.logo} alt="" width={20} height={20} class="size-5" /> : <AntigravityMark size={20} />}
            </span>
            <span>
              <span class="block text-sm font-medium">{a.name}</span>
              <span class="block font-mono text-xs text-muted-foreground">{a.how}</span>
            </span>
          </a>
        ))}
      </div>
      <div class="mt-2 flex items-center gap-1 border-t px-1 pt-2 text-[13px]">
        <a href={p.registryHref} rel="noopener" class="flex items-center gap-2 rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Icon name="plus" size={14} />
          {p.more}
        </a>
        <a href={p.guideHref} class="ml-auto flex items-center gap-2 rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          {p.guide}
          <Icon name="arrowRight" size={14} />
        </a>
      </div>
    </div>
  );
}

function ResourcesPanel(p: NavMenuProps["resources"]) {
  return (
    <div class="grid grid-cols-2 gap-1 p-2">
      {p.items.map((item) => (
        <ItemLink item={item} />
      ))}
      <a
        href={p.releasesHref}
        rel="noopener"
        class="flex gap-3 rounded-lg border bg-background p-3 transition-colors hover:bg-secondary focus-visible:bg-secondary"
      >
        <span class="flex size-9 shrink-0 items-center justify-center rounded-md border text-muted-foreground">
          <Icon name="package" />
        </span>
        <span class="min-w-0">
          <span class="flex items-baseline gap-2 text-sm font-medium">
            {p.latestLabel}
            <span class="font-mono text-foreground">{p.latestTitle}</span>
          </span>
          <span class="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{p.latestDesc}</span>
        </span>
      </a>
    </div>
  );
}
