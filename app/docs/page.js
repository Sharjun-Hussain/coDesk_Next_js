import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "API Documentation",
  description:
    "CoDesk REST API and webhook reference for syncing orders, products, stock levels, customers and invoices.",
  alternates: { canonical: "/docs" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "API Documentation",
      item: `${SITE.url}/docs`,
    },
  ],
};

const sections = [
  {
    id: "overview",
    title: "Overview",
    body: [
      "The CoDesk REST API lets engineering teams connect custom e-commerce storefronts, mobile ordering apps, warehouse scanners and third-party logistics directly to your CoDesk workspace.",
      "All endpoints use JSON over HTTPS, enforce workspace-level role permissions and return predictable HTTP status codes.",
    ],
  },
  {
    id: "authentication",
    title: "Authentication",
    body: [
      "Generate scoped API keys inside Settings → Developer → API Keys. Pass your token in the Authorization header as a Bearer token on every request.",
      "Keys can be restricted to read-only or specific modules (e.g. Inventory & Orders) and rotated anytime without downtime.",
    ],
    code: {
      label: "HTTP Request · List Inventory Items",
      snippet: `curl -X GET "https://api.codesk.app/v1/products?branch_id=colombo-01" \\
  -H "Authorization: Bearer cdk_live_9f8a2c..." \\
  -H "Accept: application/json"`,
    },
  },
  {
    id: "endpoints",
    title: "Core endpoints",
    body: [
      "Base URL: https://api.codesk.app/v1 — rate limited at 120 requests per minute per workspace (higher limits available on Scale & Enterprise).",
    ],
    items: [
      {
        tag: "GET / POST",
        title: "/v1/products & /v1/stock",
        detail:
          "Read SKU details, batch quantities and pricing tiers, or push stock adjustments across branches.",
      },
      {
        tag: "GET / POST",
        title: "/v1/orders & /v1/invoices",
        detail:
          "Create online orders, record payments and retrieve PDF/JSON VAT-ready tax invoices.",
      },
      {
        tag: "GET / POST",
        title: "/v1/customers",
        detail:
          "Sync customer profiles, credit limits, loyalty balances and outstanding ledger statements.",
      },
      {
        tag: "GET",
        title: "/v1/reports/daily-summary",
        detail:
          "Pull branch-level sales, COGS, payment method totals and tax summaries.",
      },
    ],
  },
  {
    id: "webhooks",
    title: "Webhooks",
    body: [
      "Subscribe to real-time events instead of polling. Every webhook payload is signed with an HMAC-SHA256 signature header (X-CoDesk-Signature) so your server can verify authenticity.",
    ],
    code: {
      label: "Webhook Payload · order.created",
      snippet: `{
  "event": "order.created",
  "workspace_id": "ws_lk_0419",
  "occurred_at": "2026-12-06T07:45:12Z",
  "data": {
    "invoice_no": "INV-2026-00841",
    "branch": "Colombo Flagship",
    "currency": "LKR",
    "total": 14850.00,
    "status": "paid"
  }
}`,
    },
  },
  {
    id: "access",
    title: "Request sandbox credentials",
    body: [
      `API access is available on Scale and Enterprise plans. Email ${SITE.salesEmail} with your workspace ID to enable sandbox credentials and full OpenAPI specs.`,
    ],
  },
];

export default function DocsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Developers"
        title="API Documentation"
        metaLabel="REST API v1 · JSON & Webhooks"
        intro="Connect custom storefronts, BI dashboards and external logistics directly to your CoDesk inventory, orders and accounting ledger."
        heroActions={[
          {
            label: "Request API access",
            href: `mailto:${SITE.salesEmail}?subject=API%20Sandbox%20Access`,
            primary: true,
          },
          { label: "System status", href: "/status" },
        ]}
        sections={sections}
        contactTitle="Building an integration?"
        contactBody={
          <>
            Email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            for full OpenAPI specifications, webhook test tools and sandbox
            tokens.
          </>
        }
      />
    </>
  );
}

