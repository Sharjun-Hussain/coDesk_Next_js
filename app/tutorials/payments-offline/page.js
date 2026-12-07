import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Payments, tenders & offline mode",
  description:
    "Take money at the CoDesk POS: the seven tender methods, split payments, credit and exchange-slip tenders, and how the offline queue records sales with no connection and syncs them exactly once when you're back.",
  alternates: { canonical: "/tutorials/payments-offline" },
};

const sections = [
  {
    id: "tenders",
    title: "The tender methods",
    body: [
      "A tender is how the customer pays. Seven methods are configurable per organization, plus two situational ones that appear by context:",
    ],
    table: {
      head: ["Tender", "What it is", "Configured in"],
      rows: [
        ["Cash", "Physical currency, change due at the till", "Settings → POS → Payment protocol"],
        ["Card terminal", "Credit/debit card paid on your terminal", "Same"],
        ["Online transfer", "Bank transfer basis (evidence at the counter)", "Same"],
        ["Web order", "Settling an e-commerce order's payment", "Same"],
        ["QR payment", "Scan-to-pay at the counter", "Same"],
        ["Digital wallet", "Apple Pay / Google Pay style wallets", "Same"],
        ["Cheque basis", "Physical cheque handed over at the counter", "Same"],
        ["Credit / Account", "Put it on the customer's account (AR)", "Offered at checkout when the customer is set"],
        ["Exchange slip", "Tendered against an exchange slip's value", "Offered whenever exchanges are enabled"],
      ],
    },
    list: [
      "Turn methods on/off per organization — a cash-only kiosk shouldn't show six options it never uses.",
      "Default method: pick what the till should pre-select (cash for most counters).",
      "Every tender choice lands in the sale's payment record and, where accounting is on, in the ledger against the right account.",
    ],
    note: "Fewer visible tenders = fewer mis-taps. Enable what your counters actually accept, not what's theoretically possible.",
  },
  {
    id: "split",
    title: "Step 1 · Split payments",
    body: [
      "The checkout accepts multiple payment lines against one sale — part cash, part card; or three tenders from a group splitting the bill.",
    ],
    steps: [
      {
        title: "Add payment lines",
        detail:
          "In the tender dialog, add a line per method. Each line carries its own method and amount; the dialog tracks what's still due as you go.",
      },
      {
        title: "Balance to zero",
        detail:
          "The sale completes when the lines cover the net amount exactly. Overpayment is change (cash) — the dialog won't let the numbers drift silently.",
      },
      {
        title: "Read it back later",
        detail:
          "Open the sale in sales history: every tender line is listed with its method. Reconciling a mixed-payment day is just reading them off.",
      },
    ],
    list: [
      "One tender line for the full amount is the default — splits are the exception, not friction.",
      "Card-portion + cash-portion is the most common split at counters where terminals cap per-transaction amounts.",
    ],
  },
  {
    id: "offline",
    title: "Step 2 · Selling offline",
    body: [
      "Internet drops shouldn't stop a counter. The offline POS keeps billing locally and syncs when the line returns — and it's built so a retry can never double-charge your books.",
    ],
    steps: [
      {
        title: "Bill as normal while offline",
        detail:
          "The POS records the sale locally with a unique client reference. The cashier sees no difference — same layout, same tenders, same receipt.",
      },
      {
        title: "Sync when you're back",
        detail:
          "The queue replays each sale to the server on reconnect. The server recognizes the client reference — a sale that already landed is accepted, not created again.",
      },
      {
        title: "Watch the offline monitor",
        detail:
          "Sales → Offline shows the queue: what synced, what's pending, what failed. Clear this screen at close of day — pending items there are sales you haven't fully booked yet.",
      },
    ],
    table: {
      head: ["Protection", "What it prevents"],
      rows: [
        ["Client reference on every offline sale", "The same sale syncing twice (double revenue, double stock deduction)"],
        ["Retry-safe settlement handler", "A lost response re-inserting the payment"],
        ["Shift validation at sync", "An offline sale pointing at a shift that no longer exists failing silently"],
        ["Backdated-sale window rules", "Offline replays bypassing your date guards"],
      ],
    },
    note: "Offline POS is a plan feature (Essential is online-only). If the offline queue never appears, check entitlement before suspecting your connection.",
  },
  {
    id: "hygiene",
    title: "Step 3 · End-of-day hygiene",
    steps: [
      {
        title: "Empty the offline queue",
        detail: "Sales → Offline: zero pending. A non-empty queue at closing means tomorrow's stock numbers are already wrong.",
      },
      {
        title: "Reconcile tenders against the shift",
        detail: "Shift totals per tender should match your cash drawer and terminal reports. Investigate differences before closing the shift.",
      },
      {
        title: "Check yesterday's sync",
        detail: "After any offline day, spot-check sales history for duplicates or missing times — the protections should make this boring. If it isn't, that's a support ticket.",
      },
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "The internet dropped mid-sale — is it lost?",
        a: "No. Finish the bill; it's held locally with its client reference and replays on reconnect. Check the offline monitor afterwards to confirm it landed.",
      },
      {
        q: "A synced sale shows twice.",
        a: "It shouldn't — the client reference makes sync idempotent. If you genuinely see two, one was a manual second entry: reverse or delete the duplicate, then report it.",
      },
      {
        q: "Can I choose which tenders each counter shows?",
        a: "Tender availability is organization-wide (Settings → POS → Payment protocol), not per counter. Keep the list short and train the exceptions.",
      },
      {
        q: "Which tender for a customer paying on their account?",
        a: "Credit / Account — it posts to AR instead of moving money now. The payment gets allocated later from the customer's ledger (see Payments, bills & aging).",
      },
      {
        q: "Why is the exchange-slip tender blocked?",
        a: "Exchanges are disabled in your POS settings. The tender only exists when the exchange workflow is on — it's a returns feature, not a payment type.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail: "The full billing loop these tenders sit inside.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial B2",
        title: "POS layouts & terminal setup",
        detail: "Where the payment protocol tab lives.",
        href: "/tutorials/pos-layouts",
      },
      {
        tag: "Tutorial B7",
        title: "Returns, exchanges & slips",
        detail: "The exchange-slip tender's other end.",
        href: "/tutorials/returns-exchanges",
      },
      {
        tag: "Tutorial E3",
        title: "Payments, bills & aging",
        detail: "Where credit tenders get allocated afterwards.",
        href: "/tutorials/payments-aging",
      },
    ],
  },
];

export default function PaymentsOfflineTutorial() {
  return (
    <TutorialPage
      slug="payments-offline"
      name="Payments & offline mode"
      eyebrow="Tutorials · B3 · Sales & POS"
      title="Payments, tenders & offline mode"
      metaLabel="Seven tenders · Split bills · Offline queue that syncs exactly once"
      intro="How money comes in at the counter: the configurable tender methods (cash, card, online, web, QR, wallet, cheque) plus credit and exchange-slip tenders, splitting one bill across several methods, and the offline queue that keeps billing through an outage without ever double-booking a sale."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Sell at the POS", href: "/tutorials/sales-pos" },
      ]}
      sections={sections}
      contactTitle="Outlets with patchy connectivity?"
      contactBody={
        <>
          We configure offline queues and tender rules per outlet during
          onboarding — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
