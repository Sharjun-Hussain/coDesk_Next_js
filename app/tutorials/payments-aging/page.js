import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Payments, bills & aging (AR/AP)",
  description:
    "Work accounts receivable and payable in CoDesk: record customer and supplier payments, allocate them against invoices and bills, reverse mistakes safely, read party statements, and use the AR, AP and distributor aging reports with their five buckets.",
  alternates: { canonical: "/tutorials/payments-aging" },
};


const sections = [
  {
    id: "model",
    title: "How money-against-documents works",
    body: [
      "Documents (invoices to customers, bills from GRNs) carry an outstanding balance. Payments come in with money; allocations are the links that say which document the money clears. The ledger, the aging reports and the party statements are all just views over those three things.",
    ],
    list: [
      "A payment without allocations is 'unallocated' — cash on account, applied later.",
      "An allocation can never exceed what the document still owes (validated to the cent).",
      "Allocating reduces the document's outstanding; the party's balance drops by the same amount.",
      "Nothing is ever deleted — mistakes are reversed, keeping the audit trail intact.",
    ],
    note: "Permissions: reading needs any finance/payment/bill/invoice view right. Recording payments needs payment:create or finance:manage; reversing needs payment:reverse or finance:manage. Your accountant can hold all of these with zero sales rights.",
  },
  {
    id: "record",
    title: "Step 1 · Record a payment",
    body: ["Two doors into the same machinery — pick by who's paying:"],
    table: {
      head: ["Direction", "Screen", "Books"],
      rows: [
        ["Customer pays you", "Customer ledger → Record payment", "Cash/Bank up, AR down (or unallocated)"],
        ["You pay a supplier", "Supplier ledger → Record payment", "Cash/Bank down, AP down (or unallocated)"],
        ["Any payment, both directions", "Accounting → Payments → New", "Same entries, chosen party and document type"],
      ],
    },
    steps: [
      {
        title: "Pick the party and date",
        detail: "Customer or supplier, payment date, amount and tender (cash, card, bank transfer — the base currency amount is what posts).",
      },
      {
        title: "Allocate against documents",
        detail: "The outstanding list shows open invoices or bills. Allocate whole or partial amounts; the form tells you the unallocated remainder as you go.",
      },
      {
        title: "Leave some unallocated if needed",
        detail: "Overpay or pay on account deliberately: the excess sits as unallocated on the payment and can be allocated later from the payment's detail view.",
      },
    ],
    note: "The service rejects any allocation larger than the document's outstanding — if you see that error, the document was already partly paid by someone else or another payment. Check the payment list before retrying.",
  },
  {
    id: "allocate",
    title: "Step 2 · Allocate & re-allocate later",
    body: ["Money often arrives before you know where to put it. That's fine:"],
    list: [
      "Record the payment with no allocations — it lands as unallocated cash against the party.",
      "Later, open the payment (Accounting → Payments → detail) and allocate against specific documents.",
      "Partial allocation across several documents is normal: one bank transfer clearing three invoices.",
      "The payment detail shows every allocation line with its document reference and amount.",
    ],
    table: {
      head: ["State", "Meaning", "Effect"],
      rows: [
        ["Fully allocated", "Every cent linked to documents", "Documents' outstanding reduced; nothing left to place"],
        ["Partly allocated", "Some linked, some free", "Free remainder allocatable any time"],
        ["Unallocated", "No links yet", "Cash sits against the party balance, not against any bill"],
      ],
    },
  },
  {
    id: "reverse",
    title: "Step 3 · Reverse instead of deleting",
    body: [
      "Bounced cheque, wrong amount, wrong party: reverse the payment (Accounting → Payments → Reverse). A reversal posts the opposite entry on the reversal date and marks the original reversed — both stay visible forever.",
    ],
    steps: [
      {
        title: "Reverse the payment",
        detail: "Permission payment:reverse. Choose the reversal date (usually the day you discovered the error, not the original date).",
      },
      {
        title: "Check what it freed",
        detail: "Reversing restores the outstanding on every document the payment had allocated against. The aging buckets jump back accordingly.",
      },
      {
        title: "Re-record correctly",
        detail: "New payment, correct party/amount, fresh allocations. Two records now exist — original and reversal — which is exactly the audit trail you want.",
      },
    ],
    note: "The same pattern applies to journal entries (journal:reverse). In accounting, nothing is ever destroyed — errors are cancelled by their opposite.",
  },
  {
    id: "statements",
    title: "Step 4 · Party statements",
    body: [
      "Accounting → Customer / Supplier / Distributor ledgers. A party statement is the running conversation with that counterparty: opening balance, every invoice, bill, payment and allocation in date order, closing balance.",
    ],
    list: [
      "Use it to answer 'what do we owe this supplier' without reconciling a spreadsheet.",
      "Closing balance should equal the sum of that party's open documents' outstanding — if it doesn't, there's an unallocated payment or a stray reversal.",
      "Distributors have their own ledger view because their flow (consignment/distribution) doesn't fit plain AR or AP.",
      "Permission: finance:view plus the accounting-ledger module for that party type.",
    ],
  },
  {
    id: "aging",
    title: "Step 5 · Read the aging reports",
    body: [
      "Accounting → Aging. Three reports — AR (who owes you), AP (who you owe), Distributors — each bucketing open amounts by how overdue they are. Buckets are driven by the document's DUE DATE, not its issue date, as of a date you choose:",
    ],
    table:      {
      head: ["Bucket", "Days past due", "Read as"],
      rows: [
        ["Not due", "Due date still ahead", "Normal — nothing to chase"],
        ["1–30 days", "1 to 30 days overdue", "Gentle reminder territory"],
        ["31–60 days", "31 to 60 days overdue", "Active chase; call, don't email"],
        ["61–90 days", "61 to 90 days overdue", "Serious; consider hold on new orders"],
        ["Over 90 days", "91+ days overdue", "Escalation or write-off discussion"],
      ],
    },
    list: [
      "Each row shows the party with their outstanding split across the five buckets plus a total.",
      "The dashboard summary shows AR and AP totals side by side as of the same date.",
      "Bills (from GRNs) age into AP; invoices age into AR — the same buckets both sides.",
      "Change the as-of date to age the book at any point in history — useful for month-end packs.",
    ],
    note: "Aging is only as good as your due dates. If every bill is saved with a due date of today, everything lands in 'Not due' then slides into 1–30 together. Set real payment terms at receiving/invoicing time.",
  },
  {
    id: "bills",
    title: "Bills & invoices screens",
    body: [
      "Two read-focused screens back the aging: Accounting → Bills (documents created when GRNs are received — edit the due date and terms here) and Accounting → Invoices (documents created from quotations, sales orders or delivery notes).",
    ],
    list: [
      "Both list outstanding, paid and status per document, filterable by party and date.",
      "Bill edits (permission bill:manage) are for terms and due dates — amounts follow the source documents.",
      "Payment history per document is visible from its row: what was allocated, when.",
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "A payment shows unallocated and I can't find where to place it.",
        a: "Open the payment's detail view from Accounting → Payments — allocations are edited there, not on the list. You'll see every open document for that party with remaining outstanding.",
      },
      {
        q: "The aging shows a party at zero but they swear they owe me.",
        a: "Check three things: an unallocated payment sitting against them (which nets the balance), a document with a future due date (sitting in Not due), or the as-of date you're viewing. The party statement settles the argument.",
      },
      {
        q: "Can I delete a payment I recorded twice?",
        a: "No — reverse it. The reversal and the original both remain, so your audit trail shows the mistake and its correction rather than a suspicious gap.",
      },
      {
        q: "Which payment should I use for a customer's part payment?",
        a: "Record the full amount received and allocate only what it covers. The invoice keeps its remaining outstanding and ages into the correct bucket until settled.",
      },
      {
        q: "Do I need the accounting module for supplier payments?",
        a: "Supplier/customer payments against ledgers need the accounting-ledger module for that party type. Without it, use the operational payment flows on the purchase/sales documents instead.",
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
        detail: "The account roles these payments post against.",
        href: "/tutorials/chart-of-accounts",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting: journals & close",
        detail: "Manual entries, period lock and financial reports.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Tutorial 05",
        title: "Purchases & GRN",
        detail: "Where supplier bills come from.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Wrong balances, reconciliation and ledger fixes.",
        href: "/help",
      },
    ],
  },
];

export default function PaymentsAgingTutorial() {
  return (
    <>
            <TutorialPage slug="payments-aging" name="Payments & aging"
        eyebrow="Tutorials · E3 · Accounting"
        title="Payments, bills & aging (AR/AP)"
        metaLabel="Record → allocate → reverse → statement → age"
        intro="The receivables and payables loop: record customer and supplier payments, allocate them against invoices and bills (or leave them unallocated), reverse mistakes without deleting anything, read party statements to settle disputes, and work the five aging buckets — Not due, 1–30, 31–60, 61–90, Over 90 — across AR, AP and distributor reports."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Accounting & journals", href: "/tutorials/accounting" },
        ]}
        sections={sections}
        contactTitle="Setting up receivables discipline?"
        contactBody={
          <>
            We configure payment terms, due dates and aging routines during
            onboarding — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
          </>
        }
      />
    </>
  );
}
