// @ts-check
import { defineConfig } from "@nowaki-dev/runtime/config";

export default defineConfig({
  // TODO: set the production URL once the domain is decided (enables sitemap.xml / robots.txt / absolute OG URLs)
  // site: "https://plyfold.dev",
  i18n: { locales: ["en", "ja", "zh-CN"], defaultLocale: "en" },
  fonts: [
    { family: "Geist", provider: "google", weights: [400, 500, 600, 700], subsets: ["latin"] },
    { family: "Geist Mono", provider: "google", weights: [400, 500], subsets: ["latin"], fallback: "monospace" },
  ],
});
