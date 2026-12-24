import { AntigravityMark } from "./icons.tsx";
import { Logo } from "./app.tsx";

export type Racer = "claude" | "codex" | "opencode" | "antigravity";
export const racerName: Record<Racer, string> = { claude: "Claude Code", codex: "Codex", opencode: "OpenCode", antigravity: "Antigravity" };

export function RacerLogo({ agent, size }: { agent: Racer; size: number }) {
  return <span class="pointer-events-none flex shrink-0">{agent === "antigravity" ? <AntigravityMark size={size} /> : <Logo agent={agent} size={size} />}</span>;
}

/** A diff as the app draws it. `part` (0 to 1) shows only the beginning, as if it were being typed. */
export function Code({ lines, part = 1 }: { lines: readonly string[]; part?: number }) {
  let left = Math.ceil(lines.join("").length * part);
  const shown: string[] = [];
  for (const line of lines) {
    if (part < 1 && left <= 0) break;
    shown.push(part < 1 ? line.slice(0, left) : line);
    left -= line.length;
  }
  return (
    <code aria-hidden="true" class="block shrink-0 overflow-hidden font-mono text-[10px] leading-4 sm:text-[11px] sm:leading-[18px]">
      {shown.map((line) => (
        <span
          class={`block min-h-4 px-1 whitespace-pre sm:min-h-[18px] ${
            line.startsWith("+") ? "bg-working/10 text-working" : line.startsWith("-") ? "bg-error/10 text-error" : "text-muted-foreground"
          }`}
        >
          {line}
        </span>
      ))}
    </code>
  );
}
