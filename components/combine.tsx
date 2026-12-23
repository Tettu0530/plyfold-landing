// Combine changes, ported from the app's pane/CombineCandidates.tsx. The hero plays it on a timer;
// islands/CombineDemo.tsx lets a visitor pick.
import { button, buttonPrimary, candidateName, Patch, pressable, Spinner } from "./app.tsx";
import { Icon, type IconName } from "./icons.tsx";
import { fill, type DemoText } from "../lib/demo.ts";

type Relation = "same" | "untouched" | "both";
export interface CombineFile {
  path: string;
  relation: Relation;
  conflict?: boolean;
  hunks: { header: string; added: number; removed: number; lines: string[] }[];
}

export const combineFiles: CombineFile[] = [
  {
    path: "src/lib/cache.ts",
    relation: "both",
    conflict: true,
    hunks: [{ header: "@@ -12,6 +12,9 @@", added: 4, removed: 1, lines: ["-  return entry.value;", "+  if (stale(entry)) return undefined;"] }],
  },
  {
    path: "src/lib/cache.test.ts",
    relation: "both",
    hunks: [
      { header: "@@ -31,4 +31,9 @@", added: 5, removed: 0, lines: ['+test("keeps other cities", () => {', '+  cache.invalidate("city:oslo");', '+  expect(cache.get("lima")).toBe(lima);', "+});"] },
      { header: "@@ -58,3 +63,7 @@", added: 4, removed: 0, lines: ['+test("still expires by TTL", () => {', "+  clock.advance(TEN_MINUTES);"] },
    ],
  },
  { path: "docs/caching.md", relation: "untouched", hunks: [{ header: "@@ -0,0 +1,12 @@", added: 12, removed: 0, lines: [] }] },
  { path: "src/routes/cities.ts", relation: "same", hunks: [] },
];

const relationIcon: Record<Relation, IconName> = { same: "equal", untouched: "fileDiff", both: "split" };

/** What is taken from each file: the picked hunks' indexes. */
export type Picks = Record<string, number[]>;
export type CombineState = "picking" | "checking" | "checked" | "created";

export const hasConflict = (picks: Picks) => combineFiles.some((f) => f.conflict && picks[f.path]?.length);

const box = "m-0 shrink-0 cursor-pointer accent-current disabled:cursor-default";

export function CombineView({
  m,
  picks,
  expanded,
  state,
  onPick,
  onExpand,
  onCreate,
  onLoad,
}: {
  m: DemoText;
  picks: Picks;
  expanded: string[];
  state: CombineState;
  /** Left out in the timed demo, which sits inside an inert picture. */
  onPick?: (path: string, hunks: number[]) => void;
  onExpand?: (path: string) => void;
  onCreate?: () => void;
  onLoad?: () => void;
}) {
  const chosen = combineFiles.filter((f) => picks[f.path]?.length);
  const checking = state === "checking";
  const conflict = !checking && hasConflict(picks);
  const label: Record<Relation, string> = { same: m.same, untouched: m.untouched, both: m.both };
  return (
    <details open class="nested-surface-3 border text-left text-[13px]">
      <summary class="cursor-pointer rounded-md text-xs font-medium">{m.combine}</summary>
      <div class="mt-2 flex flex-col gap-2">
        <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-2">
          <Candidate label={m.base} name={candidateName(m, 1, "claude")} />
          <Candidate label={m.source} name={candidateName(m, 2, "codex")} />
        </div>
        <button type="button" onClick={onLoad} class={`${button} w-fit hover:bg-accent ${pressable}`}>
          <Icon name="list" size={14} />
          {m.load}
        </button>
        <fieldset class="m-0 flex min-w-0 flex-col gap-1 p-0">
          <legend class="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span>{m.filesToApply}</span>
            {(["same", "untouched", "both"] as const).map((r) => (
              <span class="flex items-center gap-1">
                <Icon name={relationIcon[r]} size={14} />
                {label[r]}
                <span class="font-mono">{combineFiles.filter((f) => f.relation === r).length}</span>
              </span>
            ))}
          </legend>
          <div class="overflow-hidden rounded-md border py-1">
            {combineFiles.map((file) => {
              const all = file.hunks.map((_, i) => i);
              const pick = picks[file.path] ?? [];
              const same = file.relation === "same";
              const split = file.hunks.length > 1;
              const open = expanded.includes(file.path);
              return (
                <div class={`flex min-w-0 flex-col ${same ? "text-muted-foreground" : ""}`}>
                  <div class="flex min-w-0 items-center gap-2 px-2 py-1 hover:bg-accent">
                    <input
                      type="checkbox"
                      aria-label={file.path}
                      disabled={same}
                      checked={pick.length > 0 && pick.length === all.length}
                      indeterminate={pick.length > 0 && pick.length < all.length}
                      onChange={(e) => onPick?.(file.path, e.currentTarget.checked ? all : [])}
                      class={box}
                    />
                    {split ? (
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-label={m.showHunks}
                        onClick={() => onExpand?.(file.path)}
                        class={`flex size-5 shrink-0 items-center justify-center rounded hover:bg-accent ${pressable}`}
                      >
                        <Icon name="chevronRight" size={14} class={`transition-transform ${open ? "rotate-90" : ""}`} />
                      </button>
                    ) : (
                      <span class="size-5 shrink-0" />
                    )}
                    <span class="min-w-0 grow font-mono text-xs break-all">{file.path}</span>
                    <span class="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
                      {split && <span class="hidden sm:inline">{fill(m.hunks, { n: file.hunks.length })}</span>}
                      <span title={label[file.relation]}>
                        <Icon name={relationIcon[file.relation]} size={14} />
                        <span class="sr-only">{label[file.relation]}</span>
                      </span>
                      {pick.length > 0 && <Outcome m={m} checking={checking} conflict={!!file.conflict} />}
                    </span>
                  </div>
                  {split && open && (
                    <div class="demo-in flex flex-col gap-1 py-1 pr-2 pl-9">
                      {file.hunks.map((hunk, i) => (
                        <label class="flex min-w-0 cursor-pointer items-start gap-2 rounded-md border p-1.5">
                          <input
                            type="checkbox"
                            checked={pick.includes(i)}
                            onChange={(e) => onPick?.(file.path, e.currentTarget.checked ? [...pick, i].sort() : pick.filter((x) => x !== i))}
                            class={`mt-0.5 ${box}`}
                          />
                          <span class="flex min-w-0 grow flex-col gap-1">
                            <span class="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                              <span class="min-w-0 truncate">{hunk.header}</span>
                              <span class="ml-auto shrink-0 text-working">+{hunk.added}</span>
                              <span class="shrink-0 text-error">−{hunk.removed}</span>
                            </span>
                            <Patch lines={hunk.lines} />
                          </span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>
        <div class="flex min-h-7 flex-wrap items-center gap-2" role={onPick && "status"}>
          {state === "created" ? (
            <>
              <span class="text-xs">{m.ready}</span>
              <span class={button}>
                <Icon name="gitBranch" size={14} />
                {m.diff}
              </span>
            </>
          ) : (
            chosen.length > 0 && (
              <>
                <button type="button" class={`${buttonPrimary} ${pressable}`} disabled={conflict || checking} onClick={onCreate}>
                  <Icon name="merge" size={14} />
                  {m.create}
                </button>
                <span class="text-xs text-muted-foreground">{conflict ? m.clear : fill(m.files, { n: chosen.length })}</span>
              </>
            )
          )}
        </div>
      </div>
    </details>
  );
}

/** The select of a candidate, drawn: the example has only these two. */
function Candidate({ label, name }: { label: string; name: string }) {
  return (
    <div class="flex min-w-0 flex-col gap-1 text-xs">
      {label}
      <span class="flex h-8 items-center justify-between gap-2 rounded-md border border-input bg-input/30 px-3">
        <span class="truncate">{name}</span>
        <Icon name="chevronDown" class="opacity-50" />
      </span>
    </div>
  );
}

function Outcome({ m, checking, conflict }: { m: DemoText; checking: boolean; conflict: boolean }) {
  if (checking) return <Spinner class="text-muted-foreground" />;
  return (
    <span class={`flex items-center gap-1 ${conflict ? "text-error" : "text-working"}`}>
      <Icon name={conflict ? "alert" : "check"} size={14} />
      {conflict ? m.conflicts : m.applies}
    </span>
  );
}
