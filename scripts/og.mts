// Makes the Open Graph images (1200x630) for every page and locale into public/og/<locale>/.
// Run with `pnpm og` after changing a page's title or screenshot, and commit the PNGs.
//
// Fonts come from Google Fonts, cut down to the characters on the images (`text=`); a request
// without a browser User-Agent gets TTF, which satori reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { loadDefaultJapaneseParser, loadDefaultSimplifiedChineseParser } from "budoux";
import { locales, t, type Locale } from "../lib/i18n.ts";
import { agentsPages, featurePages, featureSlugs, type FeatureSlug } from "../lib/pages.ts";
import { faqs, featureExtras } from "../lib/sections.ts";
import { ogFile, type PageKey } from "../lib/seo.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;
const c = { bg: "#0a0a0a", card: "#171717", border: "#262626", fg: "#fafafa", muted: "#a1a1a1" };

// ---- elements ------------------------------------------------------------------------------
type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: unknown[]): El => ({
  type,
  props: { style: { display: "flex", ...style }, children: children.length === 1 ? children[0] : children },
});
const img = (src: string, style: Record<string, unknown>): El => ({ type: "img", props: { src, style } });

const dataUri = (buf: Buffer, mime: string) => `data:${mime};base64,${buf.toString("base64")}`;
const svgUri = (file: string) => {
  const svg = readFileSync(join(root, file), "utf8").replace(/<!--[\s\S]*?-->/g, "").replaceAll("currentColor", c.fg);
  return dataUri(Buffer.from(svg), "image/svg+xml");
};
const icon = dataUri(readFileSync(join(root, "public/icon.png")), "image/png");

/** A screenshot, resized once and cached. */
const shots = new Map<string, { src: string; ratio: number }>();
async function shot(file: string) {
  if (!shots.has(file)) {
    const { width = 1, height = 1 } = await sharp(join(root, file)).metadata();
    const buf = await sharp(join(root, file)).resize({ height: 1080, withoutEnlargement: true }).png().toBuffer();
    shots.set(file, { src: dataUri(buf, "image/png"), ratio: width / height });
  }
  return shots.get(file)!;
}

/** Splits a title into pieces that may not be broken: words in English, BudouX phrases in Japanese
 * and Chinese. A phrase of one character (plus punctuation) stays with the one before it. */
const budoux = { ja: loadDefaultJapaneseParser(), "zh-CN": loadDefaultSimplifiedChineseParser() };
function pieces(locale: Locale, text: string) {
  if (locale === "en") return text.split(/(?<= )/);
  const out: string[] = [];
  for (const phrase of budoux[locale].parse(text)) {
    const prev = out.at(-1) ?? "";
    const tiny = [...phrase.replace(/[\p{P}\s]+$/u, "")].length <= 1;
    const insideWord = /[A-Za-z0-9]$/.test(prev) && /^[A-Za-z0-9]/.test(phrase); // never split "CLI"
    if (out.length && (tiny || insideWord)) out[out.length - 1] += phrase;
    else out.push(phrase);
  }
  return out;
}

/** Breaks a title into lines between pieces, at an estimated width: full-width characters count
 * as one em, others as about 0.5 em (Geist semibold). */
function lines(locale: Locale, text: string, size: number, max: number) {
  const width = (t: string) => [...t].reduce((w, ch) => w + (/[\u0000-\u024F]/.test(ch) ? 0.5 : 1), 0) * size;
  const out: string[] = [];
  let line = "";
  for (const piece of pieces(locale, text)) {
    if (line && width(line + piece) > max) {
      out.push(line);
      line = piece;
    } else line += piece;
  }
  if (line) out.push(line);
  return out.map((l) => l.trim());
}

// ---- the card ------------------------------------------------------------------------------
function frame(locale: Locale, eyebrow: string, title: string, right: El) {
  const cjk = locale !== "en";
  const size = title.length > (cjk ? 26 : 52) ? 48 : 54;
  return h(
    "div",
    { width: W, height: H, backgroundColor: c.bg, color: c.fg, position: "relative", fontFamily: "Geist, Noto" },
    h(
      "div",
      { flexDirection: "column", justifyContent: "space-between", boxSizing: "border-box", width: 560, height: H, padding: "60px 0 56px 64px" },
      h(
        "div",
        { alignItems: "center", gap: 14 },
        img(icon, { width: 40, height: 40, borderRadius: 8 }),
        h("div", { fontSize: 30, fontWeight: 600, letterSpacing: "-0.02em" }, "Plyfold"),
      ),
      h(
        "div",
        { flexDirection: "column", gap: 20 },
        h("div", { width: 496, fontSize: 24, color: c.muted, lineHeight: 1.4 }, eyebrow),
        h(
          "div",
          { flexDirection: "column", width: 496, fontSize: size, fontWeight: 600, lineHeight: 1.18, letterSpacing: cjk ? "0" : "-0.025em" },
          ...lines(locale, title, size, 496).map((line) => h("div", { whiteSpace: "pre" }, line)),
        ),
      ),
      h("div", { fontSize: 20, color: c.muted }, "github.com/Tettu0530/plyfold"),
    ),
    right,
  );
}

/** A screenshot bleeding off the right and bottom edges. */
const screen = ({ src, ratio }: { src: string; ratio: number }) => {
  const height = 540;
  return h(
    "div",
    {
      position: "absolute",
      left: 624,
      top: 120,
      padding: 6,
      borderRadius: 14,
      border: `1px solid ${c.border}`,
      backgroundColor: c.card,
    },
    img(src, { width: Math.round(height * ratio), height, borderRadius: 9 }),
  );
};

function agentsGrid() {
  const agents = [
    { name: "Claude Code", logo: svgUri("assets/agents/claude.svg") },
    { name: "Codex", logo: svgUri("assets/agents/codex.svg") },
    { name: "OpenCode", logo: svgUri("assets/agents/opencode.svg") },
    { name: "Antigravity", logo: svgUri("assets/agents/antigravity.svg") },
  ];
  const tile = (a: (typeof agents)[number]) =>
      h(
        "div",
        {
          width: 250,
          height: 150,
          boxSizing: "border-box",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 24,
          borderRadius: 14,
          border: `1px solid ${c.border}`,
          backgroundColor: c.card,
        },
        h(
          "div",
          { width: 52, height: 52, alignItems: "center", justifyContent: "center", borderRadius: 10, border: `1px solid ${c.border}`, backgroundColor: c.bg },
          img(a.logo, { width: 30, height: 30 }),
        ),
        h("div", { fontSize: 26, fontWeight: 600 }, a.name),
      );
  return h(
    "div",
    { position: "absolute", left: 624, top: 150, flexDirection: "column", gap: 16 },
    h("div", { gap: 16 }, tile(agents[0]), tile(agents[1])),
    h("div", { gap: 16 }, tile(agents[2]), tile(agents[3])),
  );
}

function questions(items: string[]) {
  return h(
    "div",
    { position: "absolute", left: 624, top: 150, width: 516, flexDirection: "column", gap: 14 },
    ...items.map((q) =>
      h(
        "div",
        { alignItems: "center", gap: 16, padding: "22px 24px", borderRadius: 14, border: `1px solid ${c.border}`, backgroundColor: c.card, fontSize: 24 },
        h("div", { color: c.muted, fontFamily: "Geist" }, "Q"),
        h("div", { flex: 1 }, q),
      ),
    ),
  );
}

/** A card listing names in hairline rows, like the home page's plugin list. */
function rows(items: string[]) {
  return h(
    "div",
    { position: "absolute", left: 624, top: 120, width: 516, flexDirection: "column", borderRadius: 14, border: `1px solid ${c.border}`, backgroundColor: c.card },
    ...items.map((name, i) =>
      h("div", { padding: "15px 24px", fontSize: 24, borderTop: i ? `1px solid ${c.border}` : "none" }, name),
    ),
  );
}

// ---- pages ---------------------------------------------------------------------------------
const defaultHero: Partial<Record<FeatureSlug, string>> = {
  compare: "assets/compare-candidates.png",
  "open-artifact": "assets/open-artifact.png",
};

async function card(locale: Locale, key: PageKey): Promise<El> {
  if (key === "home") {
    const m = t(locale);
    const first = m.hero.lead.split(/(?<=[.。])\s*/)[0];
    return frame(locale, first, m.hero.title, screen(await shot("assets/parallel-coding.png")));
  }
  if (key === "agents") {
    const p = agentsPages[locale];
    return frame(locale, p.name, p.title, agentsGrid());
  }
  if (key === "faq") {
    const p = faqs[locale];
    return frame(locale, p.name, p.title, questions(p.items.slice(0, 4).map((i) => i.q)));
  }
  const page = featurePages[locale][key];
  if (key === "plugins") return frame(locale, page.name, page.title, rows(page.points.map((p) => p.title)));
  const hero = featureExtras[locale][key]?.hero?.file;
  const file = hero ? `assets/screens/${hero}.png` : defaultHero[key];
  if (!file) throw new Error(`no image for ${key}`);
  return frame(locale, page.name, page.title, screen(await shot(file)));
}

// ---- fonts ---------------------------------------------------------------------------------
async function googleFont(family: string, weight: number, text: string) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`)
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!url) throw new Error(`no TTF for ${family} ${weight}`);
  return Buffer.from(await (await fetch(url)).arrayBuffer());
}

function textOf(el: unknown, out: string[] = []): string[] {
  if (typeof el === "string") out.push(el);
  else if (Array.isArray(el)) el.forEach((x) => textOf(x, out));
  else if (el && typeof el === "object" && "props" in el) textOf((el as El).props.children, out);
  return out;
}

// ---- main ----------------------------------------------------------------------------------
const keys: PageKey[] = ["home", ...featureSlugs, "agents", "faq"];
for (const locale of locales) {
  const cards = await Promise.all(keys.map(async (key) => [key, await card(locale, key)] as const));
  const text = [...new Set(cards.flatMap(([, el]) => textOf(el)).join(""))].join("");
  const noto = locale === "zh-CN" ? "Noto Sans SC" : "Noto Sans JP";
  const fonts = [
    { name: "Geist", data: await googleFont("Geist", 400, text), weight: 400 as const },
    { name: "Geist", data: await googleFont("Geist", 600, text), weight: 600 as const },
    ...(locale === "en"
      ? []
      : [
          { name: "Noto", data: await googleFont(noto, 400, text), weight: 400 as const },
          { name: "Noto", data: await googleFont(noto, 600, text), weight: 600 as const },
        ]),
  ];
  const dir = join(root, "public/og", locale);
  mkdirSync(dir, { recursive: true });
  for (const [key, el] of cards) {
    const svg = await satori(el as never, { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng();
    const out = await sharp(png).png({ compressionLevel: 9, palette: false }).toBuffer();
    writeFileSync(join(dir, ogFile(key)), out);
    console.log(`public/og/${locale}/${ogFile(key)}  ${Math.round(out.length / 1024)} KB`);
  }
}
