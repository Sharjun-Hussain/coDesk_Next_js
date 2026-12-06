import { SITE } from "@/data/site";

export default function sitemap() {
  const lastModified = new Date();
  return [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.url}/pricing`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/partners`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tutorials/hardware-printers`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/faq`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/help`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/docs`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/docs/webhooks`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/docs/apps`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/tutorials`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...[
      "create-product",
      "masters",
      "batch-expiry",
      "purchases",
      "sales-pos",
      "pos-layouts",
      "kot-dining",
      "inventory",
      "recipes",
      "production-orders",
      "permissions",
      "accounting",
      "chart-of-accounts",
      "payments-aging",
      "crm",
      "hrm",
    ].map((slug) => ({
      url: `${SITE.url}/tutorials/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    {
      url: `${SITE.url}/migration`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/status`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE.url}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
