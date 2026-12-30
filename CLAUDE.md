# CLAUDE.md

Landing page for Plyfold, built with Nowaki + Tailwind CSS v4, exported as a static site.

- Framework rules (Preact, islands, routing, config): read **[AGENTS.md](./AGENTS.md)**, the Nowaki guide.
- Project overview and commands: [README.md](./README.md).

## Project rules

- **Source of truth.** Plyfold lives in `~/projects/plyfold` (GitHub: Tettu0530/plyfold). Take copy,
  numbers and features from its README.md / README.ja.md / README.zh-CN.md, CHANGELOG.md and docs/.
  Don't invent claims. For anything not in those files, ask the main Plyfold session.
- **Released features only.** Unreleased work (0.21 plugins, etc.) appears only as a roadmap note.
- **Design** follows Plyfold's DESIGN.md and `.claude/skills/no-ai-slop-ui/SKILL.md`: shadcn/ui
  neutral dark, Geist / Geist Mono, color only for state (`text-working`, `text-permission`,
  `text-error`). No gradients, glows or emoji icons. Tokens are in `styles/input.css`; keep them
  in sync with `apps/desktop/src/index.css` in the Plyfold repo.
- **Live demos.** The home page shows Plyfold by rebuilding its UI in HTML (`components/app.tsx`,
  `islands/*Demo.tsx`), not with screenshots. Rebuild what the released app really shows, with its own
  words (`lib/demo.ts` follows `apps/desktop/src/i18n/`), and mark invented data as an example. Motion
  shows the product working; it stops off screen and with Reduce motion, and anything that plays by
  itself has a pause button.
- **Components.** shadcn/ui and Radix are React; don't add them. Write the markup with Tailwind
  classes as shadcn does. Static parts go in `components/` (zero JS); only what needs state goes in
  `islands/`, hydrated with `client:visible` or `client:idle` where possible.
- **i18n.** Every user-facing string goes in `lib/i18n.ts` for all three locales (en, ja, zh-CN);
  the copy of the feature pages and the agents page is in `lib/pages.ts`, and their flows,
  tables, screenshots and the FAQ in `lib/sections.ts`.
  Read the locale with `getLocale()`; link with `<Link>` from `@nowaki-dev/runtime/navigation`.
- **Docs.** `/docs` comes from `content/docs/<locale>/<slug>.md`: the same slugs, headings and tables in all three
  locales, in the order set in `lib/docs.ts`. Check facts against the released app's code, since its documents can be
  behind, and quote on-screen words exactly as in `apps/desktop/src/i18n/`. Links are `/docs/<slug>#<heading>` without
  a locale; `pnpm docs:index --strict` finds broken ones. Japanese pages go through yomiyasu as doc type `manual`.
- **Japanese line breaks.** Write the copy with plain spaces: `lib/jaSpacing.ts` keeps particles, counters
  and names from starting a line or splitting. Render headlines with `Title` (or `SectionTitle`), which
  breaks at 、 and 。 first and then between BudouX phrases; add a phrase it splits wrongly to `whole` in
  `lib/phrases.ts`. Don't add `<br>`.
- **Japanese copy.** Run new or changed Japanese strings through yomiyasu (github.com/Nanaism/yomiyasu)
  as doc type `promo`: keep catchphrase headings, fix dropped subjects, awkward lists and
  ambiguous references.
- **Share images.** Meta descriptions and Open Graph settings are in `lib/seo.ts`. After changing a
  page's title or screenshot, run `pnpm og` to remake `public/og/<locale>/*.png`, and commit them.
- **CSS.** Edit `styles/input.css`, never `styles/tailwind.css` (generated). Tailwind scans
  `routes/`, `components/`, `islands/` and `lib/` only (`@source` in input.css).
- Keep `nowaki` and `@nowaki-dev/runtime` pinned to the same version.
