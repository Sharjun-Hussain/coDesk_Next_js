import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Migration Guide",
  description:
    "How Sri Lankan businesses migrate products, stock balances, customers, suppliers and chart of accounts into CoDesk in 48 hours.",
  alternates: { canonical: "/migration" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Migration Guide",
      item: `${SITE.url}/migration`,
    },
  ],
};

const sections = [
  {
    id: "what-migrates",
    title: "What you can bring over",
    body: [
      "Whether you are moving from Excel spreadsheets, QuickBooks, Tally, Xero or an older desktop POS, you do not need to start from scratch. Our onboarding team helps clean, validate and import your master records.",
    ],
    items: [
      {
        tag: "Catalog",
        title: "Products, SKUs & barcodes",
        detail:
          "Item codes, categories, brands, units of measure, tax rates, cost & selling prices.",
      },
      {
        tag: "Stock",
        title: "Opening stock & batches",
        detail:
          "Warehouse-by-warehouse quantities, batch numbers, expiry dates and valuation.",
      },
      {
        tag: "Contacts",
        title: "Customers & suppliers",
        detail:
          "Contact details, VAT/TIN numbers, credit terms and opening receivable/payable balances.",
      },
      {
        tag: "Finance & HR",
        title: "Chart of accounts & staff",
        detail:
          "Trial balance opening entries, employee profiles, EPF numbers and salary structures.",
      },
    ],
  },
  {
    id: "timeline",
    title: "4-step migration timeline",
    body: [
      "Most SMEs with 1–5 branches complete their cutover over a single weekend without interrupting weekday counter billing.",
    ],
    items: [
      {
        tag: "Step 01 · Day 1",
        title: "Export & template mapping",
        detail:
          "Export your current CSV/Excel sheets. Our team maps columns into CoDesk import templates and flags duplicates.",
      },
      {
        tag: "Step 02 · Day 1",
        title: "Sandbox dry run",
        detail:
          "We load your data into a test workspace so you can verify stock values, prices and invoice layouts.",
      },
      {
        tag: "Step 03 · Day 2",
        title: "Opening balances cutover",
        detail:
          "Lock closing stock and customer/supplier balances from your old system and import final figures.",
      },
      {
        tag: "Step 04 · Live",
        title: "Staff training & go-live",
        detail:
          "Run live POS receipts, GRNs and mobile DMS sync with our Colombo onboarding team on standby.",
      },
    ],
  },
  {
    id: "tips",
    title: "Checklist before cutover",
    body: [
      "1. Reconcile physical stock counts for your top-moving SKUs before exporting opening stock.",
      "2. Close out any pending draft invoices or unposted supplier bills in your legacy tool.",
      "3. Confirm thermal printer and barcode label paper sizes at each branch counter.",
    ],
  },
];

export default function MigrationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Onboarding"
        title="Migration Guide"
        metaLabel="Zero-downtime cutover · Assisted CSV & legacy imports"
        intro="Switch from Excel, Tally, QuickBooks or legacy desktop POS to CoDesk without losing your product catalog, stock batches or opening balances."
        heroActions={[
          {
            label: "Book assisted migration",
            href: `mailto:${SITE.salesEmail}?subject=Assisted%20Migration`,
            primary: true,
          },
          { label: "Visit Help Centre", href: "/help" },
        ]}
        sections={sections}
        contactTitle="Want us to handle the import?"
        contactBody={
          <>
            Send your sample Excel/CSV exports to{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a> and our
            onboarding engineers will prepare your workspace for free during
            trial.
          </>
        }
      />
    </>
  );
}

