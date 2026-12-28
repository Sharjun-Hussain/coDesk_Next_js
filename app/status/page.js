import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Report a Service Issue & Maintenance",
  description:
    "How to report a CoDesk service issue, how the POS keeps billing offline, and when maintenance runs.",
  path: "/status",
});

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
    id: "report",
    title: "Report an issue",
    body: [
      "If something is not working, message or call us with your business name and the branch affected. We will check it and reply to you directly.",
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
    id: "maintenance",
    title: "Planned maintenance",
    body: [
      "Scheduled maintenance windows are announced inside your workspace banner at least 48 hours in advance and always run outside Sri Lankan business hours (2:00 AM - 4:00 AM IST).",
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
        metaLabel="Service information"
        intro="How to reach us when something goes wrong, and how CoDesk keeps your counter running."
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

