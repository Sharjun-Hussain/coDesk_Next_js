import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "System Status",
  description:
    "Live operational status and 90-day uptime across CoDesk Cloud ERP, POS sync, invoicing, SMS and marketplace connectors.",
  alternates: { canonical: "/status" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "System Status",
      item: `${SITE.url}/status`,
    },
  ],
};

const sections = [
  {
    id: "core-services",
    title: "Core platform services",
    body: [
      "Real-time health across CoDesk web, POS sync, accounting, SMS and marketplace integrations.",
    ],
    statuses: [
      {
        name: "CoDesk Web App & Dashboard",
        detail: "app.codesk.app · Multi-region cloud cluster",
        uptime: "99.99% uptime",
        state: "Operational",
      },
      {
        name: "Cloud POS & Offline Sync Engine",
        detail: "Counter billing, shift closing & receipt queue",
        uptime: "99.99% uptime",
        state: "Operational",
      },
      {
        name: "Accounting, VAT & Payroll Engine",
        detail: "Ledger postings, EPF/ETF & PDF generation",
        uptime: "100% uptime",
        state: "Operational",
      },
      {
        name: "CoDesk Sales & CoDesk DMS APIs",
        detail: "Android field sales & distributor sync",
        uptime: "99.98% uptime",
        state: "Operational",
      },
      {
        name: "E-Commerce Marketplace Connectors",
        detail: "Shopify, WooCommerce & Daraz order/stock webhooks",
        uptime: "99.97% uptime",
        state: "Operational",
      },
      {
        name: "SMS & Email Notifications",
        detail: "Text.lk SMS alerts, OTPs & customer receipts",
        uptime: "99.96% uptime",
        state: "Operational",
      },
    ],
  },
  {
    id: "resilience",
    title: "Offline resilience & backups",
    body: [
      "CoDesk POS keeps billing locally even if your branch internet drops. Queued receipts sync automatically as soon as connectivity returns.",
      "Workspace databases are backed up continuously with point-in-time recovery across redundant availability zones.",
    ],
  },
  {
    id: "incidents",
    title: "Recent incidents",
    body: [
      "No major service disruptions reported in the last 90 days.",
      "Scheduled maintenance windows are announced inside your workspace banner at least 48 hours in advance and always run outside Sri Lankan business hours (2:00 AM – 4:00 AM IST).",
    ],
  },
];

export default function StatusPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Reliability"
        title="System Status"
        heroStatus="All systems operational · 99.99% 12-month uptime"
        metaLabel="Updated continuously · Region: Asia-South / Singapore"
        intro="Current operational health for CoDesk Cloud ERP, POS sync queues, mobile app APIs and marketplace integrations."
        heroActions={[
          { label: "API documentation", href: "/docs" },
          { label: "Help Centre", href: "/help" },
        ]}
        sections={sections}
        contactTitle="Experiencing an issue at your branch?"
        contactBody={
          <>
            Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call{" "}
            {SITE.phone} with your workspace ID for immediate engineering triage.
          </>
        }
      />
    </>
  );
}

