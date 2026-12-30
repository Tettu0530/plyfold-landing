// Server only: finds a docs page and the titles around it.
import { getCollection, getEntry } from "@nowaki-dev/runtime/content";
import type { DocView } from "../components/Docs.tsx";
import { docSlugs } from "./docs.ts";
import type { Locale } from "./i18n.ts";

export async function loadDoc(slug: string, locale: Locale): Promise<DocView | null> {
  if (!docSlugs.includes(slug)) return null;
  // A page that a language does not have yet is shown in Japanese, which is written first
  const entry = (await getEntry("docs", slug, { locale })) ?? (await getEntry("docs", slug, { locale: "ja" }));
  if (!entry) return null;
  const titles: Record<string, string> = {};
  for (const l of ["ja", locale]) for (const e of await getCollection("docs", { locale: l })) titles[e.slug] = e.data.title;
  return { slug, entry, titles };
}
