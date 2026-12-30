import PageHero from "@/components/PageHero";
import Pricing from "@/components/Pricing";
import PricingEstimator from "@/components/PricingEstimator";
import PricingComparison from "@/components/PricingComparison";
import FAQ from "@/components/FAQ";
import { pageMeta } from "@/data/seo";
import { getPricing } from "@/data/offer";
import { formatRs, planNames } from "@/data/pricing";
import { SITE } from "@/data/site";

export const generateMetadata = async () => {
  const pricing = await getPricing();
  const start = pricing.from ? `CoDesk plans start from ${formatRs(pricing.from)} a month, billed in LKR.` : "CoDesk plans are billed in LKR.";
  return pageMeta({
  title: "ERP & POS System Prices in Sri Lanka",
  description:
    `${start} Compare ${planNames(pricing)}, and estimate your cost by branches and users.`,
  path: "/pricing",
  });
};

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

export default async function PricingPage() {
  const { trialDays } = await getPricing();

  return (
    <div className="page" style={{ "--c": "#6a2ff0" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHero
        title="ERP and POS prices, in rupees."
        crumb="Pricing"
        intro={`Start free for ${trialDays} days. No credit card, no setup fee.`}
        scene="plans"
        actions={[
          { label: "Start free trial", demo: "trial" },
          { label: "Build your price", href: "#estimator" },
        ]}
      />

      <Pricing page />
      <PricingEstimator />
      <PricingComparison />
      <FAQ />
    </div>
  );
}
