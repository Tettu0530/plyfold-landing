import { useEffect, useState } from "preact/hooks";
import { CombineView, type CombineState, type Picks } from "../components/combine.tsx";
import type { DemoText } from "../lib/demo.ts";

const start: Picks = { "src/lib/cache.test.ts": [0] };

/** Combine changes, for a visitor to use: pick files or hunks, see what applies, create the candidate. */
export default function CombineDemo({ m }: { m: DemoText }) {
  const [picks, setPicks] = useState<Picks>(start);
  const [expanded, setExpanded] = useState<string[]>(["src/lib/cache.test.ts"]);
  const [state, setState] = useState<CombineState>("checked");

  // The app tries the picks shortly after they change; so does this.
  useEffect(() => {
    if (state !== "checking") return;
    const id = window.setTimeout(() => setState("checked"), 700);
    return () => window.clearTimeout(id);
  }, [state, picks]);

  return (
    <div class="rounded-[21px] bg-background">
      <CombineView
        m={m}
        picks={picks}
        expanded={expanded}
        state={state}
        onPick={(path, hunks) => {
          setPicks({ ...picks, [path]: hunks });
          setState("checking");
        }}
        onExpand={(path) => setExpanded(expanded.includes(path) ? expanded.filter((p) => p !== path) : [...expanded, path])}
        onCreate={() => setState("created")}
        onLoad={() => {
          setPicks(start);
          setState("checked");
        }}
      />
    </div>
  );
}
