import FaqHub from "@/components/FaqHub";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/data/seo";
import { getPricing } from "@/data/offer";
import { withLivePrices } from "@/data/pricing";
import { FULL_FAQS, SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "ERP & POS Software Questions Answered",
  description:
    "Answers about CoDesk: offline POS, restaurant KOT, batch stock, VAT accounting, EPF/ETF payroll, Shopify and Daraz sync, moving your data and prices.",
  path: "/faq",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "FAQ",
      item: `${SITE.url}/faq`,
    },
  ],
};

const faqJsonLdFor = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
});

export default async function FaqPage() {
  const faqs = FULL_FAQS.map(withLivePrices(await getPricing()));

  return (
    <div className="page" style={{ "--c": "#b8106f" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLdFor(faqs)) }}
      />

      <PageHero
        title="Questions and answers."
        crumb="FAQ"
        intro="Quick answers about billing, stock, staff, prices and moving your data."
        scene="answers"
        actions={[{ label: "Book a demo", demo: "demo" }]}
      />
      <FaqHub faqs={faqs} />
      <FinalCTA />
    </div>
  );
}
