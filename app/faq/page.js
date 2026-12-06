import Link from "next/link";
import FaqHub from "@/components/FaqHub";
import FinalCTA from "@/components/FinalCTA";
import { FULL_FAQS, SITE } from "@/data/site";

export const metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about CoDesk Cloud ERP in Sri Lanka: offline POS, restaurant KOT, barcode & batch inventory, manufacturing BOM, VAT accounting, EPF/ETF payroll, Text.lk SMS, Shopify/Daraz sync and LKR pricing.",
  alternates: { canonical: "/faq" },
};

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
