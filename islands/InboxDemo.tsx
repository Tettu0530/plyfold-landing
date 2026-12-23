import { useEffect, useRef, useState } from "preact/hooks";
import { BarIcons, pressable, StatusIcon, type Status } from "../components/app.tsx";
import { Icon, type IconName } from "../components/icons.tsx";
import { fill, type DemoText } from "../lib/demo.ts";

interface Item {
  id: string;
  /** The line over the session: a workflow or a comparison. */
  group?: { icon: IconName; title: string };
  session: string;
  status: Status;
  icon: IconName;
  color: string;
  text: string;
  age: string;
  choices: string[];
}

/** The Needs you popover under the title bar, with one request of each kind. Answering one removes it, as in the app. */
export default function InboxDemo({ m }: { m: DemoText }) {
  const ago = (n: number) => fill(m.minutes, { n });
  const items: Item[] = [
    { id: "permission", session: m.other[1]!, status: "awaiting", icon: "shield", color: "text-permission", text: "npm install date-fns", age: m.now, choices: [m.allowOnce, m.allowAlways, m.deny] },
    { id: "question", session: m.other[0]!, status: "awaiting", icon: "question", color: "text-permission", text: m.question, age: ago(3), choices: m.answers },
    { id: "workflow", group: { icon: "network", title: m.wfTitle }, session: m.other[0]!, status: "working", icon: "network", color: "text-permission", text: fill(m.wfAsk, { t: m.wfTitle }), age: ago(4), choices: [m.allow, m.deny] },
    { id: "check", group: { icon: "columns3", title: m.title }, session: m.title, status: "idle", icon: "circleX", color: "text-error", text: m.checksFailed, age: ago(9), choices: [m.markRead] },
  ];
  const [gone, setGone] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const reset = useRef<HTMLButtonElement>(null);
  const left = items.length - gone.length;

  // The pressed button goes away with its row: once it has, move focus to the next request, or to Bring them back.
  useEffect(() => {
    if (gone.length) (list.current?.querySelector<HTMLButtonElement>(":scope > section:not([inert]) button") ?? reset.current)?.focus({ preventScroll: true });
  }, [gone]);

  return (
    <div class="overflow-hidden rounded-xl border bg-background text-left text-[13px]">
      <div class="flex h-11 items-center justify-end border-b" aria-hidden="true">
        <BarIcons waiting={left} inboxOpen />
      </div>
      <div class="relative grid min-h-[440px] grid-cols-1 justify-items-end p-2 sm:pr-11">
        <div ref={list} class="nested-surface-1.5 flex w-96 max-w-full flex-col self-start border bg-popover shadow-md">
          <p class="flex px-2 pt-1 pb-1.5 text-xs font-medium text-muted-foreground">
            {m.needsYou}
            <span class="sr-only" aria-live="polite">
              {" "}
              {left}
            </span>
          </p>
          {items.map((item, i) => {
            const away = gone.includes(item.id);
            const first = items.findIndex((x) => !gone.includes(x.id)) === i;
            return (
              <section inert={away} aria-label={item.session} class={`collapsible ${away ? "opacity-0" : "is-open"}`}>
                <div class="overflow-hidden">
                  <div class={`flex flex-col gap-0.5 py-1 ${first ? "" : "border-t"}`}>
                    {item.group && (
                      <p class="flex min-w-0 items-center gap-1.5 px-2 pt-0.5 text-xs text-muted-foreground">
                        <Icon name={item.group.icon} size={14} />
                        <span class="truncate font-medium">{item.group.title}</span>
                      </p>
                    )}
                    <p class="flex min-w-0 items-center gap-1.5 px-2 pt-0.5 text-xs text-muted-foreground">
                      <StatusIcon status={item.status} size={12} />
                      <span class="truncate">{item.session}</span>
                    </p>
                    <div class="flex flex-col rounded-md focus-within:bg-accent/60 hover:bg-accent/60">
                      <div class="flex min-w-0 items-start gap-2 px-2 py-1">
                        <Icon name={item.icon} size={14} class={`mt-0.5 ${item.color}`} />
                        <span class="min-w-0 grow">{item.text}</span>
                        <span class="shrink-0 font-mono text-xs leading-5 text-muted-foreground">{item.age}</span>
                      </div>
                      <div class="flex flex-wrap gap-1 pb-1 pl-7.5">
                        {item.choices.map((c) => (
                          <button type="button" onClick={() => setGone([...gone, item.id])} class={`max-w-full truncate rounded-md border px-2 py-0.5 text-xs hover:bg-accent ${pressable}`}>
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
          {left === 0 && (
            <div class="demo-in flex flex-col items-start gap-2 px-2 pb-2 text-muted-foreground">
              {m.empty}
              <button ref={reset} type="button" onClick={() => setGone([])} class={`rounded-md border px-2 py-0.5 text-xs text-foreground hover:bg-accent ${pressable}`}>
                {m.reset}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
