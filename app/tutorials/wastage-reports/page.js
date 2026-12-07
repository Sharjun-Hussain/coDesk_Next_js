import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Wastage & production reports",
  description:
    "Record production and inventory loss in CoDesk with mandatory reasons, understand how wastage deducts FIFO from batches, and read the manufacturing summary, raw-material usage and distribution reports.",
  alternates: { canonical: "/tutorials/wastage-reports" },
};

const sections = [
  {
    id: "why",
    title: "Why wastage gets its own screen",
    body: [
      "Stock that disappears without a sale is the hardest number to explain at month-end. Spillage, damage, trim loss, rejected output — if it isn't recorded, it silently inflates the unit cost of everything you make. The Wastage screen turns 'it vanished somewhere' into an attributable, reported loss.",
    ],
    list: [
      "Wastage is the stock-side record: quantity leaves inventory, a log entry explains why.",
      "It's separate from production orders — production consumes what the recipe plans; wastage records what the process lost.",
      "Every record carries a reason, because the reason is the audit answer to 'where did this go'.",
    ],
    note: "Permission: production:view to browse the log, production:manage to record — the same strong key that completes production orders, because this moves real stock.",
  },
  {
    id: "record",
    title: "Step 1 · Record wastage",
    body: ["Sidebar → Production → Wastage → New."],
    steps: [
      {
        title: "Pick product, branch, quantity, reason",
        detail:
          "All four are required. The branch matters — wastage is always physical loss at a specific location, never a company-wide abstraction.",
      },
      {
        title: "Choose the wastage type",
        detail:
          "raw_material, semi_finished or finished_good — it decides which stock layer the quantity comes out of, so the loss lands against the right value in reports.",
      },
      {
        title: "Save and check the log",
        detail:
          "Stock deducts FIFO from the branch's batches (same oldest-batch-first rule as production), a wastage record is written, and the entry appears at the top of the log with your reason.",
      },
    ],
    table: {
      head: ["Type", "Comes out of", "Typical use"],
      rows: [
        ["raw_material", "Raw-material batches", "Spillage, spoilage, trim before production"],
        ["semi_finished", "Semi-finished stock", "WIP lost between production stages"],
        ["finished_good", "Finished-good batches", "Damage, expiry, rejected output after production"],
      ],
    },
    note: "If there's no stock row at the branch yet, one is created and decremented — so the aggregate and the batches always agree, even for a first-time loss.",
  },
  {
    id: "reports",
    title: "Step 2 · The three manufacturing reports",
    body: ["Reports → Manufacturing. Each answers one question:"],
    table: {
      head: ["Report", "Question it answers", "Screen"],
      rows: [
        ["Manufacturing summary", "What was planned vs produced over a period?", "Reports → Manufacturing → Summary"],
        ["Raw-material usage", "Which materials were consumed, and how much?", "Reports → Manufacturing → Raw-material usage"],
        ["Distribution", "Where did the produced value go?", "Reports → Manufacturing → Distribution"],
      ],
    },
    list: [
      "All three filter by date range and branch — pull them per outlet, not just consolidated.",
      "The wastage log itself is your fourth report: every loss with quantity, type and reason.",
      "Cross-check rule: materials consumed should equal inputs of what you produced + recorded waste, within the recipe's waste percentage. A gap means either unplanned loss (record it) or a production error (investigate it).",
    ],
  },
  {
    id: "reconcile",
    title: "Step 3 · Reconcile wastage against production",
    steps: [
      {
        title: "Pull raw-material usage for the period",
        detail: "Total consumed per material — the number the recipes said you'd use, plus whatever actually happened.",
      },
      {
        title: "Compare with the wastage log",
        detail: "Filter wastage to raw materials over the same dates. If consumption is high but wastage is empty, someone is losing material without recording it.",
      },
      {
        title: "Tune the recipe, not the habit",
        detail: "Consistently high loss at a known step → raise that line's waste percentage so plans and reality agree, instead of the plan forever looking wrong.",
      },
      {
        title: "Report the value, not just the volume",
        detail: "Quantity × cost price of everything in the wastage log = what the process lost this month. That number belongs in your P&L conversation.",
      },
    ],
    note: "Wastage itself doesn't post an accounting entry — it's the stock-side truth. If your chart wants an explicit loss line, post a manual journal against the wastage totals (see Financial reports for the pattern).",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Can I record wastage without a reason?",
        a: "No — branch, product, quantity and reason are all mandatory. The reason field is the point: it's what makes the loss explainable six months later.",
      },
      {
        q: "Wastage or a stock adjustment?",
        a: "Wastage for material lost in the production process (it even has a semi-finished state). A plain stock adjustment for everything else — count corrections, damage found in the warehouse, expiry write-offs outside production.",
      },
      {
        q: "Does it matter which branch I pick?",
        a: "Yes — FIFO deduction runs against that branch's batches. Recording loss at the wrong branch deducts someone else's stock.",
      },
      {
        q: "Who should record it?",
        a: "Whoever runs the floor — production:manage is enough; no finance rights needed. The accountant reads the totals in reports.",
      },
      {
        q: "Can I edit a wastage record after month-end?",
        a: "If the period is locked, no — post a correcting journal instead and record future loss correctly. The lock exists to keep closed numbers closed.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial D2",
        title: "Production orders",
        detail: "The planned consumption wastage is measured against.",
        href: "/tutorials/production-orders",
      },
      {
        tag: "Tutorial D1",
        title: "Recipes (BOM)",
        detail: "Waste percentages — where planned loss lives.",
        href: "/tutorials/recipes",
      },
      {
        tag: "Tutorial A6",
        title: "Batch & expiry",
        detail: "Expiry write-offs vs production wastage — which is which.",
        href: "/tutorials/batch-expiry",
      },
      {
        tag: "Tutorial E5",
        title: "Financial reports",
        detail: "Turning recorded loss into a P&L number.",
        href: "/tutorials/financial-reports",
      },
    ],
  },
];

export default function WastageReportsTutorial() {
  return (
    <TutorialPage
      slug="wastage-reports"
      name="Wastage & production reports"
      eyebrow="Tutorials · D3 · Manufacturing"
      title="Wastage & production reports"
      metaLabel="Record loss with a reason → FIFO deduct → report it"
      intro="Everything the production process loses — raw material, semi-finished or finished goods — recorded with a mandatory reason and deducted FIFO from the right branch's batches, plus the three manufacturing reports that show planned vs produced vs lost."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Production orders", href: "/tutorials/production-orders" },
      ]}
      sections={sections}
      contactTitle="Chasing unexplained stock loss?"
      contactBody={
        <>
          We set up wastage discipline and threshold reports during onboarding —
          email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
