import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Recipes (BOM) setup",
  description:
    "Build bills of materials in CoDesk: recipe lines with raw materials, quantities, units and waste percentage, how recipe cost is calculated from batch costs, and the modules and permissions production needs.",
  alternates: { canonical: "/tutorials/recipes" },
};


const sections = [
  {
    id: "concept",
    title: "What a recipe is",
    body: [
      "A recipe (bill of materials) answers one question: to make one unit of this finished good, which raw materials, in what quantities, do I consume? It's the planning document — production orders consume against it, and its cost roll-up tells you whether the finished good is priced sanely.",
    ],
    list: [
      "One recipe links one finished product to many raw-material products.",
      "Each line carries: raw material, optional variant, quantity per unit produced, unit, and waste percentage.",
      "Recipe cost = Σ (raw material cost price × quantity), adjusted for waste — recalculated live from current costs, not frozen.",
      "Raw materials are ordinary products with their own stock — production deducts them FIFO from batches.",
    ],
    note:
      "Plan before you build: production needs the raw-material modules active (raw materials / BOM features on your plan) and stock physically present. A recipe against empty shelves is just documentation.",
  },
  {
    id: "prereq",
    title: "Prerequisites",
    items: [
      {
        tag: "Plan",
        title: "Production modules",
        detail:
          "Recipe and production screens need the production/BOM features on your plan — if Production is missing from the sidebar, this is why.",
      },
      {
        tag: "Permission",
        title: "production:view / create / edit",
        detail:
          "View to browse recipes; create to add one; edit to change lines; delete to remove. Completing orders needs production:manage — the next tutorial.",
      },
      {
        tag: "Data",
        title: "Finished good + raw materials as products",
        detail:
          "Both sides must exist in the catalogue first, with units and cost prices. The recipe only references them.",
      },
      {
        tag: "Stock",
        title: "Raw materials in a branch",
        detail:
          "Completion deducts from real batches — receive raw materials through GRN before the first production run.",
      },
    ],
  },
  {
    id: "create",
    title: "Step 1 · Create the recipe",
    body: ["Sidebar → Production → Recipes → New recipe."],
    steps: [
      {
        title: "Pick the finished good",
        detail:
          "The product this recipe produces. One recipe per finished product keeps completion unambiguous.",
      },
      {
        title: "Add raw-material lines",
        detail:
          "Per line: the raw material product, quantity needed per unit produced, the unit, and optionally a specific variant (if the material itself has variants).",
      },
      {
        title: "Set waste percentage",
        detail:
          "Real production loses material — trim, spillage, offcuts. A 5% waste on a line means the plan consumes 5% more than the theoretical quantity. Set it where your process actually loses; zero where it doesn't.",
      },
      {
        title: "Review the cost roll-up",
        detail:
          "The form totals line costs as you type — theoretical cost per finished unit, waste included. If it exceeds your selling price, fix the price or the recipe now, not after 200 units.",
      },
      {
        title: "Save",
        detail:
          "Permission: production:create. The recipe is now selectable on production orders.",
      },
    ],
    code: {
      label: "Example · What a recipe looks like",
      snippet: `Recipe: "Ceylon Gold Tea 500g"  (makes 1 unit)

  Line 1  Green tea leaf   480 g   waste 2%   @ batch cost
  Line 2  Paper box         1 pc    waste 0%
  Line 3  Label             1 pc    waste 0%
  Line 4  Inner foil bag    1 pc    waste 1%

  → cost/box ≈ leaf × 1.02 + box + label + foil × 1.01`,
    },
  },
  {
    id: "maintain",
    title: "Step 2 · Maintain recipes",
    body: ["Recipes are living documents — costs and suppliers change."],
    list: [
      "Edit lines any time (production:edit): quantities, waste, raw materials. In-flight orders keep the lines they were created with.",
      "Recipe cost is recalculated from current raw-material cost prices on read — the roll-up always shows today's truth, not last month's.",
      "Deactivating a raw material product doesn't erase history: past orders show what was actually consumed.",
      "One finished good, one recipe — if two processes make the same item differently, model the difference as variants, not duplicate recipes.",
    ],
    note:
      "Recipe costing reads the raw material's cost price — keep those accurate (GRN updates them as goods arrive). A stale cost price makes every cost roll-up lie.",
  },
  {
    id: "modules",
    title: "Modules & where things live",
    table: {
      head: ["Screen", "Path", "Permission"],
      rows: [
        ["Recipes (BOM)", "Production → Recipes", "production:view/create/edit/delete"],
        ["Raw materials list", "Production → Raw materials", "production:view"],
        ["Production orders", "Production → Orders (next tutorial)", "production:view/create/manage"],
        ["Wastage", "Production → Wastage", "production:view/manage"],
        ["Manufacturing reports", "Reports → Manufacturing summary / raw-material usage / distribution", "report:view"],
      ],
    },
    note:
      "The raw-material modules (inventory raw material, BOMs, recipe costing) are plan features — Production missing from the sidebar means a plan gap, not a permissions bug.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Can one recipe produce multiple variants?",
        a: "No — a recipe produces one finished product. For variants (500g vs 1kg), create a recipe per variant; their raw-material quantities genuinely differ.",
      },
      {
        q: "Why is my recipe cost different from last week?",
        a: "It reads current raw-material cost prices — a new GRN at a higher price moves the roll-up immediately. That's the point: it tells you today's margin, not a frozen one.",
      },
      {
        q: "Do I need the recipe before a production order?",
        a: "Yes for planned production — the order pulls lines from the recipe. Wastage recording doesn't need one.",
      },
      {
        q: "Which unit do I enter quantities in?",
        a: "The unit the raw material is stocked in — completion deducts exactly that quantity from stock. Mismatched units are the classic 'why did my stock jump' bug.",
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
        detail: "Plan, complete and cost a run against this recipe.",
        href: "/tutorials/production-orders",
      },
      {
        tag: "Tutorial A1",
        title: "Create a product",
        detail: "Setting up raw materials and finished goods first.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Tutorial A6",
        title: "Batch & expiry",
        detail: "Production deducts FIFO from raw-material batches.",
        href: "/tutorials/batch-expiry",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting",
        detail: "Where production costs land in the ledger.",
        href: "/tutorials/accounting",
      },
    ],
  },
];

export default function RecipesTutorial() {
  return (
    <>
            <TutorialPage slug="recipes" name="Recipes (BOM)"
        eyebrow="Tutorials · D1 · Manufacturing"
        title="Recipes (BOM) setup"
        metaLabel="Finished good → raw materials → quantities → waste → cost"
        intro="The bill of materials behind every production run: which raw materials make one unit, in what quantities, with what waste — and how the cost roll-up tells you (before you produce) whether the finished good is priced to make money."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Production orders", href: "/tutorials/production-orders" },
        ]}
        sections={sections}
        contactTitle="Setting up manufacturing?"
        contactBody={
          <>
            We map recipes, raw materials and production flows during
            onboarding — email{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
          </>
        }
      />
    </>
  );
}
