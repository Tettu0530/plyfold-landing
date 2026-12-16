// @ts-check
import { defineConfig } from "@nowaki-dev/runtime/config";

export default defineConfig({
  // Interim domain; changing it only needs a rebuild (sitemap, robots.txt, og:url, canonical follow it)
  site: "https://plyfold.ungrange.com",
  i18n: { locales: ["en", "ja", "zh-CN"], defaultLocale: "en" },
  fonts: [
    { family: "Geist", provider: "google", weights: [400, 500, 600, 700], subsets: ["latin"] },
    { family: "Geist Mono", provider: "google", weights: [400, 500], subsets: ["latin"], fallback: "monospace" },
  ],
});
