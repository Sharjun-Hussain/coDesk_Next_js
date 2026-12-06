import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Batch & expiry management (FEFO)",
  description:
    "Track batch numbers and expiry dates in CoDesk: capture at GRN, FEFO selling, the daily expiry watcher (normal/warning/critical/expired), expiring reports, batch metadata fixes and what to do with expired stock.",
  alternates: { canonical: "/tutorials/batch-expiry" },
};


const sections = [
  {
    id: "model",
    title: "How batch & expiry tracking works",
    body: [
      "When a product has batch/expiry tracking switched on, every receipt creates a batch — a lot with its own quantity, batch number, expiry date, cost and prices. Stock then has two truths that must always agree: the branch total, and the sum of its batches.",
    ],
    list: [
      "GRN is the only place batch number and expiry are captured — never skip them at receiving.",
      "Sales consume batches oldest-expiry-first (FEFO) unless your POS pricing mode says manual batch pick.",
      "Production, transfers and returns all move batches with their expiry intact.",
      "A daily watcher re-classifies every batch by how close its expiry is and raises alerts.",
    ],
    note:
      "Turn tracking on per product (batch tracking + expiry tracking flags on the product form). Only enable it for products that actually have lots — pharmacy, FMCG, beverages. Electronics should use serial tracking instead.",
  },
  {
    id: "statuses",
    title: "The four expiry states",
    body: [
      "The expiry watcher runs daily (just after midnight) and also at startup. It buckets every batch with quantity by days remaining:",
    ],
    table: {
      head: ["Status", "Days remaining", "What happens"],
      rows: [
        ["normal", "More than 90 days (or quantity is 0)", "No alert"],
        ["warning", "31 – 90 days", "In-app notification + part of the daily expiry digest"],
        ["critical", "0 – 30 days", "Notification raised as warning severity — sell these first"],
        ["expired", "Past the expiry date", "Critical-severity notification; status stays 'expired' until resolved"],
      ],
    },
    list: [
      "Statuses are written onto the batch itself — filter the stock list by status to act on them.",
      "Quantity-0 batches are reset to normal so empty lots stop crying wolf.",
      "The daily digest email batches all of an organization's warning/critical/expired items into one message — one email a day, not fifty.",
    ],
  },
  {
    id: "capture",
    title: "Step 1 · Capture at receiving",
    body: ["Sidebar → Purchase → GRN → select the approved PO."],
    steps: [
      {
        title: "Enter batch number and expiry per line",
        detail:
          "For batch-tracked products the GRN line asks for both. Batch number is what every later document references; expiry drives the whole watcher.",
      },
      {
        title: "Partial receipts create separate batches",
        detail:
          "Two deliveries of the same product with different expiry dates are two batches — that's correct and desirable, not duplication.",
      },
      {
        title: "Cost price lands on the batch",
        detail:
          "Each batch carries the cost you received at. FIFO consumption and COGS read this per batch, not a product-level average.",
      },
    ],
    note:
      "Forgetting expiry at GRN is the one mistake you can't cleanly fix later — the batch exists but the watcher can't classify it. Treat the field as mandatory, even when the UI lets you past it.",
  },
  {
    id: "selling",
    title: "Step 2 · Selling FEFO (first-expiry-first-out)",
    body: [
      "By default CoDesk picks the batch that expires soonest, so stock rotates itself. Two settings change this:",
    ],
    table: {
      head: ["Setting", "Where", "Effect"],
      rows: [
        ["POS pricing mode: FIFO vs manual batch", "Settings → POS", "Manual lets the cashier pick the batch at billing (batch selector dialog)"],
        ["Batch selection enabled", "Settings → POS", "Shows the batch picker; useful when prices differ per batch"],
      ],
    },
    list: [
      "The cart shows the chosen batch when batch selection is on — the cashier always knows what was sold.",
      "Insufficient stock in a specific batch is blocked at the line level with the batch name and both quantities.",
      "Batch sales reports tell you which lots actually moved — the input for the next purchase decision.",
    ],
  },
  {
    id: "monitor",
    title: "Step 3 · Monitor & act on expiring stock",
    body: ["Three places to look, in order of frequency:"],
    steps: [
      {
        title: "Inventory insights (daily)",
        detail:
          "The expiring-stock view consumes the same data as the watcher — warning, critical and expired batches with quantities and days left. This is your 'what do I push this week' screen.",
      },
      {
        title: "Stock list filters (ad-hoc)",
        detail:
          "Inventory → Stock filters by batch number and expiry range — pull every batch expiring before a date to plan a promotion or supplier return.",
      },
      {
        title: "The digest email (morning)",
        detail:
          "One email per organization summarizing warning/critical/expired batches. If you're not receiving it, check communication settings and that the watcher has batches to report.",
      },
    ],
    note:
      "Act in this order: discount and sell warning stock → return critical stock to the supplier while credit is negotiable → quarantine and write off expired stock through a stock adjustment (never delete the batch).",
  },
  {
    id: "fix",
    title: "Step 4 · Fix batch metadata",
    body: [
      "Wrong expiry typed at receiving, supplier extended the date, batch number mis-keyed: Inventory → batch edit corrects metadata without touching quantity.",
    ],
    list: [
      "Editable: batch number, expiry date, prices, active flag.",
      "Not editable: quantity — that only changes through documents (GRN, sale, transfer, adjustment, return).",
      "The batch must belong to your branch and product — foreign batches are rejected, not silently edited.",
      "Permission: adjust stock or stock edit.",
    ],
  },
  {
    id: "expired",
    title: "Step 5 · What to do with expired stock",
    body: ["Expired is a state, not a deletion. The audit trail wants all three steps:"],
    steps: [
      {
        title: "Stop it selling",
        detail:
          "Expired batches are flagged critical — verify FEFO won't hand one out. If your POS allows manual batch pick, instruct cashiers to check, or deactivate the product if the entire lot is gone.",
      },
      {
        title: "Return or write off",
        detail:
          "Supplier accepts returns? Purchase return against the batch. Otherwise a stock adjustment (subtraction, type reason 'Expired — destroyed') removes it from the aggregate and the batch together.",
      },
      {
        title: "Record the loss",
        detail:
          "The adjustment's reason shows in the audit trail; the accounting entry follows automatically. For manufacturing raw materials, use the Wastage screen instead so it's attributed to production.",
      },
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "The expiry watcher didn't flag my batch.",
        a: "Check three things: the batch has quantity above zero (empty lots reset to normal), the expiry date is actually set (batches without dates can't be classified), and the watcher ran — it runs daily after midnight and at server startup.",
      },
      {
        q: "Can I sell a batch manually chosen even with FEFO?",
        a: "Yes — enable batch selection in POS settings and the cashier picks at billing. Keep it off for high-speed counters; FEFO is safer there.",
      },
      {
        q: "Why do I have two batches for one product?",
        a: "Two receipts, possibly different expiry dates or costs. That's the design — each lot is tracked, consumed and reported separately.",
      },
      {
        q: "Does a transfer keep expiry dates?",
        a: "Yes — batches are recreated at the destination with the same batch number, expiry and cost. Expiry never resets on a transfer.",
      },
      {
        q: "Which permissions?",
        a: "View stock to see batches; adjust stock (or stock edit) to fix metadata; purchase rights to receive them; stock adjustments for write-offs.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 02",
        title: "Purchases & GRN",
        detail: "Where batch numbers and expiry are captured.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Tutorial 04",
        title: "Inventory control",
        detail: "Batch metadata edits, adjustments and transfers.",
        href: "/tutorials/inventory",
      },
      {
        tag: "Tutorial A1",
        title: "Create a product",
        detail: "Turning on batch and expiry tracking flags.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Wrong stock, insufficient-batch errors and fixes.",
        href: "/help",
      },
    ],
  },
];

export default function BatchExpiryTutorial() {
  return (
    <>
            <TutorialPage slug="batch-expiry" name="Batch & expiry"
        eyebrow="Tutorials · A6 · Catalogue"
        title="Batch & expiry management (FEFO)"
        metaLabel="Capture at GRN → sell oldest-expiry-first → act on the four states"
        intro="Batch tracking only pays off if every lot carries its expiry and someone acts before it hits zero. This tutorial covers capture at receiving, how the daily watcher classifies batches (normal → warning → critical → expired), where to monitor them, and how to return, discount or write off stock on its way out."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Inventory control", href: "/tutorials/inventory" },
        ]}
        sections={sections}
        contactTitle="Running a pharmacy or FMCG operation?"
        contactBody={
          <>
            We configure batch tracking, FEFO and expiry alerts during
            onboarding — email{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
          </>
        }
      />
    </>
  );
}
