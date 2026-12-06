import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Production orders — plan, complete & cost a run",
  description:
    "Run manufacturing in CoDesk: create a production order from a recipe, complete it with FIFO raw-material deduction, how finished-good batch cost is calculated, wastage recording and the manufacturing reports.",
  alternates: { canonical: "/tutorials/production-orders" },
};


const sections = [
  {
    id: "flow",
    title: "The production flow",
    body: [
      "Four beats: plan the run, complete it (stock moves), record what was lost, read the reports. Everything happens in one transaction at completion — either the whole run lands or nothing does.",
    ],
    steps: [
      {
        title: "1 · Plan (pending)",
        detail:
          "Create the order from a recipe: finished good, quantity to produce, branch. Planned lines snapshot the recipe with the cost of each raw material at creation, so the plan has a reference cost even if prices move later.",
      },
      {
        title: "2 · Complete the run",
        detail:
          "The one irreversible step. Raw materials deduct FIFO from batches, finished goods land as a new batch with a computed cost — all atomically.",
      },
      {
        title: "3 · Record wastage",
        detail:
          "Whatever the process lost beyond the recipe's waste percentage gets recorded separately with a reason, so loss is visible instead of quietly inflating unit cost.",
      },
      {
        title: "4 · Report",
        detail:
          "Manufacturing summary, raw-material usage and distribution reports show what was planned vs consumed vs produced.",
      },
    ],
    note:
      "Permissions: production:create to plan, production:manage to complete (deliberately a stronger key — completion moves real stock), production:view to read. Wastage recording also needs production:manage.",
  },
  {
    id: "plan",
    title: "Step 1 · Create the production order",
    body: ["Sidebar → Production → Orders → New order."],
    steps: [
      {
        title: "Pick recipe, branch and quantity",
        detail:
          "The recipe defines WHAT gets consumed; the branch says WHERE. Quantity is the finished units you intend to produce.",
      },
      {
        title: "Review planned lines",
        detail:
          "Lines populate from the recipe with per-line cost at creation. If a raw material's stock at this branch is short, you'll see it here — fix it with a GRN or a transfer before completing.",
      },
      {
        title: "Save as pending",
        detail:
          "Pending orders are plans: no stock has moved. Edit or abandon freely. Only completion is final.",
      },
    ],
    note:
      "Plan against stock you actually have. Completion deducts FIFO from the branch's batches — an under-stocked raw material fails the whole run, not part of it.",
  },
  {
    id: "complete",
    title: "Step 2 · Complete the run (the stock moment)",
    body: [
      "Production → open the order → Complete. This is where inventory changes:",
    ],
    list: [
      "Raw materials deduct oldest-batch-first (FIFO) from the branch — batch quantities and expiry data move with them.",
      "Finished goods create a NEW batch at the branch: quantity = units produced, cost = total consumed cost ÷ units produced.",
      "The whole thing is one transaction: if any line can't be satisfied, nothing is deducted and the order stays pending with an error naming the shortage.",
      "Order status flips to completed; it can't be completed twice.",
    ],
    note:
      "The finished-good batch's cost price is the AVERAGE of what was consumed — that batch cost then flows into COGS when the goods sell, and into stock valuation on the balance sheet. This is why FIFO deduction matters: cheap old batches make cheap new goods.",
  },
  {
    id: "costing",
    title: "How the unit cost is computed",
    body: [
      "Worked example — produce 100 boxes of Ceylon Gold Tea:",
    ],
    table: {
      head: ["Consumed", "Batches (FIFO)", "Cost"],
      rows: [
        ["48 kg green tea leaf", "10kg @ 900 + 38kg @ 950", "9,000 + 36,100 = 45,100"],
        ["100 boxes", "flat cost", "12,000"],
        ["100 labels + 100 foils", "flat cost", "4,500"],
        ["Total consumed", "", "61,600"],
        ["÷ 100 units produced", "", "616.00 per unit"],
      ],
    },
    list: [
      "The 100 finished units land at 616.00 cost each — sell above it or lose money per unit.",
      "Waste beyond the recipe's percentage shows up here too: you consumed more per unit than planned.",
      "The plan's snapshot cost (at order creation) vs the completion cost tells you how much input prices moved during the run.",
    ],
  },
  {
    id: "wastage",
    title: "Step 3 · Record wastage",
    body: [
      "Sidebar → Production → Wastage → New. Wastage is for material lost outside a planned run — spillage, damage, rejected output.",
    ],
    steps: [
      {
        title: "Pick product, branch, quantity, reason",
        detail:
          "All four are required. The reason is mandatory because it's the audit answer to 'where did this stock go'.",
      },
      {
        title: "Choose the wastage type",
        detail:
          "Raw material vs finished good — it changes which stock layer is decremented.",
      },
      {
        title: "Save",
        detail:
          "Stock decrements FIFO from batches (same rules as production), a wastage record is written, and the quantity appears in the wastage report.",
      },
    ],
    note:
      "Wastage is not an accounting posting by itself — it's the stock-side record. If your chart needs an explicit loss entry, post it from accounting against the wastage report's totals.",
  },
  {
    id: "reports",
    title: "Step 4 · Manufacturing reports",
    table: {
      head: ["Report", "Answers"],
      rows: [
        ["Manufacturing summary", "What was planned vs produced, over a period"],
        ["Raw-material usage", "Which materials were consumed, and how much"],
        ["Distribution", "Where the produced value went (channels/outlets)"],
      ],
    },
    list: [
      "Cross-check raw-material usage against the wastage report: consumed should equal produced-inputs + waste, within the recipe's waste percentage.",
      "Production → Orders list filters by status and branch — pending orders older than a week are plans someone forgot.",
      "Stock reports show the finished batch like any other — with its computed cost price.",
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Completion failed with a shortage error.",
        a: "A raw material didn't have enough stock at that branch (batch quantities count, not just the aggregate). Receive or transfer more, then complete again — the failed attempt moved nothing.",
      },
      {
        q: "Can I edit a completed order?",
        a: "No — completion is final because stock, batches and costs already moved. Fix forward: the finished batch's metadata can be corrected, or adjust stock with a documented adjustment.",
      },
      {
        q: "Can I partially complete a run?",
        a: "No — complete for a smaller quantity by creating a smaller order. Partial completion would need partial FIFO deductions and partial batch creation, which the flow doesn't model.",
      },
      {
        q: "The finished cost looks too high.",
        a: "Check FIFO: expensive recent batches may dominate consumption. Also check waste beyond the recipe percentage and whether a raw material's cost price was updated by a recent GRN at a higher price.",
      },
      {
        q: "Do I need BOMs module for this?",
        a: "Recipes and production orders need the production/BOM features on your plan. If Production is missing from the sidebar, check your plan first, permissions second.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial D1",
        title: "Recipes (BOM)",
        detail: "The plan document this order consumes against.",
        href: "/tutorials/recipes",
      },
      {
        tag: "Tutorial A6",
        title: "Batch & expiry",
        detail: "How FIFO deduction moves batches.",
        href: "/tutorials/batch-expiry",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting",
        detail: "Where production value lands in the ledger.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Tutorial 04",
        title: "Inventory control",
        detail: "Adjustments when physical stock disagrees.",
        href: "/tutorials/inventory",
      },
    ],
  },
];

export default function ProductionOrdersTutorial() {
  return (
    <>
            <TutorialPage slug="production-orders" name="Production orders"
        eyebrow="Tutorials · D2 · Manufacturing"
        title="Production orders: plan, complete & cost a run"
        metaLabel="Plan (pending) → complete (FIFO deduct) → wastage → reports"
        intro="Turn a recipe into finished stock: plan the run with a reference cost, complete it so raw materials deduct FIFO and finished goods land as a new batch at the computed unit cost, record what the process lost, and verify it all in the manufacturing reports."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Recipes (BOM)", href: "/tutorials/recipes" },
        ]}
        sections={sections}
        contactTitle="Running your first production batch?"
        contactBody={
          <>
            We walk teams through their first live run during onboarding —
            email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
          </>
        }
      />
    </>
  );
}
