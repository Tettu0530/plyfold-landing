import { useEffect, useId, useRef, useState } from "preact/hooks";
import { Icon } from "../components/icons.tsx";

/** One section of a page: path, page title, heading, anchor, plain text. */
interface Section { p: string; t: string; h: string; a: string; x: string }
interface Hit { section: Section; from: number; score: number }

export interface DocSearchProps {
  index: string;
  base: string;
  m: { search: string; hint: string; none: string; loading: string; failed: string; close: string };
}

const fold = (s: string) => s.normalize("NFKC").toLowerCase();

function find(sections: Section[], query: string): Hit[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const hits: Hit[] = [];
  for (const section of sections) {
    const title = fold(section.t), head = fold(section.h), text = fold(section.x);
    let score = 0;
    let all = true;
    for (const w of words) {
      const s = (title.includes(w) ? (section.h ? 3 : 12) : 0) + (head.includes(w) ? 8 : 0) + (text.includes(w) ? 2 : 0);
      if (!s) { all = false; break; }
      score += s;
    }
    if (all) hits.push({ section, from: text.indexOf(words[0]!), score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 12);
}

/** Search over the docs, in the browser: the index is one JSON file, read when the search is first opened. */
export default function DocSearch({ index, base, m }: DocSearchProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [sections, setSections] = useState<Section[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const id = useId();
  const hits = sections ? find(sections, query) : [];

  async function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    if (sections) return;
    try {
      const res = await fetch(index);
      if (!res.ok) throw new Error(String(res.status));
      setSections(await res.json());
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Both the desktop and the phone search are on the page: only the visible one answers
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k" && opener.current?.offsetParent) {
        e.preventDefault();
        void open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    list.current?.children[at]?.scrollIntoView({ block: "nearest" });
  }, [at]);

  const href = (s: Section) => `${base.replace(/\/$/, "")}${s.p}${s.a ? `#${s.a}` : ""}`;

  function onKeyDown(e: KeyboardEvent) {
    if (e.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (hits.length) setAt((at + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length);
    } else if (e.key === "Enter" && hits[at]) {
      e.preventDefault();
      dialog.current?.close();
      location.href = href(hits[at].section);
    }
  }

  return (
    <>
      <button
        ref={opener}
        type="button"
        onClick={open}
        class="flex h-9 w-full cursor-pointer items-center gap-2 rounded-lg border bg-card px-3 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <Icon name="search" size={14} />
        {m.search}
        <kbd class="ml-auto font-mono text-[11px]">⌘K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label={m.search}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        class="mx-auto mt-[12vh] w-[min(620px,calc(100vw-2rem))] overflow-hidden rounded-xl border bg-popover p-0 text-foreground shadow-2xl backdrop:bg-black/60"
      >
        <div class="flex h-12 items-center gap-3 border-b px-4">
          <span class="text-muted-foreground"><Icon name="search" size={16} /></span>
          <input
            type="text"
            role="combobox"
            aria-label={m.search}
            aria-expanded={hits.length > 0}
            aria-controls={`${id}-list`}
            aria-activedescendant={hits[at] ? `${id}-${at}` : undefined}
            autocomplete="off"
            autofocus
            placeholder={m.search}
            value={query}
            onInput={(e) => { setQuery(e.currentTarget.value); setAt(0); }}
            onKeyDown={onKeyDown}
            class="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-[15px]"
          />
          <button type="button" onClick={() => dialog.current?.close()} aria-label={m.close} class="flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground">
            <Icon name="x" size={16} />
          </button>
        </div>
        {hits.length > 0 ? (
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label={m.search} class="max-h-[56vh] overflow-y-auto p-1.5">
            {hits.map(({ section, from }, i) => {
              const start = Math.max(0, from - 24);
              return (
                <li id={`${id}-${i}`} role="option" aria-selected={i === at} onMouseMove={() => i !== at && setAt(i)} class="rounded-lg aria-selected:bg-secondary">
                  <a href={href(section)} tabIndex={-1} onClick={() => dialog.current?.close()} class="block px-3 py-2">
                    <span class="block text-sm font-medium">
                      {section.t}
                      {section.h && <span class="font-normal text-muted-foreground"> / {section.h}</span>}
                    </span>
                    {section.x && (
                      <span class="mt-0.5 block truncate text-[13px] text-muted-foreground">
                        {start > 0 && "…"}
                        {section.x.slice(start, start + 110)}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p role="status" class="px-4 py-8 text-center text-sm text-muted-foreground">
            {failed ? m.failed : !sections ? m.loading : query.trim() ? m.none : m.hint}
          </p>
        )}
      </dialog>
    </>
  );
}
