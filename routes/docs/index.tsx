import type { PageProps } from "@nowaki-dev/runtime";
import { getLocale } from "@nowaki-dev/runtime/navigation";
import { DocPage } from "../../components/Docs.tsx";
import { toLocale } from "../../lib/i18n.ts";
import { loadDoc } from "../../lib/docsLoad.ts";
import { docMeta } from "../../lib/seo.ts";

export const loader = async () => {
  const view = await loadDoc("index", toLocale(getLocale()));
  if (!view) throw new Error("content/docs has no index page");
  return view;
};

export const meta = ({ data }: PageProps<typeof loader>) => docMeta(toLocale(getLocale()), data.entry.data);

export default function DocsIndex({ data }: PageProps<typeof loader>) {
  return <DocPage locale={toLocale(getLocale())} view={data} />;
}
