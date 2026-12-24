import { loadDefaultJapaneseParser, loadDefaultSimplifiedChineseParser } from "budoux";
import type { Locale } from "./i18n.ts";

const budoux = { ja: loadDefaultJapaneseParser(), "zh-CN": loadDefaultSimplifiedChineseParser() };

/** Phrases BudouX splits that read as one. */
const whole = ["@\u00a0で聞こう", "いいとこ取り", "テストに通った", "良いところ", "見えるところに", "要るものを", "装不下的"];

/** Splits a title into pieces that may not be broken: words in English, BudouX phrases in Japanese
 * and Chinese. A phrase of one character (plus punctuation) stays with the one before it. */
export function pieces(locale: Locale, text: string): string[] {
  if (locale === "en") return text.split(/(?<= )/);
  const out: string[] = [];
  let end = 0;
  for (const phrase of budoux[locale].parse(text)) {
    const prev = out.at(-1) ?? "";
    const tiny = [...phrase.replace(/[\p{P}\s]+$/u, "")].length <= 1;
    const insideWord = /[A-Za-z0-9]$/.test(prev) && /^[A-Za-z0-9]/.test(phrase); // never split "CLI"
    const glued = prev.endsWith("\u00a0") || phrase.startsWith("\u00a0");
    const insideWhole = whole.some((w) => {
      const at = text.indexOf(w);
      return at >= 0 && at < end && end < at + w.length;
    });
    if (out.length && (tiny || insideWord || glued || insideWhole)) out[out.length - 1] += phrase;
    else out.push(phrase);
    end += phrase.length;
  }
  return out;
}
