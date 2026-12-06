import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Help Centre",
  description:
    "Guides, onboarding checklists and direct support channels for CoDesk Cloud ERP, POS, Inventory, HRM and Accounting.",
  alternates: { canonical: "/help" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Help Centre",
      item: `${SITE.url}/help`,
    },
  ],
};

const sections = [
  {
    id: "getting-started",
    title: "Getting started",
    body: [
      "Every new CoDesk workspace includes guided setup for branches, tax rules, user roles and opening stock. Most teams go live within 48 hours.",
    ],
    items: [
      {
        tag: "01 · Setup",
        title: "Workspace & branch setup",
        detail:
          "Configure company details, LKR currency, VAT/SSCL settings and branch warehouses.",
      },
      {
        tag: "02 · POS",
        title: "Counters, printers & offline mode",
        detail:
          "Pair 80mm thermal receipt printers, barcode scanners and test offline billing recovery.",
      },
      {
        tag: "03 · Import",
        title: "Products, customers & opening balances",
        detail:
          "Upload your Excel/CSV catalog or follow our structured Migration Guide.",
        href: "/migration",
      },
      {
        tag: "04 · Team",
        title: "Staff roles & permissions",
        detail:
          "Assign cashier, storekeeper, accountant and branch manager access in minutes.",
      },
    ],
  },
  {
    id: "module-guides",
    title: "Core module guides",
    body: [
      "Quick references for day-to-day workflows across retail counters, warehouses, distributors and back-office finance.",
    ],
    items: [
      {
        tag: "Sales & POS",
        title: "Billing, KOT & shift closing",
        detail:
          "Hold/resume bills, split payments, kitchen order tickets and daily Z-reports.",
      },
      {
        tag: "Inventory",
        title: "Batches, expiry & transfers",
        detail:
          "Track stock by warehouse, manage GRNs, reorder thresholds and inter-branch transfers.",
      },
      {
        tag: "Accounting",
        title: "Ledger, VAT & bank reconciliation",
        detail:
          "Automatic journal postings from every invoice, expense, supplier bill and payment.",
      },
      {
        tag: "HRM & Payroll",
        title: "Attendance, EPF/ETF & payslips",
        detail:
          "Run monthly payroll with statutory EPF/ETF schedules and employee leave tracking.",
      },
    ],
  },
  {
    id: "channels",
    title: "Direct support channels",
    body: [
      "Need help from an implementation specialist in Colombo? Reach our team directly — no bots or multi-day ticket queues.",
      `General & technical support: ${SITE.email} · Phone: ${SITE.phone} (Monday to Saturday, 8:30 AM – 6:30 PM IST).`,
      "Priority WhatsApp and dedicated account managers are included on Scale and Enterprise plans.",
    ],
  },
  {
    id: "resources",
    title: "Related resources",
    items: [
      {
        tag: "Answers",
        title: "Frequently Asked Questions",
        detail:
          "Detailed answers covering offline POS, hardware, VAT, EPF/ETF and LKR pricing.",
        href: "/faq",
      },
      {
        tag: "Developers",
        title: "API & Webhook Docs",
        detail:
          "Connect custom storefronts, ERPs and automation tools via REST API.",
        href: "/docs",
      },
    ],
  },
];

export default function HelpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Help Centre"
        title="Help Centre"
        metaLabel="Colombo support · Mon–Sat 8:30 AM – 6:30 PM IST"
        intro="Everything you need to set up CoDesk, train your branch staff, connect printers and keep daily operations running smoothly."
        heroActions={[
          { label: "Browse FAQ", href: "/faq", primary: true },
          { label: "Migration guide", href: "/migration" },
        ]}
        sections={sections}
      />
    </>
  );
}

