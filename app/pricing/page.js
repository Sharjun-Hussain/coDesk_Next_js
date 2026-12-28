import Link from "next/link";
import Pricing from "@/components/Pricing";
import PricingEstimator from "@/components/PricingEstimator";
import PricingComparison from "@/components/PricingComparison";
import FAQ from "@/components/FAQ";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "ERP & POS System Prices in Sri Lanka",
  description:
    "CoDesk plans start from Rs 6,000 a month, billed in LKR. Compare Launch, Scale and Enterprise, and estimate your cost by branches and users.",
  path: "/pricing",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Pricing",
      item: `${SITE.url}/pricing`,
    },
  ],
};

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="pricing-page-crumb">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Pricing</span>
          </nav>
        </div>
      </div>

      <Pricing page />
      <PricingEstimator />
      <PricingComparison />
      <FAQ />
    </div>
  );
}
