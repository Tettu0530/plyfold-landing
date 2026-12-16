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
pnpm typecheck   # route types + tsc
```

`pnpm dev` and `pnpm build` compile `styles/input.css` to `styles/tailwind.css` first. That file is generated and not committed.

## Layout

```
routes/            pages (_layout.tsx wraps every page)
components/        server components, no client JS
islands/           interactive Preact components, the only code that ships JS
lib/i18n.ts        locales and copy for en / ja / zh-CN
styles/input.css   Tailwind entry and design tokens
public/            files served as is (icon.png)
nowaki.config.mjs  i18n, fonts (Geist, Geist Mono), site URL
```

## Locales

`en` is served at `/`, `ja` at `/ja`, and `zh-CN` at `/zh-CN`. Strings live in `lib/i18n.ts`.

## Content and design

- Copy, numbers and feature descriptions come from Plyfold's README (`README.md`, `README.ja.md`, `README.zh-CN.md`), `CHANGELOG.md` and `docs/`. Don't write claims that those files don't back.
- The page shows released features only. Unreleased work goes under a roadmap note.
- The visual design follows Plyfold's `DESIGN.md`: the shadcn/ui neutral dark theme, Geist and Geist Mono, and color only for state. No gradients, glows or emoji icons.

## License

[MIT](./LICENSE)
