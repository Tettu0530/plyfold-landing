// Writes the docs' search index, one file per language, into public/docs-index/ (generated, not
// committed), and checks the docs: every page in lib/docs.ts, every link and every anchor.
// `pnpm dev` and `pnpm build` run it first.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { docPath, docSlugs } from "../lib/docs.ts";
import { locales } from "../lib/i18n.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/docs-index");
mkdirSync(out, { recursive: true });

// The ids the framework gives headings: lower case, punctuation dropped, spaces as hyphens
const anchor = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, "").replace(/\s/g, "-");
const plain = (md: string) =>
  md
    .replace(/^\s*\|?[\s:|-]+\|\s*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(?:>\s?)+(?:\[!\w+\])?/gm, " ")
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, " ")
    .replace(/<\/?kbd>/g, "")
    .replace(/\*\*|`|^#+\s*|\|/gm, " ")
    .replace(/\s+/g, " ")
    .trim();

const problems: string[] = [];
for (const locale of locales) {
  const dir = join(root, "content/docs", locale);
  if (!existsSync(dir)) continue;
  const files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md"));
  const sections: { p: string; t: string; h: string; a: string; x: string }[] = [];
  const anchors = new Map<string, Set<string>>();
  const wanted: { file: string; path: string; hash: string }[] = [];
  for (const file of files) {
    const slug = file.replace(/\\/g, "/").replace(/\.md$/, "");
    if (!docSlugs.includes(slug)) problems.push(`${locale}/${file}: not in lib/docs.ts`);
    const [, front = "", body = ""] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(join(dir, file), "utf8")) ?? [];
    const field = (name: string) => (new RegExp(`^${name}:\\s*(.*)$`, "m").exec(front)?.[1] ?? "").replace(/^(["'])(.*)\1$/, "$2");
    const path = docPath(slug);
    const ids = new Set<string>([""]);
    anchors.set(path, ids);
    let now = { p: path, t: field("title"), h: "", a: "", x: "" };
    let text = `${field("description")}\n`;
    const end = () => sections.push({ ...now, x: plain(text) });
    let code = false;
    for (const line of body.split("\n")) {
      if (/^\s*```/.test(line)) { code = !code; continue; }
      const head = code ? null : /^(#{2,4})\s+(.*)$/.exec(line);
      if (head) {
        const h = plain(head[2]!);
        const base = anchor(h);
        let id = base;
        for (let n = 1; ids.has(id); n++) id = `${base}-${n}`;
        ids.add(id);
        end();
        now = { p: path, t: field("title"), h, a: id, x: "" };
        text = "";
      } else text += `${line}\n`;
      if (!code) for (const [, to] of line.matchAll(/\]\((\/docs[^)\s]*|#[^)\s]*)\)/g)) {
        const [p = "", hash = ""] = to!.split("#");
        wanted.push({ file: `${locale}/${file}`, path: p || path, hash: decodeURIComponent(hash) });
      }
    }
    end();
  }
  for (const w of wanted) {
    const ids = anchors.get(w.path);
    if (!ids) problems.push(`${w.file}: links to ${w.path}, which has no page`);
    else if (!ids.has(w.hash)) problems.push(`${w.file}: links to ${w.path}#${w.hash}, which has no heading`);
  }
  const missing = docSlugs.filter((s) => !anchors.has(docPath(s)));
  if (missing.length) console.log(`docs ${locale}: ${missing.length} pages not written: ${missing.join(", ")}`);
  writeFileSync(join(out, `${locale}.json`), JSON.stringify(sections));
  console.log(`docs ${locale}: ${files.length} pages, ${sections.length} sections`);
}
// A language without any pages searches the Japanese ones, which it also shows
for (const locale of locales) {
  if (!existsSync(join(root, "content/docs", locale))) writeFileSync(join(out, `${locale}.json`), readFileSync(join(out, "ja.json")));
}
for (const p of problems) console.error(`docs: ${p}`);
if (problems.length && process.argv.includes("--strict")) process.exit(1);
