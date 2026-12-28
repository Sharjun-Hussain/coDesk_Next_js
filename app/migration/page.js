import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Move to CoDesk: ERP Data Migration Guide",
  description:
    "How to move products, stock balances, customers, suppliers and accounts into CoDesk, with templates, checks, opening balances and a go-live checklist.",
  path: "/migration",
});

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
    id: "templates",
    title: "Step 1 · Templates & export mapping",
    body: [
      "Every import starts from CoDesk's own template — never from your old system's raw export. The templates exist so validation can catch problems before anything is written.",
    ],
    steps: [
      {
        title: "Export from the old system",
        detail:
          "Pull CSV/Excel sheets for products, customers, suppliers and stock. One sheet per master — don't merge customers and suppliers into one file.",
      },
      {
        title: "Download the CoDesk template",
        detail:
          "Each import screen (Products → Import, and the equivalents for contacts and stock) offers a template with the exact columns expected, including which are required.",
      },
      {
        title: "Map columns one master at a time",
        detail:
          "Match your export's columns to the template headers. Common traps: price columns formatted as text, dates in DD/MM/YYYY vs YYYY-MM-DD, and category names that must match existing records exactly.",
      },
      {
        title: "Resolve duplicates before uploading",
        detail:
          "Decide in advance what happens to items that already exist — CoDesk flags duplicates rather than silently overwriting, so an ambiguous row fails validation instead of corrupting a good record.",
      },
    ],
    note:
      "Keep your original exports untouched as the source of truth. Every re-upload should be a corrected copy of the same file, so you can always diff what changed.",
  },
  {
    id: "validation",
    title: "Step 2 · Validation & the dry run",
    body: [
      "Imports validate before they commit. Treat the first upload as a dry run, even when it succeeds.",
    ],
    table: {
      head: ["Validation", "What it catches", "Fix"],
      rows: [
        [
          "Required fields",
          "Rows with an empty product name or missing contact",
          "Fill the blank cell — usually a shifted column or blank line",
        ],
        [
          "Reference integrity",
          "Rows pointing at a category, brand or unit that doesn't exist",
          "Create the master first, or correct the spelling to match",
        ],
        [
          "Duplicates",
          "SKUs or barcodes that already exist in the workspace",
          "Skip the row, or merge into the existing record afterwards",
        ],
        [
          "Types & formats",
          "Text in price/quantity columns, bad dates",
          "Reformat the column and re-upload — only failed rows need fixing",
        ],
        [
          "Branch existence",
          "Stock rows naming a branch you haven't created",
          "Create the branch first, then import the stock",
        ],
      ],
    },
    list: [
      "The import response reports succeeded and failed rows with per-row reasons — read it fully before celebrating.",
      "Re-uploads are safe: already-imported rows are skipped, so you fix only the failures and send the file again.",
      "Never hand-fix import failures with manual edits in between — decide the file's contents once, so you can re-run the whole import deterministically.",
    ],
  },
  {
    id: "opening",
    title: "Step 3 · Opening balances (the part that must be exact)",
    body: [
      "Masters can be fixed later; opening balances cannot — they become the history everything reconciles against. Import them last, after masters are verified.",
    ],
    steps: [
      {
        title: "Freeze the old system",
        detail:
          "Pick a cutover date and stop creating new documents in the legacy tool (or note them for manual re-entry). You need one clean snapshot, not a moving target.",
      },
      {
        title: "Lock closing stock per branch",
        detail:
          "Quantities are branch-specific — export them per warehouse, not as a company total. For batch-tracked items include batch numbers and expiry dates.",
      },
      {
        title: "Lock party balances",
        detail:
          "What each customer owes you and what you owe each supplier, per account. These become opening receivable/payable entries on the ledgers.",
      },
      {
        title: "Trial balance for the books",
        detail:
          "If you're adopting the Account Center, import opening entries so assets = liabilities + equity from day one. The parity report exists to verify this afterwards.",
      },
      {
        title: "Load opening stock as a real movement",
        detail:
          "Opening stock posts a stock-in with your remark — it shows in the audit trail, so month-one reconciliation stays explainable.",
      },
    ],
    note:
      "Sequence matters: branches → categories/brands/units → products → contacts → opening stock → party balances → trial balance. Importing stock before the branch exists, or products before their units, is the most common cause of a failed first pass.",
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
    id: "checklist",
    title: "Checklist before cutover",
    body: [
      "Work top to bottom — each item is a real failure we've seen on a go-live weekend.",
    ],
    steps: [
      {
        title: "Reconcile physical stock for top movers",
        detail:
          "Count your fastest-moving SKUs before exporting opening stock. An opening quantity you never verified becomes a discrepancy you chase forever.",
      },
      {
        title: "Close the legacy books",
        detail:
          "Finish or cancel draft invoices and unposted supplier bills in the old tool — decide each one rather than importing ambiguity.",
      },
      {
        title: "Verify hardware at every counter",
        detail:
          "Thermal printer paper sizes, label printers and barcode scanners tested per branch — with a printed test receipt from the actual CoDesk tab.",
      },
      {
        title: "Create branches, roles and users first",
        detail:
          "Opening stock needs its branches; imports need their users; staff need roles before training day. Configuration imports can't run ahead of this.",
      },
      {
        title: "Dry-run the imports in the sandbox",
        detail:
          "Everything through validation, with row counts checked against your source files — a successful import of 418 of 421 rows means three rows still need a decision.",
      },
      {
        title: "Train on the migrated data, not sample data",
        detail:
          "Cashiers should ring real products through the real POS in the sandbox. Barcode scans and prices are the two things they'll test first on day one.",
      },
    ],
    note:
      "Cutover day: freeze the old system, run the final opening-balance imports, open the first shift, and keep our onboarding team on standby for the first hour of live billing.",
  },
  {
    id: "after",
    title: "The first week after go-live",
    faqs: [
      {
        q: "Stock doesn't match what we counted.",
        a: "Compare against your source export first — if the import matched, the difference is in movements since cutover (a GRN or adjustment you forgot). Correct with a documented stock adjustment, never by re-running the opening import.",
      },
      {
        q: "A customer's balance looks wrong.",
        a: "Check whether their opening balance imported against the right party — near-duplicate customer names are the usual cause. Merge duplicates (which keeps history) and adjust the balance with a journal entry, not an edit.",
      },
      {
        q: "Do we keep the old system?",
        a: "Read-only, for one accounting period at least. You'll need it for lookups while the first month's reports are checked against what you remember.",
      },
      {
        q: "What if we spot an error after go-live?",
        a: "Masters can be corrected in place; history is corrected with documents (returns, adjustments, journal reversals). Raise a ticket with the row and the expected value — import-time errors found in week one are fixable in bulk.",
      },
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
        intro="Switch from Excel, Tally, QuickBooks or legacy desktop POS to CoDesk without losing your product catalog, stock batches or opening balances — templates, validation, opening balances and the cutover checklist in the order that actually works."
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
