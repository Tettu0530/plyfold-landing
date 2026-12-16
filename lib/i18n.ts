// Nowaki routes locales but doesn't translate: the strings live here.
// Copy is taken from Plyfold's README.md / README.ja.md / README.zh-CN.md. Keep it in sync with them.

export const locales = ["en", "ja", "zh-CN"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ja: "日本語",
  "zh-CN": "简体中文",
};

export function toLocale(value: string | undefined | null): Locale {
  return (locales as readonly string[]).includes(value ?? "") ? (value as Locale) : defaultLocale;
}

const dict = {
  en: {
    metaDescription:
      "Plyfold is a desktop app for running coding agents side by side and comparing what they produce.",
    lead: "Plyfold is a desktop app for running coding agents side by side and comparing what they produce.",
    sub: "It drives existing agent CLIs (Claude Code, Codex, OpenCode and Antigravity) over the Agent Client Protocol (ACP). It runs on macOS, and in preview on Windows and Linux.",
    install: "Install",
    github: "GitHub",
  },
  ja: {
    metaDescription: "Plyfold は複数のコーディングエージェントを並べて動かし、その結果を比べるためのデスクトップアプリです。",
    lead: "Plyfold は複数のコーディングエージェントを並べて動かし、その結果を比べるためのデスクトップアプリです。",
    sub: "既存のエージェントの CLI（Claude Code、Codex、OpenCode、Antigravity）を Agent Client Protocol（ACP）で動かします。macOS で動き、Windows と Linux はプレビュー版です。",
    install: "インストール",
    github: "GitHub",
  },
  "zh-CN": {
    metaDescription: "Plyfold 是一款桌面应用，用于并排运行多个编程智能体并比较它们的结果。",
    lead: "Plyfold 是一款桌面应用，用于并排运行多个编程智能体并比较它们的结果。",
    sub: "它通过 Agent Client Protocol（ACP）驱动现有的智能体 CLI（Claude Code、Codex、OpenCode 和 Antigravity）。支持 macOS，Windows 和 Linux 版本目前为预览版。",
    install: "安装",
    github: "GitHub",
  },
} satisfies Record<Locale, Record<string, string>>;

export type Messages = (typeof dict)["en"];

export function t(locale: string | undefined | null): Messages {
  return dict[toLocale(locale)];
}
