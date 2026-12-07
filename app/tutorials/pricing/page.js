import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Pricing & price revisions",
  description:
    "Set and change prices in CoDesk without breaking history: cost, retail (MRP) and wholesale prices per variant, the audited price-revision flow, wholesale mode at the POS, and which pricing mode your counters should use.",
  alternates: { canonical: "/tutorials/pricing" },
};

const sections = [
  {
    id: "model",
    title: "Three prices, one truth",
    body: [
      "Every variant carries three numbers, and confusing them is the fastest way to sell at a loss:",
    ],
    table: {
      head: ["Price", "Meaning", "Used by"],
      rows: [
        ["Cost price", "What the stock cost you (per batch actually — see note)", "COGS, margins, recipe costing, stock valuation"],
        ["Selling price (retail)", "The normal price a walk-in pays", "POS default pricing, reports of revenue"],
        ["Wholesale price", "The price for bulk/trade customers", "POS wholesale mode, B2B quotations"],
      ],
    },
    list: [
      "MRP (maximum retail price) is carried alongside where your market prints it on packaging — it's a label field, not what you charge.",
      "Cost price is per-batch reality: a new GRN at a different cost creates a new batch cost. The product-level cost price is the current reference, not history.",
      "Prices live on the variant — every variant of a product prices independently.",
    ],
    note: "Margin math reads cost × selling. If cost price was never set, margin reports show garbage — set cost at receiving (the GRN does it) and sanity-check products created by import.",
  },
  {
    id: "set",
    title: "Step 1 · Set prices on a product",
    body: ["Products → open product → variant form. Prices are per variant:"],
    steps: [
      {
        title: "Enter cost",
        detail:
          "For imported or manual products: what you pay. For received stock: GRN sets it per batch automatically — don't fight it with manual edits.",
      },
      {
        title: "Enter selling price",
        detail:
          "The price the POS charges by default. Check it against cost before saving — the form won't stop you from pricing below cost, and that's deliberate (clearance is a real strategy).",
      },
      {
        title: "Enter wholesale if you have trade customers",
        detail:
          "Only if wholesale mode is used at your counters or in B2B quotes. Empty wholesale means 'same as retail' in practice — fill it or don't offer the mode.",
      },
      {
        title: "Verify at the POS",
        detail:
          "Open the POS, find the product, read the price. Ten seconds now beats a day of wrong sales later.",
      },
    ],
  },
  {
    id: "revision",
    title: "Step 2 · Change a price the audited way",
    body: [
      "Once you're live, never quietly overwrite a price — use the price revision flow. It's a separate action with its own permission, and it writes an audit record: who changed it, when, from what to what.",
    ],
    steps: [
      {
        title: "Use price revision, not edit",
        detail:
          "Price revision (permission: product:price_edit, or product:edit) on the variant. It records the change in the audit log — the answer to 'why did this sell at 1,490 last Tuesday'.",
      },
      {
        title: "Change costs the same way",
        detail:
          "A cost correction without a new GRN is also a revision — never rewrite history by editing the field.",
      },
      {
        title: "Check downstream after a change",
        detail:
          "Selling price affects future sales only; cost affects future margins. Reports already written don't change — that's the point of the audit trail.",
      },
    ],
    note: "Price revisions are what make 'we changed prices in March' answerable a year later. Plain field edits are invisible — use the revision flow every time.",
  },
  {
    id: "pos",
    title: "Step 3 · Pricing at the counter",
    body: ["Two settings decide what the cashier sees:"],
    table: {
      head: ["Setting", "Where", "Effect"],
      rows: [
        ["Wholesale mode toggle", "POS (cashier-visible)", "Switches line pricing to wholesale price — for trade counters"],
        ["Pricing mode: FIFO vs manual batch", "Settings → POS", "Which batch's cost/price drives a batch-tracked line: automatic oldest-first, or cashier picks the batch"],
      ],
    },
    list: [
      "Wholesale mode is a deliberate act — the cashier flips it for a trade customer, flips it back. Train the flip; an accidental wholesale sale is money left on the table.",
      "Manual batch pricing matters when batches carry different prices (bought at different costs, repriced between receipts). FIFO mode is simpler and safer for high-speed counters.",
      "Promotions stack on top of these prices — see Promotions & loyalty for the order of operations.",
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Margin dropped after a shipment.",
        a: "Check the new batches' cost — a pricier GRN raises COGS immediately under FIFO. The margin drop is real information about your supplier, not a report bug.",
      },
      {
        q: "I set one price but the POS charges another.",
        a: "Three usual suspects: a promotion is matching, wholesale mode is on, or you edited the parent product while the POS sells a different variant. Check the line's variant.",
      },
      {
        q: "Can I bulk-change prices from a spreadsheet?",
        a: "Yes — the CSV import updates prices as part of the product load. For a handful of SKUs, price revision is cleaner and fully audited.",
      },
      {
        q: "Who can change prices?",
        a: "product:price_edit (or product:edit) — deliberately separate from plain product rights so pricing stays with a trusted role.",
      },
      {
        q: "Should cost price ever be higher than selling price?",
        a: "Temporarily, for clearance or loss-leader runs — but know you're doing it. If it's persistent, either renegotiate the cost or fix the price.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial A1",
        title: "Create a product",
        detail: "The variant form these prices live on.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Tutorial A6",
        title: "Batch & expiry",
        detail: "Why cost price is really per batch.",
        href: "/tutorials/batch-expiry",
      },
      {
        tag: "Tutorial B5",
        title: "Promotions & loyalty",
        detail: "Discounts that stack on top of these prices.",
        href: "/tutorials/promotions",
      },
      {
        tag: "Tutorial E5",
        title: "Financial reports",
        detail: "Where price × volume becomes revenue and margin.",
        href: "/tutorials/financial-reports",
      },
    ],
  },
];

export default function PricingTutorial() {
  return (
    <TutorialPage
      slug="pricing"
      name="Pricing & price revisions"
      eyebrow="Tutorials · A3 · Catalogue"
      title="Pricing & price revisions"
      metaLabel="Cost · Retail · Wholesale · Audited changes"
      intro="The three prices every variant carries and what each one drives, the audited price-revision flow that records who changed what (instead of silent overwrites), and how wholesale mode and batch pricing decide what your cashiers actually charge at the counter."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Create a product", href: "/tutorials/create-product" },
      ]}
      sections={sections}
      contactTitle="Repricing a full catalogue?"
      contactBody={
        <>
          We bulk-load price changes with audit trails during onboarding —
          email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
