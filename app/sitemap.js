import { SITE } from "@/data/site";

export default function sitemap() {
  return [
    {
      url: SITE.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.url}/pricing`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/partners`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/careers`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...["sales", "accounting", "crm", "hrm"].map((slug) => ({
      url: `${SITE.url}/core/${slug}`,
      changeFrequency: "weekly",
      priority: 0.9,
    })),
    {
      url: `${SITE.url}/tutorials/hardware-printers`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/faq`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/help`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/docs`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/docs/webhooks`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/docs/apps`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/tutorials`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...[
      "create-product",
      "masters",
      "pricing",
      "barcodes",
      "serials-warranty",
      "batch-expiry",
      "purchases",
      "sales-pos",
      "pos-layouts",
      "payments-offline",
      "receipts",
      "promotions",
      "b2b-sales",
      "returns-exchanges",
      "kot-dining",
      "inventory",
      "stock-alerts",
      "recipes",
      "production-orders",
      "wastage-reports",
      "permissions",
      "accounting",
      "chart-of-accounts",
      "payments-aging",
      "expenses-cheques",
      "financial-reports",
      "crm",
      "apps",
      "hrm",
    ].map((slug) => ({
      url: `${SITE.url}/tutorials/${slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    {
      url: `${SITE.url}/migration`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/status`,
      changeFrequency: "daily",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/privacy`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE.url}/terms`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
