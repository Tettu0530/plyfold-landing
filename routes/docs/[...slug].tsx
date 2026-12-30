import type { LoaderContext, PageProps } from "@nowaki-dev/runtime";
import { getCollection } from "@nowaki-dev/runtime/content";
import { getLocale } from "@nowaki-dev/runtime/navigation";
import { DocPage } from "../../components/Docs.tsx";
import { docSlugs } from "../../lib/docs.ts";
import { toLocale } from "../../lib/i18n.ts";
import { loadDoc } from "../../lib/docsLoad.ts";
import { docMeta } from "../../lib/seo.ts";

export const staticPaths = async () => {
  const written = new Set((await getCollection("docs", { locale: "*" })).map((e) => e.slug));
  return docSlugs.filter((s) => s !== "index" && written.has(s)).map((s) => ({ slug: s.split("/") }));
};

export const loader = async (ctx: LoaderContext) => {
  const slug = ([] as string[]).concat(ctx.params.slug).join("/");
  const view = slug === "index" ? null : await loadDoc(slug, toLocale(getLocale()));
  if (!view) throw new Response("Not found", { status: 404 });
  return view;
};

export const meta = ({ data }: PageProps<typeof loader>) => docMeta(toLocale(getLocale()), data.entry.data);

export default function DocRoute({ data }: PageProps<typeof loader>) {
  return <DocPage locale={toLocale(getLocale())} view={data} />;
}
