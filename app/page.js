import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import Problem from "@/components/Problem";
import Showcase from "@/components/Showcase";
import OneTap from "@/components/OneTap";
import ModuleCatalog from "@/components/ModuleCatalog";
import OneProduct from "@/components/OneProduct";
import Workflow from "@/components/Workflow";
import MobileApps from "@/components/MobileApps";
import Branches from "@/components/Branches";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import Savings from "@/components/Savings";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { OG_IMAGE } from "@/data/seo";
import { getPricing } from "@/data/offer";
import { formatRs, siteDescription, withLivePrices } from "@/data/pricing";
import { FAQS, INDUSTRIES, SITE } from "@/data/site";

/* The home title and description come from the defaults in app/layout.js. */
export const metadata = {
  alternates: { canonical: "/" },
};

const BUILT_IN_OFFERS = [
  {
    "@type": "Offer",
    name: "Launch",
    price: "7500",
    priceCurrency: "LKR",
    availability: "https://schema.org/InStock",
    eligibleRegion: { "@type": "Country", name: "Sri Lanka" },
    description: "For single-store retail & shops (1 branch, 1 user). Billed monthly.",
    url: `${SITE.url}/#pricing`,
  },
  {
    "@type": "Offer",
    name: "Scale",
    price: "16500",
    priceCurrency: "LKR",
    availability: "https://schema.org/InStock",
    eligibleRegion: { "@type": "Country", name: "Sri Lanka" },
    description: "For growing multi-branch SMEs (2 branches, 3 users, CRM, HRM & Accounting). Billed monthly.",
    url: `${SITE.url}/#pricing`,
  },
  {
    "@type": "Offer",
    name: "Enterprise",
    description: "Custom pricing for complex, high-volume operations.",
    url: `${SITE.url}/#pricing`,
  },
];

const offersFor = (pricing) =>
  pricing.live
    ? pricing.plans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        ...(plan.monthly === null
          ? {}
          : { price: String(plan.monthly), priceCurrency: "LKR", availability: "https://schema.org/InStock" }),
        eligibleRegion: { "@type": "Country", name: "Sri Lanka" },
        description: `${plan.branches[0]}, ${plan.users[0]}. ${plan.monthly === null ? "Price agreed with you." : "Billed monthly."}`,
        url: `${SITE.url}/#pricing`,
      }))
    : BUILT_IN_OFFERS;

const softwareJsonLdFor = (pricing) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "CoDesk Cloud ERP",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Cloud ERP, POS, Accounting, CRM & HRM",
  operatingSystem: "Web, Android, Windows, macOS",
  url: SITE.url,
  description: siteDescription(pricing),
  image: `${SITE.url}${OG_IMAGE.url}`,
  screenshot: ["dashboard", "pos", "stock", "accounting", "ledger", "crm"].map(
    (name) => `${SITE.url}/app/${name}-1920.webp`,
  ),
  areaServed: {
    "@type": "Country",
    name: "Sri Lanka",
  },
  featureList: [
    "Multi-branch retail POS and offline billing",
    "Real-time inventory and warehouse management",
    "CRM, sales pipelines and WhatsApp messaging",
    "HRM, attendance, shifts and EPF/ETF payroll",
    "Automated accounting and VAT-ready reports",
    "Apps Marketplace: Shopify, WooCommerce, Daraz and custom e-commerce",
    "CoDesk Sales mobile app",
    "CoDesk DMS distributor management app",
    "Real-time business reporting",
  ],
  offers: offersFor(pricing),
  publisher: { "@id": `${SITE.url}/#organization` },
});

const mobileAppsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "MobileApplication",
      name: "CoDesk Sales",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android",
      description:
        "Take orders, check stock, collect payments and follow up with customers from the floor or the road.",
      url: SITE.playStore.sales,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "LKR",
        description: "Free to download with a CoDesk subscription.",
      },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "MobileApplication",
      name: "CoDesk DMS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android",
      description:
        "Distributor management: catalog, route sales, shop orders, credit ledgers, invoices and deliveries.",
      url: `${SITE.url}/#mobile`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "LKR",
        description: "Free to download with a CoDesk subscription.",
      },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

const industriesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industries supported by CoDesk ERP",
  description:
    "CoDesk supports pharmacy, manufacturing, distribution, retail, e-commerce and wholesale operations with one connected ERP.",
  itemListElement: INDUSTRIES.map((industry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: industry.name,
    description: industry.body,
  })),
};

const faqJsonLdFor = (pricing) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(withLivePrices(pricing)).map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "CoDesk Cloud ERP",
      item: SITE.url,
    },
  ],
};

const siteNavJsonLdFor = (pricing) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "Platform",
      description: "Sales & POS, CRM, HRM & Payroll, Accounting, and Apps Marketplace.",
      url: `${SITE.url}/#platform`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Core",
      description:
        "Dedicated pages for the four core modules: Sales & POS, Accounting, CRM and HRM & Payroll.",
      url: `${SITE.url}/#modules`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "Mobile Apps",
      description: "CoDesk Sales and CoDesk DMS Android apps for field sales & distributors.",
      url: `${SITE.url}/#mobile`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "Pricing",
      description: pricing.from
        ? `Simple LKR plans starting from ${formatRs(pricing.from)}/month with zero hidden fees.`
        : "Simple plans in LKR with zero hidden fees.",
      url: `${SITE.url}/pricing`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 5,
      name: "Partner Program",
      description: "Join CoDesk as a referral or reseller partner in Sri Lanka.",
      url: `${SITE.url}/partners`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 6,
      name: "FAQ",
      description: "Answers on migration, offline POS, VAT, EPF/ETF and Sri Lankan support.",
      url: `${SITE.url}/faq`,
    },
  ],
});

export default async function Home() {
  const pricing = await getPricing();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavJsonLdFor(pricing)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLdFor(pricing)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industriesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLdFor(pricing)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mobileAppsJsonLd) }}
      />

      <Hero />
      <LogoMarquee />
      <Problem />
      <Showcase />
      <OneTap />
      <ModuleCatalog />
      <OneProduct />
      <Workflow />
      <MobileApps />
      <Branches />
      <Industries />
      <Testimonials />
      <Savings />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
