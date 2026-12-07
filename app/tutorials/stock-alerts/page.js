import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Stock alerts & inventory reports",
  description:
    "Never run out silently: per-variant and global low-stock thresholds, the daily 08:30 low-stock email digest, and the inventory report set — insights, current value, movement matrix, item history and adjustments.",
  alternates: { canonical: "/tutorials/stock-alerts" },
};

const sections = [
  {
    id: "alerts",
    title: "How the low-stock alert works",
    body: [
      "A watcher scans every organization's stock daily at 08:30 (and once at server startup) and emails you anything at or below its threshold. Two threshold layers decide what 'low' means:",
    ],
    table: {
      head: ["Threshold", "Where it's set", "Applies to"],
      rows: [
        ["Per-variant threshold", "On the variant itself", "That variant — override for slow or critical items"],
        ["Global threshold", "Settings → General → Inventory", "Every variant without its own number (the fallback)"],
      ],
    },
    list: [
      "Emails are opt-in per organization: Settings → Communication → alerts → Low stock must be enabled — no setting, no scan.",
      "The digest lists every item under its threshold with product, variant and quantity — one email a day, not one per item.",
      "Set the global threshold first (a sane default like 5 or 10), then override only where the default is wrong.",
    ],
    note: "An item with no variant-level threshold falls back to the global one — if everything alerts, your global number is too high; if nothing does, check the communication setting first.",
  },
  {
    id: "tune",
    title: "Step 1 · Tune thresholds so alerts mean something",
    steps: [
      {
        title: "Set the global default",
        detail:
          "Settings → General → Inventory. Pick a number you'd actually reorder at — the threshold is a reorder trigger, not a warning light.",
      },
      {
        title: "Override the outliers",
        detail:
          "Fast movers need higher numbers (they sell through the lead time); slow movers need lower ones or they cry wolf forever.",
      },
      {
        title: "Watch one week of the digest",
        detail:
          "If the same item appears daily without ever selling, the threshold is wrong. If something sells out between digests, it's too low. Adjust once, not constantly.",
      },
      {
        title: "Confirm the email arrives",
        detail:
          "Check the communication settings and your spam folder — an alert system nobody receives is worse than none, because you trust it.",
      },
    ],
  },
  {
    id: "reports",
    title: "Step 2 · The inventory report set",
    body: ["Reports → Stocks. Each answers a different question:"],
    table: {
      head: ["Report", "Question", "Screen"],
      rows: [
        ["Low stock", "What's at or below threshold right now?", "Reports → Stocks → Low stock"],
        ["Insights", "What needs attention (expiring, low, moving)?", "Reports → Stocks → Insights"],
        ["Current value", "What is my stock worth today?", "Reports → Stocks → Current value"],
        ["Movement matrix", "Which items move between which branches?", "Reports → Stocks → Movement matrix"],
        ["Item history", "What happened to this one item, ever?", "Reports → Stocks → Item history"],
        ["Stock adjustments", "Who changed stock outside a sale or GRN, and why?", "Reports → Stocks → Stock adjustments"],
        ["Summary & transfers", "Branch totals; where goods are moving", "Reports → Stocks → Summary / Transfer"],
      ],
    },
    list: [
      "The low-stock report is your purchasing shopping list — filter, export mentally, and raise purchase orders against it.",
      "Current value ties directly to the balance sheet's inventory account — if they disagree, something bypassed the posting engine.",
      "Movement matrix is the anti-theft report: unusual patterns (one branch draining, another accumulating) show up as fat cells.",
    ],
  },
  {
    id: "workflow",
    title: "Step 3 · The weekly inventory rhythm",
    steps: [
      {
        title: "Monday: read the digest",
        detail: "Turn the low-stock list into purchase orders — order against lead times, not vibes.",
      },
      {
        title: "Midweek: check insights",
        detail: "Expiring stock, stuck items, unusual movements — act while there's still week left.",
      },
      {
        title: "Before month-end: value and adjustments",
        detail: "Current value for the finance pack; adjustments report reviewed — every non-sale stock change should have a reason attached.",
      },
      {
        title: "Whenever numbers feel wrong: item history",
        detail: "One item, full timeline — every GRN, sale, transfer and adjustment in order. Answers 'where did it go' in minutes.",
      },
    ],
    note: "Thresholds, the digest and reports all assume branch-scoped stock is honest. If item history shows unexplained movement, fix the process (who can adjust) before trusting any report again.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "I enabled alerts but get nothing.",
        a: "In order: communication setting has Low stock enabled → the org actually has stock below threshold → the email isn't in spam. The watcher runs daily at 08:30 — an alert enabled at 09:00 arrives tomorrow morning.",
      },
      {
        q: "Should the threshold be in pieces or currency?",
        a: "Quantity — the watcher compares stock quantities against it. Currency value lives in the Current value report.",
      },
      {
        q: "Can thresholds be per branch?",
        a: "Thresholds live on the variant (org-wide) with a global fallback. Branch nuance comes from checking the report per branch rather than from separate numbers.",
      },
      {
        q: "Who sees these reports?",
        a: "Report view rights plus stock view — the same people who count and reorder. Keep adjustment history visible to whoever audits stock changes.",
      },
      {
        q: "Does the alert handle batch-tracked expiry too?",
        a: "Expiry has its own watcher and digest — see Batch & expiry management. Low stock and expiry are separate signals, separate emails.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 04",
        title: "Inventory control",
        detail: "Transfers and adjustments behind the movement matrix.",
        href: "/tutorials/inventory",
      },
      {
        tag: "Tutorial A6",
        title: "Batch & expiry",
        detail: "The other daily watcher — expiring stock.",
        href: "/tutorials/batch-expiry",
      },
      {
        tag: "Tutorial 02",
        title: "Purchases & GRN",
        detail: "Turning the low-stock list into received goods.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Wrong stock numbers and alert troubleshooting.",
        href: "/help",
      },
    ],
  },
];

export default function StockAlertsTutorial() {
  return (
    <TutorialPage
      slug="stock-alerts"
      name="Stock alerts & reports"
      eyebrow="Tutorials · C3 · Purchasing & inventory"
      title="Stock alerts & inventory reports"
      metaLabel="Thresholds → 08:30 digest → the report set → weekly rhythm"
      intro="Never run out silently: per-variant and global low-stock thresholds, the daily 08:30 email digest that lists everything below them, the seven inventory reports (low stock, insights, current value, movement matrix, item history, adjustments, summary) and the weekly rhythm that keeps stock honest."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Inventory control", href: "/tutorials/inventory" },
      ]}
      sections={sections}
      contactTitle="Stockouts costing you sales?"
      contactBody={
        <>
          We tune thresholds and report routines during onboarding — email{" "}
          <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
