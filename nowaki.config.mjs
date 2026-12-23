// @ts-check
import { defineConfig } from "@nowaki-dev/runtime/config";

export default defineConfig({
  // Interim domain; changing it only needs a rebuild (sitemap, robots.txt, og:url, canonical follow it)
  site: "https://plyfold.ungrange.com",
  i18n: { locales: ["en", "ja", "zh-CN"], defaultLocale: "en" },
  // The workflow page was /features/superweave until Plyfold 0.28 renamed the feature
  redirects: [{ source: "/features/superweave", destination: "/features/workflows", permanent: true }],
  fonts: [
    { family: "Geist", provider: "google", weights: [400, 500, 600, 700], subsets: ["latin"] },
    { family: "Geist Mono", provider: "google", weights: [400, 500], subsets: ["latin"], fallback: "monospace" },
  ],
});
