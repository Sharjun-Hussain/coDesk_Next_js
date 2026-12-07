import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Expenses & cheques",
  description:
    "Run day-to-day spend in CoDesk: expense categories, expense claims with attachments, and the cheque lifecycle — receivable/payable cheques from pending to cleared, bounced or cancelled, with the accounting entries each transition posts.",
  alternates: { canonical: "/tutorials/expenses-cheques" },
};

const sections = [
  {
    id: "overview",
    title: "Two ways money leaves (and arrives)",
    body: [
      "Expenses cover small operational spend — rent, utilities, fuel, repairs — recorded directly against a category with an optional receipt attachment. Cheques cover physical cheque paper moving against a sale, purchase, expense or a manual entry. Both live under Accounting and both feed the ledger.",
    ],
    list: [
      "Both need the accounting_basic module on your plan — if these screens are missing, check entitlement first.",
      "Expenses are category-driven; cheques are document-driven with a status lifecycle.",
      "Neither duplicates a supplier bill: bills come from GRNs, expenses are for spend that has no purchase document.",
    ],
    note: "Canonical screens: Accounting → Expenses and Accounting → Cheques. Older sidebar links exist for both — the Accounting paths are the ones to use and teach.",
  },
  {
    id: "expenses",
    title: "Step 1 · Expenses",
    body: ["Sidebar → Accounting → Expenses."],
    steps: [
      {
        title: "Create categories first",
        detail:
          "Accounting → Expense categories → New. Categories are how spend rolls up in reports — keep them aligned with how your accountant wants to see the P&L (Rent, Utilities, Fuel, Repairs, Marketing).",
      },
      {
        title: "Record the expense",
        detail:
          "Expenses → New: date, category, amount, description and branch. Attach the receipt photo or PDF — attachments are uploaded with the record, so the evidence travels with the entry.",
      },
      {
        title: "Fix or remove mistakes",
        detail:
          "Edit while the expense is still a draft of record; delete when it was entered in error entirely. Once the period it sits in is locked, corrections go through a journal reversal instead.",
      },
    ],
    table: {
      head: ["Action", "Permission"],
      rows: [
        ["Browse expenses & categories", "expense:view"],
        ["Create an expense (with attachment)", "expense:create"],
        ["Edit an expense", "expense:edit"],
        ["Delete an expense", "expense:delete"],
        ["Create a category", "expense:create"],
      ],
    },
    note: "Keep the attachment habit: an expense without a receipt is the first thing an auditor challenges, and the upload field is right there on the form.",
  },
  {
    id: "cheques-model",
    title: "Step 2 · How cheques work",
    body: [
      "Every cheque record answers four questions: which way is the money moving, what document is it for, what state is the paper in, and — once it clears — which bank account took it.",
    ],
    table: {
      head: ["Field", "Values", "Meaning"],
      rows: [
        ["Direction", "receivable / payable", "Cheque you received vs cheque you issued"],
        ["Status", "pending → cleared / bounced / cancelled", "Where the paper is right now"],
        ["Source", "sale / purchase / expense / manual", "Which flow created it"],
        ["Account", "a bank account (required at clearing)", "Which account the money landed in"],
      ],
    },
    list: [
      "Create: Accounting → Cheques → New — direction, party, amount, due date and source.",
      "List and filter by status, type, date range and branch — the week's 'what's due to clear' view.",
      "Permissions: cheque:view to browse, cheque:manage to create and transition (finance:* works everywhere too).",
    ],
  },
  {
    id: "lifecycle",
    title: "Step 3 · The lifecycle (and what each move posts)",
    body: ["Status transitions are deliberately one-way. The transitions that matter:"],
    table: {
      head: ["Transition", "Trigger", "What happens"],
      rows: [
        ["pending → cleared", "Cheques → status → cleared (account + date required)", "Financial transaction posted to the chosen bank account on the cleared date"],
        ["pending → bounced", "Status → bounced", "Reversal-side entries post — the money the cheque promised never moved"],
        ["pending → cancelled", "Status → cancelled", "Closed with no posting; used for voided/withdrawn paper"],
        ["cleared / cancelled", "—", "Terminal. No further status changes, and a cleared cheque can't be deleted"],
      ],
    },
    list: [
      "Clearing demands an account ID — a cheque can't clear into thin air.",
      "Bounced cheques post their reversal automatically; you don't hand-correct the ledger after a bounce.",
      "Deletion is only for pending mistakes — cleared history is permanent by design.",
    ],
    note: "The golden rule: transition, never delete. A bounced cheque that's deleted disappears from the story your accountant needs to tell the bank.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Cheques or Expenses — which do I use?",
        a: "If physical cheque paper is involved, it's a cheque record (even against an expense — the expense records the spend, the cheque records the paper). Pure cash/card/bank spend with no paper: just an expense.",
      },
      {
        q: "The cheque cleared but to the wrong bank account.",
        a: "Cleared is terminal — you can't re-point it. Reverse the effect with a manual journal between the two bank accounts, then keep the original for history. Getting the account right at clearing is the fix-forward.",
      },
      {
        q: "Can I record a cheque before I receive it?",
        a: "Yes — create it as pending with the expected date. It sits in the pending list until you clear, bounce or cancel it.",
      },
      {
        q: "Where's the report for all this?",
        a: "Reports → Finance → Cheques shows the full book by status and date; expenses fold into the P&L by category.",
      },
      {
        q: "Who can do what?",
        a: "expense:* for claims, cheque:* for paper, finance:* as the accountant's blanket rights. All gated behind the accounting_basic module.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial E5",
        title: "Financial reports & auto-posting map",
        detail: "See where expenses and cleared cheques land in the reports.",
        href: "/tutorials/financial-reports",
      },
      {
        tag: "Tutorial E3",
        title: "Payments, bills & aging",
        detail: "The allocation machinery behind supplier and customer money.",
        href: "/tutorials/payments-aging",
      },
      {
        tag: "Tutorial E2",
        title: "Chart of accounts & settings",
        detail: "The bank and cash accounts cheques clear into.",
        href: "/tutorials/chart-of-accounts",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Ledger discrepancies and common accounting fixes.",
        href: "/help",
      },
    ],
  },
];

export default function ExpensesChequesTutorial() {
  return (
    <TutorialPage
      slug="expenses-cheques"
      name="Expenses & cheques"
      eyebrow="Tutorials · E4 · Accounting"
      title="Expenses & cheques"
      metaLabel="Categories → claims with receipts → cheque lifecycle"
      intro="Record operational spend with categories and receipt attachments, then run physical cheques through their lifecycle — pending, cleared, bounced or cancelled — knowing exactly which accounting entry each transition posts and why nothing ever gets deleted."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Financial reports", href: "/tutorials/financial-reports" },
      ]}
      sections={sections}
      contactTitle="Rebuilding your expense categories?"
      contactBody={
        <>
          We align expense categories to your P&L structure during onboarding —
          email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
