import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Purchases, GRN & Purchase Returns",
  description:
    "Run the full purchase workflow in CoDesk: supplier master, purchase order, approval, goods received note, supplier payments and returning damaged goods with credit.",
  alternates: { canonical: "/tutorials/purchases" },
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
      name: "Purchases & purchase returns",
      item: `${SITE.url}/tutorials/purchases`,
    },
  ],
};

const sections = [
  {
    id: "flow",
    title: "The purchase flow at a glance",
    body: [
      "Stock arrives through a four-step chain. Each step is a separate document so approvals, accounting and stock stay honest.",
    ],
    steps: [
      {
        title: "Supplier master",
        detail:
          "Create the supplier once — contact details, VAT/TIN, payment terms and credit limit. Every PO, GRN and payment hangs off this record.",
      },
      {
        title: "Purchase order (PO)",
        detail:
          "What you ordered, at what cost. A PO records intent; it can be approved, amended, emailed to the supplier and exported as PDF.",
      },
      {
        title: "Goods received note (GRN)",
        detail:
          "What actually arrived. Receiving against the PO posts stock into the branch and updates cost prices — the moment quantities become real.",
      },
      {
        title: "Purchase return",
        detail:
          "What went back. Damaged or rejected items leave the stock, the supplier gets a credit entry, and the return number ties it all together.",
      },
    ],
    note:
      "Permissions: your role needs purchase rights for the PO chain and purchase-return rights for returns. If you haven't separated the roles, purchase rights cover both.",
  },
  {
    id: "supplier",
    title: "Step 1 · Create the supplier",
    body: ["Sidebar → Purchase → Suppliers → New supplier."],
    table: {
      head: ["Field", "Why it matters"],
      rows: [
        ["Name & contact", "Shown on POs, GRNs and the supplier ledger"],
        ["VAT / TIN number", "Printed on tax documents for compliance"],
        ["Payment terms", "Drives due dates on bills and the aging report"],
        ["Credit limit", "Warns before payables exceed what you agreed"],
        ["Opening balance", "What you already owe when migrating (see Migration Guide)"],
        ["Branch association", "Optional — restricts the supplier to specific branches"],
      ],
    },
  },
  {
    id: "po",
    title: "Step 2 · Raise the purchase order",
    body: [
      "Sidebar → Purchase → Purchase Orders → New PO.",
    ],
    steps: [
      {
        title: "Pick the supplier and branch",
        detail:
          "The branch receives the stock — choose the warehouse that will physically hold it, or transfers will be needed later.",
      },
      {
        title: "Add lines",
        detail:
          "Search products by name/SKU and enter the ordered quantity and agreed cost. The expected total updates live.",
      },
      {
        title: "Attach documents",
        detail:
          "Up to 10 files (quotations, specs) can ride along with the PO — they're manageable later from the PO's attachments.",
      },
      {
        title: "Save, then approve",
        detail:
          "A draft can still be edited. Approve it from the PO actions — approval is what the GRN expects.",
      },
      {
        title: "Send it to the supplier",
        detail:
          "Use Email PO to send it directly, or download the PDF and send it yourself.",
      },
    ],
    note:
      "Low-stock alerts can raise a PO for you: products below their reorder level surface in inventory insights — one click turns the alert into a draft PO.",
  },
  {
    id: "grn",
    title: "Step 3 · Receive the goods (GRN)",
    body: [
      "The GRN is where stock actually changes. Sidebar → Purchase → GRN → select the approved PO (or create a direct GRN without a PO for spot buys).",
    ],
    steps: [
      {
        title: "Open the PO",
        detail:
          "The GRN screen pre-fills ordered quantities so you enter what arrived — partial deliveries are fine, the balance stays open.",
      },
      {
        title: "Enter received quantities and costs",
        detail:
          "Received quantity posts stock to the branch. If the supplier invoiced at a different cost, update it here — cost prices are revised as goods arrive.",
      },
      {
        title: "Record batch details (if tracked)",
        detail:
          "For batch/expiry products, enter batch number and expiry per line. The GRN is the only place these are captured, so don't skip them.",
      },
      {
        title: "Save the GRN",
        detail:
          "Stock increments immediately, a GRN number is issued, a notification fires to the branch channel, and the payable lands on the supplier ledger.",
      },
    ],
    note:
      "Every GRN posts to accounting automatically: stock asset up, supplier payable up. No manual journal needed — that's the point of the double-entry ledger.",
  },
  {
    id: "pay",
    title: "Step 4 · Pay the supplier",
    body: [
      "Payments settle bills against the supplier ledger. Record what you paid, how, and when — cash, bank transfer, cheque (post-dated cheques have their own pending/cleared/bounced lifecycle).",
    ],
    list: [
      "Accounting → Payments → New: pick the supplier, allocate against open bills, choose cash/bank/cheque.",
      "Partial payments are supported — allocation keeps the aging report accurate.",
      "Cheques: create under Accounting → Cheques, then clear or bounce them as the bank confirms.",
      "The supplier ledger (Accounting → Supplier ledgers) shows every bill, payment and credit in one running balance.",
    ],
  },
  {
    id: "return",
    title: "Step 5 · Purchase return (damaged / rejected goods)",
    body: [
      "Goods that arrive damaged, wrong or past expiry go back through a purchase return — never by deleting the GRN. The return reverses stock, issues the supplier a credit and keeps the audit trail intact.",
    ],
    steps: [
      {
        title: "Open the return screen",
        detail: "Sidebar → Purchase → Returns → New return.",
      },
      {
        title: "Pick supplier and source",
        detail:
          "Choose the supplier, the branch the stock sits in, and optionally link the original PO or GRN so the return reconciles against what was received.",
      },
      {
        title: "Add returned items",
        detail:
          "Per line: product, quantity and reason. If the product is batch-tracked, enter the batch number — CoDesk refuses to return more than the batch holds.",
      },
      {
        title: "Save the return",
        detail:
          "A return number is issued, stock decrements at the branch, and a credit entry is posted to the supplier ledger with the return as the description.",
      },
      {
        title: "Settle with the supplier",
        detail:
          "The credit offsets future bills — or request a cash refund and record it as a payment against the credit.",
      },
    ],
    note:
      "Insufficient stock is blocked at the line level — global stock or batch stock, whichever applies. The error names the batch, the product and both quantities so you can fix the line immediately. This is deliberate: returns can never drive stock negative.",
  },
  {
    id: "reports",
    title: "Track it in reports",
    items: [
      {
        tag: "Payables",
        title: "Supplier ledgers & aging",
        detail: "Every bill, payment and return credit as one running balance.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Stock",
        title: "Inventory reports",
        detail: "GRN receipts, return deductions and current branch quantities.",
        href: "/tutorials/inventory",
      },
      {
        tag: "Audit",
        title: "Audit logs",
        detail: "Who approved, amended or returned — every mutation is logged.",
        href: "/help",
      },
    ],
    faqs: [
      {
        q: "The GRN screen won't open my PO.",
        a: "The PO must be approved (drafts can't be received) and the inventory module must be active. Also confirm you're on the branch the PO was raised for.",
      },
      {
        q: "I received the wrong quantity — can I edit the GRN?",
        a: "Record a correction: if the goods never entered stock, amend before others sell from it. If they did, raise a purchase return for the excess — stock, ledger and audit trail all stay correct.",
      },
      {
        q: "Do purchase returns work without a PO?",
        a: "Yes — leave the source document blank and pick supplier + branch + items directly. Linking the source document is better for reconciliation but not required.",
      },
      {
        q: "Which permission do I need?",
        a: "Browse with view-purchase rights; raise and approve with create/edit purchase rights; remove drafts with delete-purchase rights. Returns use purchase-return rights, which fall back to purchase rights if you haven't separated them — see the permissions tutorial.",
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
        detail: "The catalogue your POs and GRNs reference.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail: "Open a shift, bill customers, run sales returns.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial 05",
        title: "Roles & permissions",
        detail: "Give storekeepers purchase rights without touching accounting.",
        href: "/tutorials/permissions",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail: "Bring supplier opening balances across from your old system.",
        href: "/migration",
      },
    ],
  },
];

export default function PurchasesTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 02 · Purchasing"
        title="Purchases, GRN & purchase returns"
        metaLabel="Supplier → PO → GRN → payment → purchase return"
        intro="Buy stock the way auditors like it: a purchase order for intent, a GRN for reality, a payment for settlement — and a purchase return that reverses stock and credits the supplier without touching history."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: POS selling", href: "/tutorials/sales-pos" },
        ]}
        sections={sections}
        contactTitle="Setting up purchasing for the first time?"
        contactBody={
          <>
            We configure suppliers, terms and GRN workflows during onboarding —
            email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            or work through the <a href="/tutorials">tutorials</a> in order.
          </>
        }
      />
    </>
  );
}
