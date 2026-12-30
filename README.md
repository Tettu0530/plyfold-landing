# Plyfold Landing

The landing page for [Plyfold](https://github.com/Tettu0530/plyfold), a desktop app for running coding agents side by side and comparing what they produce.

Built with [Nowaki](https://github.com/Tettu0530/nowaki) (Preact islands, Rust toolchain) and Tailwind CSS v4, and exported as a static site in English, Japanese and Simplified Chinese.

## Requirements

- Node.js 22 or later
- pnpm 11 (`corepack enable` picks up the version in `package.json`)

## Commands

```sh
pnpm install
pnpm dev         # Tailwind in watch mode + nowaki dev → http://localhost:3000
pnpm build       # static export → dist/static
pnpm deploy:cf   # build, then upload dist/static to the plyfold-landing Worker (Ungrange account)
pnpm og          # remake the Open Graph images in public/og/ (commit them)
pnpm typecheck   # route types + tsc
pnpm docs:index  # rebuild the docs index and check its links (dev and build run it too; build stops on a problem)
```

`pnpm dev` and `pnpm build` compile `styles/input.css` to `styles/tailwind.css` first. That file is generated and not committed.

## Layout

```
routes/index.tsx     the home page: header, hero, then one section component per band
routes/features/     one page per feature (/features/<slug>), from lib/pages.ts
routes/agents.tsx    the supported agents, one section each (/agents#<agent>)
routes/faq.tsx       short answers (/faq)
routes/docs/         the documentation (/docs/<slug>), from the Markdown in content/docs/
routes/_layout.tsx   global CSS, favicon, Open Graph defaults
components/          server components (zero client JS): sections, icons, ui recipes
islands/             the code that ships JS: InstallCommand, NavMenu (mega menu), MobileMenu, and the live
                     demos: RaceDemo (hero), FuseDemo, AskDemo, ThemeDemo, CombineDemo, InboxDemo, WorkflowDemo
components/app.tsx   pieces of Plyfold's own UI in HTML, shared by the demos
components/window.tsx  the whole app window, as a picture; mention.tsx: asking another agent with @
lib/play.ts          the words of the home page's toys; their code is in lib/playCode.ts
lib/motion.ts        dragging, throwing and FLIP for the toys
lib/demo.ts          the demos' text and example data, per locale
lib/jaSpacing.ts     no-break spaces for the Japanese copy
lib/phrases.ts       where headlines may break in Japanese and Chinese (also used by pnpm og)
lib/usePlayback.ts   the demos' clock: plays on screen only, and not with Reduce motion
lib/i18n.ts          locales, copy for en / ja / zh-CN, links, install commands
lib/pages.ts         copy for the feature pages and the agents page
lib/sections.ts      flows, tables and screenshots on the feature pages, and the FAQ
content/docs/<locale>/  the documentation, one Markdown file per page, the same slugs in en, ja and zh-CN
lib/docs.ts          the order and groups of the docs pages; docsLoad.ts reads them
scripts/docs-index.mts  makes the docs index and search data, and checks links (pnpm docs:index)
lib/seo.ts           meta descriptions and Open Graph settings per page
scripts/og.mts       makes the Open Graph images (pnpm og)
public/og/           the Open Graph images, one per page and locale
assets/screens/      app screenshots made with mock data (see its README.md)
assets/              screenshots (from Plyfold's docs/assets) and agent logos
styles/input.css     Tailwind entry, design tokens and motion
public/              files served as is (icon.png)
nowaki.config.mjs    site URL, i18n, fonts (Geist, Geist Mono)
```

## Locales

`en` is served at `/`, `ja` at `/ja`, and `zh-CN` at `/zh-CN`. Strings live in `lib/i18n.ts`, `lib/pages.ts` and `lib/sections.ts`; the documentation is in `content/docs/<locale>/`.

## Content and design

- Agent logos: `claude.svg` and `codex.svg` from LobeHub Icons, `opencode.svg` from opencode.ai/brand, `antigravity.svg` from the ACP Registry (the same files Plyfold's app uses). The marks are their owners' trademarks.
- Copy, numbers and feature descriptions come from Plyfold's README (`README.md`, `README.ja.md`, `README.zh-CN.md`), `CHANGELOG.md` and `docs/`. Don't write claims that those files don't back.
- The page shows released features only. Unreleased work goes under a roadmap note.
- The visual design follows Plyfold's `DESIGN.md`: the shadcn/ui neutral dark theme, Geist and Geist Mono, and color only for state. No gradients, glows or emoji icons.

## License

[MIT](./LICENSE)
