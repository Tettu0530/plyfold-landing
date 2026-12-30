// The docs: the order and groups of the pages, the words around them, and what is done to their HTML.
// The pages themselves are Markdown in content/docs/<locale>/<slug>.md.
import type { Locale } from "./i18n.ts";
import { jaSpacing } from "./jaSpacing.ts";

export interface DocGroup {
  title: Record<Locale, string>;
  pages: string[];
}

/** `index` is /docs itself; every other slug is /docs/<slug>. */
export const docGroups: DocGroup[] = [
  {
    title: { en: "Start here", ja: "はじめに", "zh-CN": "开始" },
    pages: ["index", "install", "first-session", "first-comparison", "concepts"],
  },
  {
    title: { en: "Agents and profiles", ja: "エージェントとプロファイル", "zh-CN": "智能体和配置文件" },
    pages: [
      "agents/overview", "agents/claude-code", "agents/codex", "agents/opencode", "agents/antigravity", "agents/add",
      "agents/profiles", "agents/custom-providers", "agents/usage-limits", "agents/mcp-servers",
    ],
  },
  {
    title: { en: "Sessions", ja: "セッション", "zh-CN": "会话" },
    pages: [
      "sessions/start", "sessions/from-github", "sessions/sidebar", "sessions/views-and-panes", "sessions/conversation", "sessions/composer",
      "sessions/permissions", "sessions/needs-you", "sessions/rewind-and-fork", "sessions/side-chat", "sessions/ask-agents",
      "sessions/queue", "sessions/pause-and-restore", "sessions/search",
    ],
  },
  {
    title: { en: "Compare", ja: "比較", "zh-CN": "比较" },
    pages: ["compare/start", "compare/results", "compare/verify", "compare/review", "compare/combine", "compare/merge", "compare/history"],
  },
  {
    title: { en: "Workflows", ja: "ワークフロー", "zh-CN": "工作流" },
    pages: ["workflows/overview", "workflows/run", "workflows/script", "workflows/ultra", "workflows/limits"],
  },
  {
    title: { en: "Git", ja: "Git", "zh-CN": "Git" },
    pages: ["git/worktrees", "git/diffs", "git/pane", "git/pull-requests", "git/repository-setup", "git/cleanup"],
  },
  {
    title: { en: "Files and tools", ja: "ファイルとツール", "zh-CN": "文件和工具" },
    pages: ["tools/files", "tools/viewers", "tools/markdown", "tools/browser", "tools/terminal", "tools/open-artifact"],
  },
  {
    title: { en: "Phone and other computers", ja: "スマホとほかのパソコン", "zh-CN": "手机和其他电脑" },
    pages: ["remote/setup", "remote/use", "remote/computers", "remote/server", "remote/security"],
  },
  {
    title: { en: "Plugins", ja: "プラグイン", "zh-CN": "插件" },
    pages: ["plugins/use", "plugins/permissions"],
  },
  {
    title: { en: "Writing plugins", ja: "プラグインを作る", "zh-CN": "编写插件" },
    pages: [
      "plugins/first", "plugins/commands", "plugins/providers", "plugins/transforms", "plugins/reports", "plugins/hooks",
      "plugins/services", "plugins/sources", "plugins/context", "plugins/themes", "plugins/share", "plugins/reference", "plugins/troubleshooting",
    ],
  },
  {
    title: { en: "Recipes", ja: "レシピ", "zh-CN": "实例" },
    pages: ["recipes/race-a-bug-fix", "recipes/second-opinion", "recipes/review-a-diff", "recipes/issue-to-pr", "recipes/work-and-personal"],
  },
  {
    title: { en: "Reference", ja: "リファレンス", "zh-CN": "参考" },
    pages: ["reference/settings", "reference/shortcuts", "reference/config", "reference/data", "reference/security", "reference/updates", "reference/troubleshooting"],
  },
];

export const docSlugs = docGroups.flatMap((g) => g.pages);

export function docPath(slug: string): string {
  return slug === "index" ? "/docs" : `/docs/${slug}`;
}

export const docsText: Record<Locale, {
  name: string; lead: string; menu: string; search: string; searchHint: string; none: string; loading: string; failed: string; close: string;
  onThisPage: string; previous: string; next: string; edit: string; copy: string; copied: string; linkTo: string; untranslated: string;
  note: string; tip: string; warning: string;
}> = {
  en: {
    name: "Docs", lead: "How to use Plyfold, and how to write plugins", menu: "Docs menu", search: "Search the docs", searchHint: "Type a word", none: "Nothing found",
    loading: "Loading…", failed: "The search could not be loaded", close: "Close", onThisPage: "On this page", previous: "Previous", next: "Next", edit: "Edit this page on GitHub",
    copy: "Copy", copied: "Copied", linkTo: "Link to", untranslated: "This page is not translated yet.", note: "Note", tip: "Tip", warning: "Careful",
  },
  ja: {
    name: "ドキュメント", lead: "Plyfold の使い方と、プラグインの作り方", menu: "ドキュメントの目次", search: "ドキュメントを検索", searchHint: "キーワードを入力してください", none: "見つかりませんでした",
    loading: "読み込み中…", failed: "検索用のデータを読み込めませんでした", close: "閉じる", onThisPage: "このページの内容", previous: "前へ", next: "次へ", edit: "このページを GitHub で編集",
    copy: "コピー", copied: "コピーしました", linkTo: "見出しへのリンク:", untranslated: "このページはまだ翻訳されていません。", note: "補足", tip: "ヒント", warning: "注意",
  },
  "zh-CN": {
    name: "文档", lead: "Plyfold 的用法，以及如何编写插件", menu: "文档目录", search: "搜索文档", searchHint: "输入关键词", none: "没有找到",
    loading: "正在加载…", failed: "无法加载搜索", close: "关闭", onThisPage: "本页内容", previous: "上一页", next: "下一页", edit: "在 GitHub 上编辑此页",
    copy: "复制", copied: "已复制", linkTo: "标题链接：", untranslated: "此页尚未翻译。", note: "说明", tip: "提示", warning: "注意",
  },
};

/** The page's HTML as the site shows it: callouts, links in the page's locale, tables that scroll by themselves. */
export function docHtml(html: string, locale: Locale): string {
  const m = docsText[locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  const out = html
    .replace(/<blockquote>\s*<p>\[!(NOTE|TIP|WARNING)\]\s*([\s\S]*?)<\/blockquote>/g, (_, kind: string, rest: string) => {
      const key = kind.toLowerCase() as "note" | "tip" | "warning";
      return `<div role="note" class="callout" data-kind="${key}"><p class="callout-title">${m[key]}</p><p>${rest}</div>`;
    })
    .replace(/aria-label="Link to heading '/g, `aria-label="${m.linkTo} '`)
    .replace(/href="\/(?!\/|og\/|icon)([^"]*)"/g, (_, path: string) => `href="${prefix}/${path}"`)
    .replace(/<a href="(https?:[^"]*)"/g, '<a href="$1" rel="noopener"')
    .replaceAll("<table>", '<div class="doc-table" tabindex="0"><table>')
    .replaceAll("</table>", "</table></div>");
  if (locale !== "ja") return out;
  // Text between tags only, and not inside code blocks
  return out
    .split(/(<pre[\s\S]*?<\/pre>)/)
    .map((part, i) => (i % 2 ? part : part.replace(/>([^<]+)</g, (_, text: string) => `>${jaSpacing(text)}<`).replace(/(<\/(?:code|strong|a|kbd)>) (?=[はがをにでとのもへや]|から|まで|より|だけ)/g, "$1\u00a0")))
    .join("");
}
