import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Inventory — transfers, adjustments & batch metadata",
  description:
    "Move stock between branches, correct quantities after a count, edit batch numbers and expiry dates, and keep serial/IMEI products honest — the full inventory workflow in CoDesk.",
  alternates: { canonical: "/tutorials/inventory" },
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
      name: "Inventory",
      item: `${SITE.url}/tutorials/inventory`,
    },
  ],
};

const sections = [
  {
    id: "flow",
    title: "What inventory actually tracks",
    body: [
      "CoDesk keeps three layers of stock truth, and every inventory operation moves them together in one transaction:",
    ],
    list: [
      "The aggregate — one total per branch + product (+ variant) holding the sellable quantity.",
      "Batches — per-receipt lots with batch number, expiry, cost and selling prices. FIFO consumption reads these.",
      "Serial/IMEI units — individual tracked devices with a status (available, sold, disposed) when a product has serial tracking on.",
    ],
    note:
      "If the aggregate and the batches ever disagree, sales break in confusing ways. That's why adjustments, transfers and returns all update both layers together — never edit one by hand.",
  },
  {
    id: "permissions",
    title: "Who can do what",
    body: [
      "Inventory actions sit behind authentication, branch access and permissions:",
    ],
    table: {
      head: ["Action", "Right needed", "Plan gate"],
      rows: [
        ["View stock list", "View stock", "—"],
        ["Stock adjustment", "Adjust stock (or general stock edit)", "—"],
        ["List / create transfer", "View stock to read; transfer right (or stock edit) to create", "Transfers module"],
        ["Edit batch metadata", "Adjust stock (or general stock edit)", "—"],
      ],
    },
    note:
      "Transfers are gated by the transfers module on your plan — if the screen says the module is unavailable, transfers aren't enabled on your subscription. Adjustments don't need it. Branch access runs first: you can only touch stock at branches you're assigned to.",
  },
  {
    id: "adjust",
    title: "Step 1 · Stock adjustments (the cycle count)",
    body: [
      "Sidebar → Inventory → Adjustments → New adjustment. An adjustment is the only sanctioned way to make a quantity differ from what documents say — shrinkage, damage, a physical count, a received-but-unrecorded item.",
    ],
    steps: [
      {
        title: "Pick branch and product",
        detail:
          "The adjustment applies to exactly one branch. Variants pick the variant; batch-tracked products can target a specific batch.",
      },
      {
        title: "Choose the type",
        detail:
          "Addition increases, subtraction decreases, set-to forces the quantity to an exact value. Set-to is the fastest path after a full physical count.",
      },
      {
        title: "Enter quantity and reason",
        detail:
          "The reason is stored on the adjustment record and shows up in audit history — 'Cycle count variance, shelf B' beats a naked number three months later.",
      },
      {
        title: "Serial-tracked products: list the identifiers",
        detail:
          "For IMEI/serial products you must list exactly the quantity you're adjusting. Set-to is rejected for these products — you can only add or remove named units.",
      },
    ],
    note:
      "Guard rails you'll hit: a batch that doesn't belong to that branch/product returns 'Product batch not found'; serial products refuse set-to with a message telling you to use addition or subtraction with exact identifiers; non-serial products reject a serial list outright.",
  },
  {
    id: "transfer",
    title: "Step 2 · Transfer stock between branches",
    body: [
      "Sidebar → Inventory → Transfers → New transfer (requires the transfers module). A transfer deducts at the source, adds at the destination, and mirrors batches across branches — all in one go.",
    ],
    steps: [
      {
        title: "Choose from and to branches",
        detail:
          "Both are required. The transfer completes immediately — there's no pending/receive hop, so make sure the destination branch is correct.",
      },
      {
        title: "Add lines",
        detail:
          "Per line: product, optional variant, quantity. Serial-tracked products need exactly that many identifiers, checked as available at the source branch before anything moves.",
      },
      {
        title: "Note and date",
        detail:
          "Optional transfer date defaults to now; notes ride along on the header.",
      },
      {
        title: "Save",
        detail:
          "A transfer number is issued (TR-YYYYMMDD-0001 pattern), stock moves, and batches are recreated at the destination carrying the same batch number, expiry and cost.",
      },
    ],
    note:
      "Batches move oldest-first from the source, split across batches if needed, each recreated at the destination with its batch number, expiry date and cost price intact. Past transfers stay readable from the transfer list, including the full line detail.",
  },
  {
    id: "batches",
    title: "Step 3 · Fix batch metadata",
    body: [
      "Batch number typed wrong at GRN? Expiry extended by the supplier? The batch edit screen corrects metadata — batch number, expiry, prices, active flag — without touching quantity. Quantity only changes through documents.",
    ],
    note:
      "The batch must belong to your organization, branch and product — foreign batches return 'not found' rather than silently editing someone else's data. Edit rights: adjust stock or stock edit.",
  },
  {
    id: "serials",
    title: "Serial & IMEI products",
    body: [
      "Products with serial tracking behave differently everywhere — the rules are consistent so you can predict them:",
    ],
    table: {
      head: ["Operation", "Rule"],
      rows: [
        ["GRN receipt", "Serials are captured as units arrive"],
        ["Stock adjustment", "Addition names new units; subtraction names the exact units leaving; set-to rejected"],
        ["Transfer", "Exactly as many identifiers as quantity, checked available at source, reassigned to the destination on success"],
        ["Purchase return", "Identifiers must exist and be available at the returning branch"],
        ["POS sale", "Scanned/selected units flip to sold"],
      ],
    },
  },
  {
    id: "reports",
    title: "Verify your numbers",
    items: [
      {
        tag: "Stock",
        title: "Stock on hand",
        detail: "Per-branch quantities, filterable by product and variant.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Audit",
        title: "Audit logs",
        detail: "Every adjustment and transfer records who did it, when and why.",
        href: "/help",
      },
      {
        tag: "Accounting",
        title: "Inventory valuation",
        detail: "Batch costs roll into stock asset value and COGS — see the accounting tutorial.",
        href: "/tutorials/accounting",
      },
    ],
    faqs: [
      {
        q: "The transfers screen says the module isn't available.",
        a: "Transfers are gated by the transfers module on your plan. Adjustments, batch edits and the stock list still work without it — contact support if you believe your plan should include transfers.",
      },
      {
        q: "Can I adjust stock for a branch I don't have access to?",
        a: "No — branch access runs before permissions on every inventory screen. Switch to the branch (or get access granted) first; you'll otherwise get a branch-access denial rather than a permission error.",
      },
      {
        q: "Why does my total disagree with the sum of batches?",
        a: "It shouldn't after any CoDesk operation — transfers, returns, GRNs and adjustments all move both layers together. If you see a mismatch, raise a support ticket with the product and branch; do not hand-edit.",
      },
      {
        q: "Do I need transfer rights or is general stock edit enough?",
        a: "Either works — routes accept the dedicated transfer right and the general stock-edit right as alternatives. Dedicated keys let you give transfer rights without full stock editing.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 02",
        title: "Purchases & returns",
        detail: "The documents that put stock in and take it out.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Tutorial 05",
        title: "Roles & permissions",
        detail: "Who can adjust, who can transfer, who can only look.",
        href: "/tutorials/permissions",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Stock discrepancies, branch switching and common fixes.",
        href: "/help",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Opening quantities for products and batches.",
        href: "/migration",
      },
    ],
  },
];

export default function InventoryTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 04 · Inventory"
        title="Transfers, adjustments & batch metadata"
        metaLabel="Aggregate + batches + serials, moved together"
        intro="Physical stock only matches the system if every discrepancy goes through a document. This tutorial covers adjustments for counts and shrinkage, branch-to-batch-faithful transfers, batch metadata fixes and the serial/IMEI rules that keep tracked products honest."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Permissions", href: "/tutorials/permissions" },
        ]}
        sections={sections}
        contactTitle="Stock numbers not adding up?"
        contactBody={
          <>
            Our onboarding team reconciles aggregate, batch and serial layers
            during setup — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            or work through the <a href="/tutorials">tutorials</a> in order.
          </>
        }
      />
    </>
  );
}
