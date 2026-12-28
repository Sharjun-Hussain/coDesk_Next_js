import Link from "next/link";
import FaqHub from "@/components/FaqHub";
import FinalCTA from "@/components/FinalCTA";
import { pageMeta } from "@/data/seo";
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

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FULL_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="faq-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="pricing-page-crumb">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">FAQ</span>
          </nav>
        </div>
      </div>

      <FaqHub />
      <FinalCTA />
    </div>
  );
}
