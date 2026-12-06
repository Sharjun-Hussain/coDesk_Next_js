import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Create a Product",
  description:
    "Create products in CoDesk end to end: categories, brands, units, SKUs, barcodes, pricing, variants, opening stock, batch/expiry tracking and CSV import.",
  alternates: { canonical: "/tutorials/create-product" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Tutorials", item: `${SITE.url}/tutorials` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Create a product",
      item: `${SITE.url}/tutorials/create-product`,
    },
  ],
};

const sections = [
  {
    id: "before",
    title: "Before you start",
    body: [
      "Products are only as good as the structure behind them. Spend five minutes on the four masters below — every report, reorder alert and barcode scan depends on them.",
    ],
    items: [
      {
        tag: "Permission",
        title: "Create products",
        detail:
          "Your role needs the create-products right to add items and view-products to browse them. Category and brand creation are separate rights — ask an admin to pre-create them if you don't have them.",
      },
      {
        tag: "Plan",
        title: "Inventory module",
        detail:
          "Products only appear when the inventory module is active on your plan — if the sidebar hides Products entirely, this is why.",
      },
      {
        tag: "Prerequisites",
        title: "Branch + units",
        detail:
          "You need at least one branch (opening stock lands there) and your units of measure (kg, box, litre…) created before the first product.",
      },
    ],
  },
  {
    id: "structure",
    title: "Step 1 · Build the structure",
    body: [
      "Do this once, in this order. Everything later plugs into these four masters.",
    ],
    steps: [
      {
        title: "Units of measure",
        detail:
          "Sidebar → Units → New. Create how you actually buy and sell: Piece, Box, Kg, Litre. The unit drives stock math — a 'Box' product sold as pieces needs a conversion, so keep units honest.",
      },
      {
        title: "Main categories",
        detail:
          "Sidebar → Main Categories → New. Two or three levels is plenty: Beverages → Teas → Green Tea. Reports roll up these trees automatically.",
      },
      {
        title: "Brands",
        detail:
          "Sidebar → Brands → New. Optional but worth it — brand filters make fast-moving reports readable and supplier negotiations easier.",
      },
      {
        title: "Attributes (optional)",
        detail:
          "Attributes capture colour, size or pack count without exploding your variant list. Create them under Attributes before making variants.",
      },
    ],
    note:
      "Anything you create here can be edited later, but renaming a category after 5,000 sales means re-reading old reports to find them — get the top level right first.",
  },
  {
    id: "create",
    title: "Step 2 · Create the product",
    body: [
      "Sidebar → Products → New product. Fill the form in four groups.",
    ],
    table: {
      head: ["Group", "Fields", "Notes"],
      rows: [
        [
          "Identity",
          "Name, type, SKU, barcode",
          "Type is Standard / Finished Good / Raw Material / Semi-Finished / Service. SKU is unique per variant; barcode is what scanners read.",
        ],
        [
          "Classification",
          "Main category, sub category, brand, unit",
          "Drives reporting and POS search. Unit is required for stock math.",
        ],
        [
          "Pricing",
          "Cost price, selling price, tax rate",
          "Cost feeds COGS and margins; selling price is the POS default. Tax rate attaches to every invoice line.",
        ],
        [
          "Stock",
          "Reorder level, batch tracking, expiry tracking, serial/warranty flags",
          "Reorder level drives low-stock alerts. Batch/expiry is for pharmacy & FMCG; serial/warranty for electronics.",
        ],
      ],
    },
    note:
      "Fill cost price even if you never look at it — every margin report, COGS posting and purchasing insight is built from it. It can be hidden from cashiers with field-level permissions.",
  },
  {
    id: "variants",
    title: "Step 3 · Variants (sizes, colours, pack sizes)",
    body: [
      "If one product sells in several forms, don't create three products — create variants under the parent. Each variant gets its own SKU, barcode, price and stock.",
    ],
    steps: [
      {
        title: "Open the product",
        detail: "Products → click the product → Variants → Add variant.",
      },
      {
        title: "Name and differentiate",
        detail:
          "e.g. '500g', '1kg', '100g travel pack'. Attach attribute values (Size: 1kg) so filters work.",
      },
      {
        title: "Set the numbers",
        detail:
          "Variant-specific SKU, barcode, cost and selling price. A 1kg pack costs more than a 500g one — price each independently.",
      },
      {
        title: "Activate",
        detail:
          "Variants can be activated/deactivated independently. Discontinued variants stay in history but disappear from the POS.",
      },
    ],
    note:
      "Need a near-identical item with a new SKU? Use Duplicate on the product page — it clones the structure so you only change what differs.",
  },
  {
    id: "opening",
    title: "Step 4 · Opening stock",
    body: [
      "A product with zero stock is invisible at the counter. Two ways to load quantities:",
    ],
    table: {
      head: ["Method", "When to use", "How"],
      rows: [
        [
          "Single product",
          "One item at a time",
          "On the product form, fill the opening-stock branch + quantity and save",
        ],
        [
          "Bulk import",
          "Migrating a whole catalogue",
          "Products → Import: download the template, fill it, upload. Validates names and reports rows that failed",
        ],
      ],
    },
    note:
      "Opening stock posts a real stock-in movement — it appears in the audit trail with your remark, so month-one reconciliation stays explainable. Always pick the branch where the goods physically sit.",
  },
  {
    id: "verify",
    title: "Step 5 · Verify it works",
    body: [
      "Before training the team, prove the product behaves:",
    ],
    list: [
      "Scan the barcode (or search the SKU) in the POS — the product must resolve instantly.",
      "Check Inventory → Stock shows the right quantity at the right branch (stock is branch-specific!).",
      "Sell one unit at the POS, then confirm the quantity dropped and the sale appears in Sales history.",
      "Open Reports → Stock and confirm the item appears with its value.",
      "If the barcode scan fails, verify the barcode field wasn't typed with a trailing space.",
    ],
  },
  {
    id: "import",
    title: "Bulk import & export",
    body: [
      "Coming from Excel? The import path is the migration workhorse.",
    ],
    steps: [
      {
        title: "Export the template",
        detail:
          "Products → Export to see the exact columns the importer expects.",
      },
      {
        title: "Map your data",
        detail:
          "Match your columns to the template. Product name is required per row; duplicates are flagged rather than silently overwritten.",
      },
      {
        title: "Dry run",
        detail:
          "Import a copy first and read the response — it lists which rows succeeded and which failed with reasons.",
      },
      {
        title: "Fix and re-upload",
        detail:
          "Correct only the failed rows and re-upload. Already-imported rows are skipped, so re-uploads are safe.",
      },
    ],
  },
  {
    id: "mistakes",
    title: "Common mistakes",
    faqs: [
      {
        q: "The product doesn't show at the POS.",
        a: "Three usual causes: it's deactivated, its branch isn't the branch your POS session is on, or the sales channel doesn't match the product type. Check activation first, then the branch selector in the footer.",
      },
      {
        q: "Barcode scan returns nothing.",
        a: "The barcode must be unique across your workspace and typed exactly (no spaces). Scanners in keyboard-wedge mode also append an Enter — if searches fail only from the scanner, switch the scanner to send no terminator or trim input.",
      },
      {
        q: "Stock shows on the product but not at this branch.",
        a: "Stock is branch-specific. Open Inventory → Stock and pick the branch — an unreceived transfer or wrong opening-stock branch explains most 'missing' stock.",
      },
      {
        q: "I need to change prices without losing history.",
        a: "Use Price revision (with a reason — it's required for audit compliance) instead of editing the price field directly. The old prices stay in the price history.",
      },
      {
        q: "Import failed with 'Product name is required'.",
        a: "A row had an empty name column (often a blank line or shifted columns). Fix those rows only and re-upload — successful rows are skipped.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 02",
        title: "Purchases & purchase returns",
        detail: "Buy stock from a supplier, receive it with a GRN, and return damaged goods.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Tutorial 04",
        title: "Inventory control",
        detail: "Transfers between branches, adjustments and low-stock alerts.",
        href: "/tutorials/inventory",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Bring an existing catalogue across with CSV templates.",
        href: "/migration",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Stuck? Common product issues and direct support channels.",
        href: "/help",
      },
    ],
  },
];

export default function CreateProductTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 01 · Catalogue"
        title="Create a product"
        metaLabel="Categories → units → product → variants → opening stock → verify"
        intro="The complete catalogue workflow: structure your masters once, then create products with the right SKU, barcode, pricing and opening stock so they sell from the first scan."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Purchases", href: "/tutorials/purchases" },
        ]}
        sections={sections}
        contactTitle="Migrating a whole catalogue?"
        contactBody={
          <>
            Send a sample export to{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a> and our
            onboarding engineers will prepare your import file during trial —
            see the <a href="/migration">Migration Guide</a>.
          </>
        }
      />
    </>
  );
}
