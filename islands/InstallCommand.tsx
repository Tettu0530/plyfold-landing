import { useState } from "preact/hooks";

type OS = "macos" | "linux" | "windows";

export interface InstallCommandProps {
  labels: { os: string; copy: string; copied: string };
  tabs: { id: OS; label: string; prompt: string; command: string; note: string }[];
}

/** OS tabs over a copyable install command. Server-rendered on macOS; hydrates when visible. */
export default function InstallCommand({ labels, tabs }: InstallCommandProps) {
  const [os, setOs] = useState<OS>("macos");
  const [copied, setCopied] = useState(false);
  const current = tabs.find((t) => t.id === os) ?? tabs[0]!;

  async function copy() {
    try {
      await navigator.clipboard.writeText(current.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard refused (permissions, insecure context): the command stays selectable.
    }
  }

  return (
    <div>
      <div role="tablist" aria-label={labels.os} class="flex gap-1">
        {tabs.map((tab) => (
          <button
            type="button"
            role="tab"
            id={`os-${tab.id}`}
            aria-selected={tab.id === os}
            aria-controls="install-panel"
            onClick={() => {
              setOs(tab.id);
              setCopied(false);
            }}
            class="h-8 cursor-pointer rounded-full px-3.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground aria-selected:bg-secondary aria-selected:text-foreground"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div id="install-panel" role="tabpanel" aria-labelledby={`os-${os}`}>
        <div class="mt-2 flex h-13 items-center gap-3 rounded-xl border bg-card pr-2 pl-4 font-mono text-[13px]">
          <span aria-hidden="true" class="text-muted-foreground">
            {current.prompt}
          </span>
          <code class="min-w-0 flex-1 truncate">{current.command}</code>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? labels.copied : labels.copy}
            class="flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              {copied ? (
                <path d="M20 6 9 17l-5-5" />
              ) : (
                <>
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </>
              )}
            </svg>
          </button>
        </div>
        <p class="mt-3 text-sm text-muted-foreground">{current.note}</p>
      </div>
    </div>
  );
}
