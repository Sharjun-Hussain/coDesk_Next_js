import ProductPage from "@/components/ProductPage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Accounting Software Sri Lanka, VAT-Ready",
  description:
    "Double-entry accounting that posts itself from every sale, purchase and payment. Customer and supplier dues, cheques, VAT-ready reports and month-end close.",
  path: "/core/accounting",
});

const stories = [
  {
    scene: "aging",
    tone: "soft",
    title: "See who is late to pay.",
    body: "Customers and suppliers, sorted by how old the bill is.",
  },
  {
    scene: "twice",
    tone: "dark",
    title: "The same bill never counts twice.",
    body: "CoDesk remembers what is already in the books.",
  },
  {
    scene: "lock",
    tone: "yellow",
    title: "Lock the month. Sleep well.",
    body: "Closed numbers stay closed.",
  },
];

const sections = [
  {
    id: "overview",
    title: "Books that post themselves",
    body: [
      "You rarely post by hand - CoDesk books the entry when the business event happens. A GRN raises stock and payables; a paid sale raises cash and revenue; a cost line posts alongside it. Everything reads from one double-entry journal, so trial balance, P&L, balance sheet and ledgers can never disagree with each other.",
    ],
    grid: [
      {
        title: "Auto-posting on every event",
        detail:
          "GRNs, sales, payments, expenses, cheques and payroll journals each post their own lines - with the source document attached so the same event can never post twice.",
      },
      {
        title: "Chart of accounts & roles",
        detail:
          "Ensure the chart once, then map seven account roles - AR, AP, cash, bank, VAT, inventory and retained earnings - so lines always land where your accountant expects.",
      },
      {
        title: "Manual journals, done properly",
        detail:
          "Draft or post, balanced lines only, remarks when you require them, and corrections by reversal - never by editing or deleting a posted entry.",
      },
      {
        title: "Payments, bills & aging",
        detail:
          "Record and allocate customer and supplier payments, reverse mistakes safely, and read five aging buckets (Not due → Over 90) across AR, AP and distributor ledgers.",
      },
      {
        title: "Period lock & fiscal year",
        detail:
          "Lock a period and late entries are rejected instead of silently changing closed numbers; close the year and profit rolls to retained earnings.",
      },
      {
        title: "The parity check",
        detail:
          "Compare the legacy transaction log against the journal, account by account - any mismatch is listed with the exact difference until you've corrected it.",
      },
    ],
  },
  {
    id: "posting",
    title: "The auto-posting map",
    body: [
      "Which event books which lines - the map your accountant will ask for:",
    ],
    table: {
      head: ["Business event", "Debit", "Credit"],
      rows: [
        ["GRN received (supplier delivery)", "Stock asset ↑", "Accounts payable ↑"],
        ["POS sale paid by cash or card", "Cash/Bank ↑", "Revenue ↑"],
        ["Sale on account", "Accounts receivable ↑", "Revenue ↑"],
        ["Same sale: cost side", "COGS expense ↑", "Stock asset ↓"],
        ["Customer payment allocated to invoice", "Cash/Bank ↑", "Accounts receivable ↓"],
        ["Supplier payment allocated to bill", "Accounts payable ↓", "Cash/Bank ↓"],
        ["Purchase return (supplier credit)", "Accounts payable ↓", "Stock asset ↓"],
        ["Expense recorded", "Expense category ↑", "Cash/Bank ↓"],
        ["Cheque bounced", "Reversal of the promised movement", "Reversal counterpart"],
        ["Manual journal (accruals, corrections)", "Whatever you wrote", "Whatever you wrote - must balance"],
      ],
    },
    note: "If a line lands in the wrong account, fix the role mapping in Chart of accounts & settings - not the individual entry.",
  },
  {
    id: "never-twice",
    title: "Why the same event never posts twice",
    list: [
      "Every automatic posting carries its source - the exact document that caused it - and the ledger refuses a second entry for a source already posted.",
      "Reversals are written as their own records marked as reversals of the original; the original is never edited or deleted.",
      "A retried GRN, a double-tapped settlement or an offline POS replay all hit the same guard - offline sales sync exactly once for this reason.",
      "Manual journals are their own source, so entering the same correction twice is on you - give corrections distinctive descriptions (and require remarks via a finance setting).",
      "Suspicion of a duplicate? Run the parity check before touching anything - it shows the account and the difference.",
    ],
  },
  {
    id: "close",
    title: "Month-end in five moves",
    steps: [
      {
        title: "Reconcile the big accounts",
        detail:
          "Bank, cash, VAT, AR and AP: open each ledger and compare against the real world - bank statement, supplier statements.",
      },
      {
        title: "Check the aging",
        detail:
          "Anything sitting in Over 90 gets chased this week, not next. Distributor ledgers included.",
      },
      {
        title: "Run trial balance and P&L",
        detail:
          "Debits equal credits; the P&L matches your expectation of the month. Investigate surprises now, not in April.",
      },
      {
        title: "Run parity",
        detail:
          "Empty mismatch list = both histories agree.",
      },
      {
        title: "Lock the period",
        detail:
          "Accounting → Settings → lock. Late entries are now rejected. Close the fiscal year only after every period in it is locked (FY presets: 31 Mar, 31 Dec, 30 Jun, 30 Sep).",
      },
    ],
  },
];

const faqs = [
  {
    q: "Do I need an accountant to use it?",
    a: "No - the postings happen automatically as you trade. But the chart, account roles and close discipline are exactly what your accountant wants to see, and they can work inside CoDesk instead of a spreadsheet.",
  },
  {
    q: "Can I edit a posted journal entry?",
    a: "No - posted entries are corrected by reversal, which writes a new entry against the original. That's the audit trail, not a limitation.",
  },
  {
    q: "Why does the ledger show entries I didn't make?",
    a: "Because the system made them for you - every GRN, sale, payment and cheque clear posts itself. Open the entry's source document to see what caused it.",
  },
  {
    q: "Which permission do I need?",
    a: "Any finance/account/journal view right to read; journal:create/post/reverse (or finance:manage) to post; period:close to lock periods.",
  },
  {
    q: "Is VAT handled?",
    a: "Yes - VAT accounts are one of the seven roles, tax lines post with the sale or purchase, and the tax report reads from the same journal.",
  },
];

const related = [
  {
    title: "Accounting: journals & close",
    href: "/tutorials/accounting",
  },
  {
    title: "Financial reports & auto-posting",
    href: "/tutorials/financial-reports",
  },
  {
    title: "Chart of accounts & settings",
    href: "/tutorials/chart-of-accounts",
  },
  {
    title: "Migration guide",
    href: "/migration",
  },
];

export default function AccountingCorePage() {
  return (
    <ProductPage
      slug="accounting"
      name="Accounting"
      title="Books that close themselves."
      intro="Every sale, bill and payment writes its own entry."
      heroScene="journal"
      stories={stories}
      shot={{
        name: "accounting",
        title: "The real screen",
        label: "CoDesk · Accounting",
        alt: "CoDesk financial overview with cash, receivables, payables and a daily sales chart",
      }}
      sections={sections}
      faqs={faqs}
      related={related}
      contactTitle="Want a first close run with you?"
      contactBody={
        <>
          Our onboarding team walks through your chart, opening balances and a
          first month-end close live - email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </>
      }
    />
  );
}
