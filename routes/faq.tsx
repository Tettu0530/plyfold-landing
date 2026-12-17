import { getLocale } from "@nowaki-dev/runtime/navigation";
import { Header } from "../components/Header.tsx";
import { Footer } from "../components/Footer.tsx";
import { PageCta, PageIntro, Rich } from "../components/Page.tsx";
import { Container } from "../components/ui.tsx";
import { pathFor, toLocale } from "../lib/i18n.ts";
import { faqs } from "../lib/sections.ts";
import { descriptions, shareMeta } from "../lib/seo.ts";

export const meta = () => {
  const locale = toLocale(getLocale());
  const page = faqs[locale];
  return {
    title: `${page.name}: Plyfold`,
    description: descriptions[locale].faq,
    ...shareMeta(locale, "faq", page.title),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a.replaceAll("`", "") },
      })),
    },
  };
};

export default function FaqRoute() {
  const locale = toLocale(getLocale());
  const page = faqs[locale];
  return (
    <>
      <Header locale={locale} path="/faq" />
      <main id="top">
        <PageIntro icon="info" eyebrow="Plyfold" eyebrowHref={pathFor("/", locale)} name={page.name} title={page.title} lead={page.lead} />
        <Container class="pb-20">
          <dl class="border-t">
            {page.items.map((item) => (
              <div class="grid gap-3 border-b py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <dt class="text-[17px] font-semibold">{item.q}</dt>
                <dd class="m-0 text-[15px] leading-relaxed text-muted-foreground">
                  <Rich text={item.a} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
        <PageCta locale={locale} />
      </main>
      <Footer locale={locale} path="/faq" />
    </>
  );
}
