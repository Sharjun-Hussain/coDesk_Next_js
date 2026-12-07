import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Financial reports & the auto-posting map",
  description:
    "Read CoDesk's financial reports — trial balance, profit & loss, balance sheet, account ledger and the parity check — plus a map of which business event posts which journal entry, and why the same event can never post twice.",
  alternates: { canonical: "/tutorials/financial-reports" },
};

const sections = [
  {
    id: "reports",
    title: "The five reports",
    body: [
      "Accounting → Reports. All five read from the same double-entry journal, filtered by date range — so if they disagree with each other, something is genuinely wrong and the parity check (below) finds it.",
    ],
    table: {
      head: ["Report", "Answers", "Use it for"],
      rows: [
        ["Trial balance", "Debit and credit totals per account as of a date", "Month-end sanity check: total debits = total credits"],
        ["Profit & loss", "Revenue − expenses over a period", "Did we make money this month/quarter?"],
        ["Balance sheet", "Assets, liabilities and equity at a point in time", "What do we own and owe right now?"],
        ["Account ledger", "Every movement on one account, running balance", "Why is this bank/VAT account showing that number?"],
        ["Parity check", "Legacy transaction log vs journal, per account", "Detecting a posting that went wrong after imports"],
      ],
    },
    list: [
      "Date presets follow your fiscal calendar — current quarter, previous quarter, year-to-date, previous year all derive from the fiscal year end you set (31 Mar default).",
      "The dashboard's summary (cash position, AR/AP totals) uses the same data — it's the reports at a glance.",
      "Reports are read-only by design: fix numbers with journals and reversals, never by editing a report.",
    ],
  },
  {
    id: "map",
    title: "The auto-posting map",
    body: [
      "You rarely post by hand — the system does it when business events happen. This is the map: which event books which lines.",
    ],
    table: {
      head: ["Business event", "Debit", "Credit"],
      rows: [
        ["GRN received (supplier delivery)", "Stock asset ↑", "Accounts payable ↑"],
        ["POS sale / invoice paid by cash or card", "Cash/Bank ↑", "Revenue ↑"],
        ["POS sale / invoice on account", "Accounts receivable ↑", "Revenue ↑"],
        ["Same sale: cost side", "COGS expense ↑", "Stock asset ↓"],
        ["Customer payment allocated to invoice", "Cash/Bank ↑", "Accounts receivable ↓"],
        ["Supplier payment allocated to bill", "Accounts payable ↓", "Cash/Bank ↓"],
        ["Purchase return (credit from supplier)", "Accounts payable ↓ (credit)", "Stock asset ↓"],
        ["Expense recorded", "Expense category ↑", "Cash/Bank ↓"],
        ["Cheque cleared to a bank account", "Bank account ↑ / movement", "Per source document"],
        ["Cheque bounced", "Reversal of the promised movement", "Reversal counterpart"],
        ["Manual journal (accruals, corrections)", "Whatever you wrote", "Whatever you wrote (must balance)"],
      ],
    },
    note: "Account roles (AR, AP, cash, bank, VAT, inventory, retained earnings) come from your finance settings — if a line lands in the wrong account, fix the role mapping in Chart of accounts & settings, not the individual entry.",
  },
  {
    id: "idempotency",
    title: "Why the same event never posts twice",
    body: [
      "Every automatic posting carries its source — the exact document that caused it. Before writing, the ledger checks whether that source has already posted:",
    ],
    list: [
      "One source document → one journal entry. A retried GRN, a double-tapped settlement or a sync replay can't duplicate the entry.",
      "Reversals are written as their own records (marked as reversals of the original) — never by editing or deleting the first entry.",
      "Manual journals you write yourself are the exception: they're their own source, so entering the same correction twice is on you — give corrections distinctive descriptions.",
      "This is also why offline POS sync is safe: a sale that posts during offline mode posts exactly once when it syncs.",
    ],
    note: "If you ever suspect a duplicate, run the parity check before hand-editing anything — it will show you the account and the difference.",
  },
  {
    id: "parity",
    title: "The parity check",
    body: [
      "Accounting → Reports → Parity. It compares two histories that must agree: the legacy transaction log (one row per movement) and the double-entry journal (debits and credits per account). It walks every account, nets both sides, and lists any mismatch with the difference.",
    ],
    steps: [
      {
        title: "Run it after any bulk import",
        detail: "Migration days, mass corrections, restoring a backup — parity is the fastest proof that both histories still agree.",
      },
      {
        title: "Read the mismatch list",
        detail: "Each row: account, both nets, the difference. A non-zero difference means one side recorded something the other didn't.",
      },
      {
        title: "Fix with a journal, then re-run",
        detail: "Post the correcting journal (or reverse the bad entry), re-run parity, and only stop when the list is empty.",
      },
    ],
  },
  {
    id: "month-end",
    title: "The month-end sequence",
    steps: [
      {
        title: "Reconcile the big accounts",
        detail: "Bank, cash, VAT, AR and AP: open each ledger, compare against the real world (bank statement, supplier statements).",
      },
      {
        title: "Check AR/AP aging",
        detail: "Payments, bills & aging — anything in Over 90 gets chased this week, not next.",
      },
      {
        title: "Run trial balance and P&L",
        detail: "Debits equal credits; P&L matches your expectation of the month. Investigate surprises now.",
      },
      {
        title: "Run parity",
        detail: "Empty mismatch list = both histories agree.",
      },
      {
        title: "Lock the period",
        detail: "Accounting → Settings → lock. Late entries are now rejected instead of silently changing closed numbers.",
      },
    ],
    note: "Close the fiscal year only after every period in it is locked and the year's reports are signed off — profit then rolls to retained earnings and the year is read-only.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Trial balance balances but P&L looks wrong.",
        a: "Trial balance only proves debits = credits, not that things are in the right accounts. Open the account ledgers for the suspicious lines — the auto-posting map above tells you where each event should have landed.",
      },
      {
        q: "A report shows a number I can't explain.",
        a: "Drill into the account ledger for the line — every figure lists its source documents underneath. The explanation is always one click away.",
      },
      {
        q: "Can two people post the same event?",
        a: "Not through the system's automatic postings — the source guard blocks it. Manual journals are the open door; use distinctive descriptions and require remarks (a finance setting) to keep them auditable.",
      },
      {
        q: "Which permissions?",
        a: "Reading reports: any finance/account/journal view right. Posting and reversing: journal:create/post/reverse or finance:manage. Locking periods: period:close or finance:manage.",
      },
      {
        q: "Where do payroll costs show up?",
        a: "Expense lines land in the P&L when you export a journal from a payroll run — see the HRM & payroll tutorial for the export step.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial E2",
        title: "Chart of accounts & settings",
        detail: "The account roles and fiscal calendar these reports run on.",
        href: "/tutorials/chart-of-accounts",
      },
      {
        tag: "Tutorial E3",
        title: "Payments, bills & aging",
        detail: "Where customer and supplier money gets allocated.",
        href: "/tutorials/payments-aging",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting: journals & close",
        detail: "Manual journals, reversals and the close workflow.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Opening balances — the other reason to run parity.",
        href: "/migration",
      },
    ],
  },
];

export default function FinancialReportsTutorial() {
  return (
    <TutorialPage
      slug="financial-reports"
      name="Financial reports"
      eyebrow="Tutorials · E5 · Accounting"
      title="Financial reports & the auto-posting map"
      metaLabel="Five reports · What posts what · Never twice"
      intro="The reference page for your numbers: what each of the five financial reports answers, a complete map of which business event posts which journal lines, why the same event can never post twice, how the parity check catches anything that slips, and the month-end sequence that closes it all."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Expenses & cheques", href: "/tutorials/expenses-cheques" },
      ]}
      sections={sections}
      contactTitle="Want a month-end close run with you?"
      contactBody={
        <>
          Our onboarding team walks through a first close live — email{" "}
          <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
