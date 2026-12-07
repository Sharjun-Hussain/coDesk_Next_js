import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Product masters — categories, brands, units & attributes",
  description:
    "Build the catalogue structure behind every CoDesk product: main and sub categories, brands, units of measure, measurement units, containers and attributes — where each master lives and how they feed reports, POS search and stock math.",
  alternates: { canonical: "/tutorials/masters" },
};


const sections = [
  {
    id: "why",
    title: "Why masters come first",
    body: [
      "Every product you create is a bundle of references: it sits in a category tree, carries a brand, is measured in a unit, and is differentiated by attributes. Get these right once and every downstream screen — POS search, reports, reorder alerts, purchase orders — behaves. Get them wrong and you'll be renaming things after 5,000 sales.",
    ],
    note:
      "Order of creation: units → categories → brands → containers → attributes → products. Products are the last thing you build, not the first.",
  },
  {
    id: "where",
    title: "Where each master lives",
    body: [
      "One screen per master, all in the sidebar. There is no single 'masters' page — this table is the map.",
    ],
    table: {
      head: ["Master", "Sidebar screen", "Feeds", "Permission"],
      rows: [
        ["Main categories", "Catalogue → Main Categories", "The top level of the report tree and POS category rail", "category:*"],
        ["Sub categories", "Catalogue → Sub Categories", "The second level; rolls up into its main category", "category:*"],
        ["Brands", "Catalogue → Brands", "Brand filters in reports, brand-scoped promotions", "brand:*"],
        ["Units of measure", "Catalogue → Units", "Stock math: how quantities are counted (Piece, Box, Kg)", "unit:*"],
        ["Measurement units", "Catalogue → Measurement units", "How the product is described on documents (separate from stock math)", "unit:*"],
        ["Containers", "Catalogue → Containers", "Packaging/layer counts for bulk products", "container:*"],
        ["Attributes", "Inside the product → Variants form", "Variant axes: Size, Colour, Pack — drives the variant matrix", "attr:*"],
      ],
    },
    note:
      "Attributes deliberately have no standalone list page in the UI — you define them while building a product's variants, and they're managed from there. Everything else gets its own screen.",
  },
  {
    id: "categories",
    title: "Step 1 · Categories (main & sub)",
    body: [
      "Categories are a two-level tree: Main Categories → Sub Categories. Reports roll up this tree automatically, and the POS category rail is built from it.",
    ],
    steps: [
      {
        title: "Create main categories first",
        detail:
          "Catalogue → Main Categories → New. Keep the top level coarse: Beverages, Electronics, Household. You'll regret a top level with 40 entries.",
      },
      {
        title: "Attach sub categories",
        detail:
          "Catalogue → Sub Categories → New, picking the parent. Two levels (Beverages → Teas) covers most businesses; if you need deeper, flatten it — CoDesk stops at sub.",
      },
      {
        title: "Verify the tree in a report",
        detail:
          "Open a sales-by-category report: every sub category should roll into exactly one main. Orphan subs (parent deleted) are the classic report bug — fix parents before importing products.",
      },
    ],
    note:
      "Deleting a category that products still reference is blocked or breaks their classification — deactivate/rename instead of delete once you're live.",
  },
  {
    id: "brands",
    title: "Step 2 · Brands",
    body: [
      "Catalogue → Brands → New. Optional for a single-brand shop, essential for distribution: brand filters make fast-moving reports readable, brand-scoped promotions possible, and supplier negotiations evidenced.",
    ],
    list: [
      "One brand record per manufacturer — not per product line.",
      "Brand names are matched exactly in imports: 'Nestlé' and 'Nestle' become two brands. Normalize before CSV import.",
      "Brand appears on the POS product card and on invoice lines where the template prints it.",
    ],
  },
  {
    id: "units",
    title: "Step 3 · Units & measurement units (two different things)",
    body: [
      "CoDesk separates two notions that other systems merge, and mixing them up is the #1 setup error:",
    ],
    table: {
      head: ["", "Units of measure", "Measurement units"],
      rows: [
        ["Screen", "Catalogue → Units", "Catalogue → Measurement units"],
        ["Answers", "How is stock COUNTED?", "How is the item DESCRIBED on documents?"],
        ["Examples", "Piece, Box, Kg, Litre, Gram", "Qty, Weight, Volume, Length"],
        ["Stock math", "Yes — quantities multiply by it", "No"],
        ["Create when", "Before any product", "Before any product"],
      ],
    },
    steps: [
      {
        title: "Create counting units",
        detail:
          "Exactly how you buy and sell: Piece, Box, Carton, Kg, Gram, Litre. The unit on a product drives every quantity on every screen.",
      },
      {
        title: "Create measurement units",
        detail:
          "The category of measurement — this is what appears as the column semantics in imports and reports.",
      },
      {
        title: "Don't invent conversions yet",
        detail:
          "If you sell a Box of 24 as Pieces, that's a variant or a conversion story — see the create-product tutorial. Units themselves stay honest and atomic.",
      },
    ],
    note:
      "Both screens share the unit:* permission family. The 'active list' used by dropdowns only shows what you've created here — an empty dropdown always means a missing master, never a bug.",
  },
  {
    id: "containers",
    title: "Step 4 · Containers",
    body: [
      "Catalogue → Containers → New. Containers model packaging layers for bulk and FMCG products — how many pieces in a layer, how many layers in a pallet. They appear on the product form for products that ship in stacks, and keep receiving counts sane when suppliers quote in cartons but you sell in pieces.",
    ],
    list: [
      "Create only what your suppliers actually quote in — a container nobody uses is noise.",
      "Containers are referenced per product; you don't need to pre-link them globally.",
    ],
  },
  {
    id: "attributes",
    title: "Step 5 · Attributes (the variant axes)",
    body: [
      "Attributes are what a product varies BY: Size, Colour, Pack count, Fragrance. They live inside the product's variant builder, not on a standalone screen.",
    ],
    steps: [
      {
        title: "Open the product's variants",
        detail:
          "Products → open product → Variants → Add. The variant form is where attribute values are picked (Size: 1kg, Colour: Blue).",
      },
      {
        title: "Keep the axes few",
        detail:
          "Two axes (Size × Colour) create a manageable matrix. Three axes explode it — most of the combinations won't exist; create only real ones.",
      },
      {
        title: "Each combination is a real variant",
        detail:
          "Every attribute combination gets its own SKU, barcode, price and stock. That's the point — the POS resolves 'Green Tea 1kg' to one exact variant.",
      },
    ],
    note:
      "Attribute values show on variant labels in the POS, stock lists and barcode labels — so consistent spelling matters: '1kg' not '1 KG' then '1kg ' on the next one.",
  },
  {
    id: "checklist",
    title: "Setup checklist",
    faqs: [
      {
        q: "Do I need every master before the first product?",
        a: "Units and one category: yes, they're required on the product form. Brands and containers: only if you use them. Attributes: only if the product has variants. Create on demand, but never skip units.",
      },
      {
        q: "The import says my category doesn't exist.",
        a: "The import validates references — create the main and sub category first (with names matching the CSV exactly, including case and spacing), then re-upload. Only failed rows need fixing.",
      },
      {
        q: "Can I rename a master after products use it?",
        a: "Yes — renaming updates references; products keep pointing at the same record. Deleting is the dangerous one: fix or deactivate instead once you're live.",
      },
      {
        q: "Which permission do I need?",
        a: "Each master has its own family: category:*, brand:*, unit:*, container:*, attr:* — view to browse, create/edit/delete to change. An admin pre-creating masters for staff is the normal pattern.",
      },
      {
        q: "Where does the POS category rail come from?",
        a: "Your main category tree. If the rail looks wrong, fix the tree here — not in POS settings.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 01",
        title: "Create a product",
        detail: "Now that the structure exists — the product form end to end.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Tutorial A3",
        title: "Pricing & price revisions",
        detail: "Cost, selling and wholesale prices with audit-safe history.",
        href: "/tutorials/pricing",
      },
      {
        tag: "Tutorial A6",
        title: "Batch & expiry management",
        detail: "Once products are batch-tracked — FEFO, alerts, expiring stock.",
        href: "/tutorials/batch-expiry",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Importing masters from a CSV without reference errors.",
        href: "/migration",
      },
    ],
  },
];

export default function MastersTutorial() {
  return (
    <>
            <TutorialPage slug="masters" name="Product masters"
        eyebrow="Tutorials · A2 · Catalogue"
        title="Product masters: categories, brands, units & attributes"
        metaLabel="Build the structure before the products"
        intro="The six masters behind every product — where each one lives in the sidebar, what it feeds downstream, and the order to create them so imports, reports and the POS all behave from day one."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Create a product", href: "/tutorials/create-product" },
        ]}
        sections={sections}
        contactTitle="Structuring a large catalogue?"
        contactBody={
          <>
            We map existing category and unit structures during onboarding —
            email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a> or
            see the <a href="/migration">migration guide</a>.
          </>
        }
      />
    </>
  );
}
