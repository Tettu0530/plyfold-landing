import { getLocale } from "@nowaki-dev/runtime/navigation";
import { Header } from "../components/Header.tsx";
import { Hero } from "../components/Hero.tsx";
import { Compare } from "../components/Compare.tsx";
import { Superweave } from "../components/Superweave.tsx";
import { Artifacts } from "../components/Artifacts.tsx";
import { Agents } from "../components/Agents.tsx";
import { Features } from "../components/Features.tsx";
import { Install } from "../components/Install.tsx";
import { Closing } from "../components/Closing.tsx";
import { Footer } from "../components/Footer.tsx";
import { t, toLocale } from "../lib/i18n.ts";

export const meta = () => {
  const m = t(getLocale()).meta;
  return { title: m.title, description: m.description };
};

export default function Home() {
  const locale = toLocale(getLocale());
  return (
    <>
      <Header locale={locale} />
      <main id="top">
        <Hero locale={locale} />
        <Compare locale={locale} />
        <Superweave locale={locale} />
        <Artifacts locale={locale} />
        <Agents locale={locale} />
        <Features locale={locale} />
        <Install locale={locale} />
        <Closing locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
