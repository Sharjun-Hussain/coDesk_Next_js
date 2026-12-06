import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Chart of accounts & accounting settings",
  description:
    "Set up the CoDesk general ledger: ensure the standard chart, account roles (AR, AP, retained earnings, cash, bank, VAT, inventory), fiscal year end presets (31 Mar / 31 Dec / 30 Jun / 30 Sep), quarters, strict period lock and the organization accounting toggle.",
  alternates: { canonical: "/tutorials/chart-of-accounts" },
};


const sections = [
  {
    id: "concept",
    title: "What the chart is for",
    body: [
      "The chart of accounts is the skeleton every automatic posting hangs on. When a POS sale books revenue, a GRN books stock and payable, or a payment clears a bill, CoDesk picks the accounts from this chart. If the chart is missing accounts, entries fail or land in the wrong place — so this is the first thing to get right, before your first live transaction.",
    ],
    list: [
      "Accounts are per-organization: each org seeds and manages its own chart.",
      "Only active accounts appear on journal lines.",
      "You don't post most entries yourself — the system does, using the roles below.",
      "Manual journals (accruals, corrections, opening balances) are the exception.",
    ],
    note: "Permission: reading the chart needs any finance/account view right; changing it needs account:manage or finance:manage. Your accountant can hold these without getting sales or purchase rights — that's deliberate.",
  },
  {
    id: "enable",
    title: "Step 0 · Is accounting even on?",
    body: [
      "Accounting is a module, not an assumption. Two gates decide whether the screens exist at all:",
    ],
    table: {
      head: ["Gate", "Where", "Effect when off"],
      rows: [
        [
          "Organization accounting toggle",
          "Organization settings → Accounting Module",
          "Accounting screens hidden for that org entirely",
        ],
        [
          "Plan / suite entitlement",
          "Your subscription tier (Essential excludes accounting)",
          "Module unavailable regardless of the toggle",
        ],
      ],
    },
    list: [
      "The toggle is a master switch — flip it on before doing anything else in this tutorial.",
      "If Accounting is missing from your sidebar: check entitlement first, toggle second, permissions third.",
      "Turning it off later hides the screens; it does not delete posted history.",
    ],
  },
  {
    id: "ensure",
    title: "Step 1 · Seed the standard chart",
    body: [
      "Accounting → Chart of accounts → Ensure chart. This creates the standard asset, liability, equity, revenue and expense accounts if they don't exist yet. It's safe to run more than once — already-created accounts are skipped, never duplicated.",
    ],
    steps: [
      {
        title: "Run Ensure chart on a fresh org",
        detail: "One click. If your organization has never posted, do this first — every other step depends on the accounts existing.",
      },
      {
        title: "Review what was created",
        detail: "Browse the list: asset, liability, equity, revenue and expense classes, each with its normal-balance side. Deactivate anything your business genuinely doesn't use — don't delete.",
      },
      {
        title: "Add org-specific accounts",
        detail: "New account for anything extra: a specific bank account, a prepaid expense, a grant income account. Each carries a code, name, type and active flag.",
      },
    ],
    note: "Run Ensure chart before importing opening balances — an opening journal against a chart that doesn't exist yet is the classic first-day failure.",
  },
  {
    id: "roles",
    title: "Step 2 · Account roles (the seven that matter)",
    body: [
      "Under Accounting → Settings you map seven roles. These are the accounts automatic postings reach for — leave one blank and the corresponding event can't book:",
    ],
    table: {
      head: ["Role", "Used when…", "Typical account"],
      rows: [
        ["AR", "A customer invoice or delivery-note invoice books receivable", "Accounts receivable"],
        ["AP", "A GRN or supplier bill books payable", "Accounts payable"],
        ["Retained earnings", "A fiscal year closes and profit moves to equity", "Retained earnings"],
        ["Cash", "A cash tender settles a sale or payment", "Cash on hand"],
        ["Bank", "Card/bank settlements and bank payments", "Bank account"],
        ["VAT", "Tax is charged or reclaimed on documents", "VAT control"],
        ["Inventory", "Stock value moves on GRN, COGS, production", "Inventory asset"],
      ],
    },
    list: [
      "Pick these once, early — they're stored as finance settings for the organization.",
      "A sale paid by card uses the Cash/Bank role; a sale on account uses AR until a payment allocates against it.",
      "If a report looks wrong (e.g. VAT not showing), check the role mapping before suspecting the transaction.",
    ],
  },
  {
    id: "fiscal",
    title: "Step 3 · Fiscal year end & quarters",
    body: [
      "Accounting → Settings → Fiscal. Pick your year end from the four presets — this drives every period, quarter and report date in the system:",
    ],
    table: {
      head: ["Preset", "Fiscal year runs", "Common for"],
      rows: [
        ["31 March (default)", "01 Apr → 31 Mar", "Sri Lanka & UK statutory years"],
        ["31 December", "01 Jan → 31 Dec", "Calendar-year businesses"],
        ["30 June", "01 Jul → 30 Jun", "Australia & mid-year filers"],
        ["30 September", "01 Oct → 30 Sep", "US federal / Q3 year ends"],
      ],
    },
    list: [
      "Changing the preset regenerates the quarter schedule automatically — Q1..Q4 boundaries follow your year end, not the calendar.",
      "Report date presets (current quarter, previous quarter, year-to-date, previous year) all derive from this setting.",
      "The dashboard's default date range uses the same fiscal calendar (e.g. 31 Mar year end → dashboard ends 31 March).",
      "Set the active fiscal year label (e.g. 'FY 2026 - 2027') so reports and documents name the right period.",
    ],
    note: "Set the year end BEFORE posting anything. Changing it after entries exist re-cuts period boundaries around live data — fixable, but messy and easy to misread.",
  },
  {
    id: "periods",
    title: "Step 4 · Periods, lock & fiscal year close",
    body: [
      "CoDesk guards the books with periods. Two levels of protection:",
    ],
    table: {
      head: ["Control", "What it does", "Permission"],
      rows: [
        ["Lock a period", "Blocks new postings dated inside that period", "period:close or finance:manage"],
        ["Unlock a period", "Reopens it for corrections", "period:close or finance:manage"],
        ["Close a fiscal year", "Finalizes the year and rolls profit to retained earnings", "period:close or finance:manage"],
      ],
    },
    steps: [
      {
        title: "Close each month as it ends",
        detail: "After month-end reconciliation, lock the period. Late-dated entries now get rejected instead of silently changing closed numbers.",
      },
      {
        title: "Use strict lock when you need a hard cut",
        detail: "The strict-lock setting in finance settings makes the lock absolute — no backdoor postings into closed periods. Recommended on for anyone reporting externally.",
      },
      {
        title: "Close the fiscal year last",
        detail: "Once every period in the year is locked and reports are signed off, close the fiscal year. Profit moves to retained earnings and the year becomes read-only.",
      },
    ],
    note: "Unlock is always available for genuine corrections — the lock exists to make you do it deliberately, not to make it impossible. Journal reversal (not deletion) is the correct way to fix a posted entry.",
  },
  {
    id: "vouchers",
    title: "Step 5 · Voucher numbering rules",
    body: [
      "Also under Settings → finance: the journal voucher prefix (default JV-), auto-numbering, the double-entry enforcement toggle and the optional 'remarks required' rule.",
    ],
    list: [
      "Auto-numbering on: journals get sequential, gap-free numbers — turn off only if an external system dictates your numbering.",
      "Enforce double-entry on: entries that don't balance are rejected at save. Keep this on; there is almost no legitimate reason off.",
      "Require remarks: makes a description mandatory on every journal — good discipline for teams where several people post.",
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Ensure chart said nothing changed.",
        a: "That means the standard accounts already exist — it's idempotent by design. Nothing was duplicated; check the list for what's already there.",
      },
      {
        q: "Which accounts should I map to Cash vs Bank?",
        a: "Cash for physical till money and cash tenders; Bank for card settlements, transfers and bank-originated payments. If you only ever settle to one account, mapping both there is acceptable — split them once you reconcile separately.",
      },
      {
        q: "Can I change the fiscal year end later?",
        a: "Yes, but do it before your first close if at all possible. It regenerates period and quarter boundaries; existing postings stay dated where they were, which can straddle the new boundaries confusingly.",
      },
      {
        q: "Who in my team needs these rights?",
        a: "The accountant: account:manage, period:close, journal:*, finance:*. Bookkeeping staff: journal:create/post and payment rights. Everyone else can hold plain finance:view to read reports.",
      },
      {
        q: "Accounting screens are missing entirely.",
        a: "In order: plan includes accounting (Essential doesn't), the org accounting toggle is on, then your user holds at least one finance/account view permission. All three must pass.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial E3",
        title: "Payments, bills & aging",
        detail: "Allocations, reversals, party statements and the AR/AP aging buckets.",
        href: "/tutorials/payments-aging",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting: journals & close",
        detail: "Manual entries, period close and the core reports.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Tutorial 05",
        title: "Purchases & GRN",
        detail: "The transactions that book into AP and inventory.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Opening balances and mapping your old chart.",
        href: "/migration",
      },
    ],
  },
];

export default function ChartOfAccountsTutorial() {
  return (
    <>
            <TutorialPage slug="chart-of-accounts" name="Chart of accounts"
        eyebrow="Tutorials · E2 · Accounting"
        title="Chart of accounts & accounting settings"
        metaLabel="Enable → seed → map roles → set fiscal year → lock periods"
        intro="The one-time ledger setup: turning accounting on for the organization, seeding the standard chart, mapping the seven account roles every automatic posting depends on, choosing your fiscal year end (31 Mar / 31 Dec / 30 Jun / 30 Sep) and its quarters, and locking periods so closed numbers stay closed."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Payments & aging", href: "/tutorials/payments-aging" },
        ]}
        sections={sections}
        contactTitle="Migrating an existing chart of accounts?"
        contactBody={
          <>
            We map legacy account codes onto the CoDesk chart during
            onboarding — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            or see the <a href="/migration">migration guide</a>.
          </>
        }
      />
    </>
  );
}
