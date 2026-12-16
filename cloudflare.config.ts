// Deploys dist/static as an assets-only Worker on the Ungrange account.
// Run `pnpm deploy:cf` (builds, then `cf deploy dist/static`).
// plyfold.ungrange.com sits behind Cloudflare Access (GitHub, Ungrange org members only); the
// workers.dev and preview URLs are off so the site has no address outside Access.
import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "f63bc59bd71792fc80bfb6873cc278d0",
  worker: {
    name: "plyfold-landing",
    compatibilityDate: "2026-12-16",
    domains: ["plyfold.ungrange.com"],
    workersDev: false,
    previewUrls: false,
  },
});
