import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Accounting — journals, payments & period close",
  description:
    "Use the CoDesk Account Center: chart of accounts, manual journal entries with balance rules, supplier/customer payments, bills and invoices, aging, period lock, fiscal year close and the core financial reports.",
  alternates: { canonical: "/tutorials/accounting" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Tutorials", item: `${SITE.url}/tutorials` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Accounting",
      item: `${SITE.url}/tutorials/accounting`,
    },
  ],
};

const sections = [
  {
    id: "model",
    title: "How CoDesk books entries",
    body: [
      "CoDesk is double-entry: every movement of value becomes a journal entry whose debits equal its credits, in base currency. You don't post most of them — the system does:",
    ],
    list: [
      "GRN received → stock asset up, supplier payable up.",
      "POS sale / invoice → cash or receivable up, revenue up, COGS up and stock down.",
      "Supplier payment → payable down, cash/bank down.",
      "Purchase return → payable down (credit), stock down.",
      "Payroll run → expense lines up (export a journal from any run if your chart wants it).",
    ],
    note:
      "The Account Center is deliberately gated on finance permissions only — your accountant doesn't need supplier or purchase rights to close the books. Any finance, account, journal, payment, bill, period, currency, tax or bank view right opens the reads.",
  },
  {
    id: "setup",
    title: "Step 1 · Chart of accounts",
    body: [
      "Accounting → Chart of accounts. If your organization has never posted, seed the standard chart first, then customize.",
    ],
    steps: [
      {
        title: "Ensure the chart exists",
        detail:
          "Use Ensure chart to create the standard asset/liability/equity/revenue/expense accounts if missing — safe to run more than once.",
      },
      {
        title: "Add what you need",
        detail:
          "New account for extra accounts (a specific bank, a prepaid expense). Accounts must belong to your organization and be active to appear on journal lines.",
      },
      {
        title: "Set the base currency once",
        detail:
          "Set your base currency under Currencies. Foreign-currency documents carry their own exchange rate; the ledger stores base amounts alongside.",
      },
    ],
  },
  {
    id: "journal",
    title: "Step 2 · Manual journal entries",
    body: [
      "For anything the system doesn't book itself — accruals, corrections, opening balances — use Accounting → Journal entries → New entry.",
    ],
    steps: [
      {
        title: "Date and description",
        detail:
          "Entry date (defaults to today) and a description that will show on ledgers and reports.",
      },
      {
        title: "Add lines",
        detail:
          "Each line: account, then debit OR credit (never both, never negative, never zero), with optional party, tax code, cost centre and per-line description.",
      },
      {
        title: "Draft or post",
        detail:
          "Save as draft for review (still deletable), or post it immediately. Drafts post later from the entry's actions when you're sure.",
      },
      {
        title: "Mistake? Reverse, don't edit",
        detail:
          "Posted entries are corrected with Reverse — a mirroring entry, original left intact. Only drafts can be deleted.",
      },
    ],
    note:
      "Validation is strict and happens before anything is written: at least one debit and one credit, no line with both sides, no negative amounts (flip to the opposite side instead), no zero lines, and every account must be active and belong to your organization. Unbalanced totals are rejected outright.",
  },
  {
    id: "payments",
    title: "Step 3 · Payments, bills & invoices",
    body: [
      "Accounting → Payments records money moving against the supplier and customer ledgers.",
    ],
    list: [
      "New payment: pick party, amount and method; allocate against open bills/invoices so aging stays accurate.",
      "Partial payments are first-class — allocation, not amount, drives the outstanding balance.",
      "A mistaken payment is un-booked with Reverse, not deleted.",
      "Outstanding shows everything still owed, per party.",
      "Party statements give the full running statement for a supplier, customer or distributor.",
      "Bills and invoices have their own screens — statuses and amounts feed aging.",
    ],
  },
  {
    id: "aging",
    title: "Step 4 · Aging & outstanding",
    body: [
      "Three aging views, same date-bucket logic (current / 30 / 60 / 90+ days):",
    ],
    table: {
      head: ["View", "Answers"],
      rows: [
        ["AR aging", "Who owes you — customer receivables by age"],
        ["AP aging", "Who you owe — supplier payables by age"],
        ["Distributor aging", "Distributor balances by age"],
      ],
    },
    note:
      "Aging reads allocations, so keep payments allocated rather than lumped — an unallocated payment won't reduce the right bucket.",
  },
  {
    id: "periods",
    title: "Step 5 · Close the period, close the year",
    body: [
      "Once a month is final, lock it — locked periods reject new postings, which is what makes the reports trustworthy.",
    ],
    steps: [
      {
        title: "Lock the period",
        detail:
          "Lock from the Periods screen (needs the period-close right). Postings dated inside it fail until you unlock.",
      },
      {
        title: "Unlock only for corrections",
        detail:
          "Unlock, fix it, re-lock. Every lock/unlock is an auditable event.",
      },
      {
        title: "Close the fiscal year",
        detail:
          "Closing a fiscal year finalizes it; create new years from the Fiscal years screen. Closed years don't reopen casually — support does that.",
      },
    ],
    note:
      "The accounting module must be enabled org-wide: if it's switched off, accounting screens return 'Module Disabled: The Accounting Module is disabled for your organization.'",
  },
  {
    id: "reports",
    title: "Step 6 · The reports",
    table: {
      head: ["Report", "Use it for"],
      rows: [
        ["Trial balance", "Debits = credits check across all accounts"],
        ["Profit & loss", "Revenue vs expenses for a date range"],
        ["Balance sheet", "Assets = liabilities + equity at a date"],
        ["Account ledger", "Every line in one account, running balance"],
        ["Parity", "Legacy vs Account Center consistency check"],
      ],
    },
    list: [
      "Dashboard summary for the headline numbers.",
      "Payroll runs export a ready-made journal for your chart.",
      "Party statements double as a customer/supplier-facing balance confirmation.",
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "My journal won't post — 'a line has both a debit and a credit'.",
        a: "Split it into two lines, one debit-only and one credit-only. Also remove zero lines and never use negatives — flip to the opposite side instead. Everything is validated before anything is written.",
      },
      {
        q: "Which permission do I need?",
        a: "Reads: any one finance, account, journal, payment, bill, period, currency, tax or bank view right. Writing journals: journal create or finance manage. Posting: journal post. Reversing: journal reverse. Payments: payment create / payment reverse.",
      },
      {
        q: "Can I edit a posted journal entry?",
        a: "No — reverse it and post a corrected entry. Drafts can be edited or deleted freely. This keeps a complete audit trail.",
      },
      {
        q: "Do I need supplier rights to see payables?",
        a: "No — the Account Center is intentionally independent of operational permissions. Your accountant can work purely with finance keys.",
      },
      {
        q: "Why does the ledger show entries I didn't make?",
        a: "They're automatic: GRNs, sales, returns and payments all post themselves. The source document (GRN number, sale number, payment reference) is on the entry — trace it back there.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 02",
        title: "Purchases & returns",
        detail: "The documents that create payables in the first place.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Tutorial 05",
        title: "Roles & permissions",
        detail: "Post and reverse as separate rights.",
        href: "/tutorials/permissions",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Opening balances for accounts, suppliers and customers.",
        href: "/migration",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Ledger discrepancies, period lock and common fixes.",
        href: "/help",
      },
    ],
  },
];

export default function AccountingTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 06 · Accounting"
        title="Journals, payments & period close"
        metaLabel="Double-entry, mostly posted for you"
        intro="Sales, purchases and payroll book themselves — the Account Center is where you seed the chart, post what they can't, pay parties against open documents, age the balances and lock periods so the numbers stay final."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: CRM", href: "/tutorials/crm" },
        ]}
        sections={sections}
        contactTitle="Migrating your books?"
        contactBody={
          <>
            Opening balances and chart mapping are part of every onboarding —
            email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a> or read
            the <a href="/migration">migration guide</a>.
          </>
        }
      />
    </>
  );
}
