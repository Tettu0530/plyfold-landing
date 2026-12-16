import { getLocale } from "@nowaki-dev/runtime/navigation";
import { t } from "../lib/i18n.ts";

// Placeholder hero until the real sections land. Copy comes from lib/i18n.ts.
export const meta = () => ({
  title: "Plyfold",
  description: t(getLocale()).metaDescription,
});

const INSTALL = "curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh";

export default function Home() {
  const m = t(getLocale());
  return (
    <main class="mx-auto max-w-3xl px-6 py-24">
      <img src="/icon.png" width={64} height={64} alt="" class="rounded-lg" />
      <h1 class="mt-8 text-4xl font-semibold tracking-tight">Plyfold</h1>
      <p class="mt-4 text-lg">{m.lead}</p>
      <p class="mt-3 text-muted-foreground">{m.sub}</p>

      <section class="mt-10">
        <h2 class="text-sm font-medium text-muted-foreground">{m.install}</h2>
        <pre class="mt-2 overflow-x-auto rounded-lg border bg-card px-4 py-3 font-mono text-sm">
          <code>{INSTALL}</code>
        </pre>
      </section>

      <p class="mt-10">
        <a
          href="https://github.com/Tettu0530/plyfold"
          class="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {m.github}
        </a>
      </p>
    </main>
  );
}
