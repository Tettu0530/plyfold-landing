import { getLocale } from "@nowaki-dev/runtime/navigation";
import { Header } from "../components/Header.tsx";
import { Hero } from "../components/Hero.tsx";
import { Compare } from "../components/Compare.tsx";
import { Ask } from "../components/Ask.tsx";
import { Inbox } from "../components/Inbox.tsx";
import { Remote } from "../components/Remote.tsx";
import { Workflows } from "../components/Workflows.tsx";
import { Themes } from "../components/Themes.tsx";
import { Artifacts } from "../components/Artifacts.tsx";
import { Plugins } from "../components/Plugins.tsx";
import { Agents } from "../components/Agents.tsx";
import { Features } from "../components/Features.tsx";
import { Install } from "../components/Install.tsx";
import { Closing } from "../components/Closing.tsx";
import { Footer } from "../components/Footer.tsx";
import { t, toLocale } from "../lib/i18n.ts";
import { shareMeta } from "../lib/seo.ts";

export const meta = () => {
  const locale = toLocale(getLocale());
  const m = t(locale).meta;
  return { title: m.title, description: m.description, ...shareMeta(locale, "home", m.title) };
};

export default function Home() {
  const locale = toLocale(getLocale());
  return (
    <>
      <Header locale={locale} />
      <main id="top">
        <Hero locale={locale} />
        <Compare locale={locale} />
        <Ask locale={locale} />
        <Inbox locale={locale} />
        <Remote locale={locale} />
        <Workflows locale={locale} />
        <Themes locale={locale} />
        <Features locale={locale} />
        <Artifacts locale={locale} />
        <Plugins locale={locale} />
        <Agents locale={locale} />
        <Install locale={locale} />
        <Closing locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
