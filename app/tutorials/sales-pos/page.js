import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Sell at the POS",
  description:
    "Run counter sales in CoDesk: open a shift, barcode billing, split payments, held bills, quotations, invoices, sales returns, exchange slips and closing the shift.",
  alternates: { canonical: "/tutorials/sales-pos" },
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
      name: "Sell at the POS",
      item: `${SITE.url}/tutorials/sales-pos`,
    },
  ],
};

const sections = [
  {
    id: "prereq",
    title: "Before the first sale",
    body: ["Four things must exist, or the counter stalls at the worst moment."],
    items: [
      {
        tag: "Plan",
        title: "POS module",
        detail:
          "The counter requires the POS billing module (sales documents like quotations and invoices are a separate module). Plan check first if the POS won't load.",
      },
      {
        tag: "Permission",
        title: "Create sales + POS access",
        detail:
          "Cashiers need sale-create rights (POS bills), shift rights to open a shift and the POS access right. Returns need sale-return rights.",
      },
      {
        tag: "Stock",
        title: "Products with quantity",
        detail:
          "Nothing sells from zero — complete the create-product tutorial and load opening stock first.",
      },
      {
        tag: "Hardware",
        title: "Printer & scanner",
        detail:
          "80mm thermal printer paired and a test receipt printed; barcode scanner in keyboard-wedge mode tested against a real SKU.",
      },
    ],
  },
  {
    id: "shift",
    title: "Step 1 · Open the shift",
    body: [
      "A shift is the cashier's session: it ties every sale, return and drawer movement to one person and one float. Sidebar → POS → Open shift.",
    ],
    steps: [
      {
        title: "Declare the opening float",
        detail:
          "Count the cash in the drawer and enter it. This is the number your Z-report reconciles against later.",
      },
      {
        title: "Confirm the branch",
        detail:
          "The shift binds to the active branch (footer selector). Sales post to this branch's stock.",
      },
      {
        title: "Start billing",
        detail:
          "Only one shift can be open at a time per cashier — the POS checks for an active shift before it will bill.",
      },
    ],
    note:
      "The shift-management module must be active. If Open shift is greyed out, that's the module, not a permissions bug.",
  },
  {
    id: "bill",
    title: "Step 2 · Bill a customer",
    body: [
      "Sidebar → POS. The counter is built for speed: scan, pay, print.",
    ],
    steps: [
      {
        title: "Scan or search",
        detail:
          "Scan the barcode or type ≥2 characters of name/SKU. Variants resolve to the exact pack.",
      },
      {
        title: "Adjust the line",
        detail:
          "Quantity, discount and price per line. Line-level discounts keep margin reporting honest — don't discount at the header if you can avoid it.",
      },
      {
        title: "Attach the customer",
        detail:
          "Search or create a customer. Attached customers carry credit limits, loyalty and history; walk-ins still work but lose those benefits.",
      },
      {
        title: "Take the payment",
        detail:
          "Cash, card, transfer or a split across methods. Split payments are recorded per method so the drawer report matches the terminal.",
      },
      {
        title: "Print or share the receipt",
        detail:
          "Thermal print, A4, email or SMS (Text.lk). The invoice number issued here is the one every report and return references.",
      },
    ],
    note:
      "Where a sale comes from matters: counter sales run the POS check, office documents (quotations, orders, invoices) run the B2B check, and marketplace orders arrive tagged with their own source. A POS-only workspace rejects the other channels.",
  },
  {
    id: "holds",
    title: "Step 3 · Holds, splits and edge cases",
    body: ["The three situations every counter meets."],
    table: {
      head: ["Situation", "What to do"],
      rows: [
        [
          "Customer forgets their wallet",
          "Hold the bill, serve the next person, resume the held bill when they return — held bills survive a browser reload",
        ],
        [
          "Pays half cash, half card",
          "Add multiple payments on the sale; each method is recorded separately for the drawer/terminal reconciliation",
        ],
        [
          "Wrong price scanned",
          "Price edits need the price-edit right — cashiers without it can't override. Grant it deliberately, not by default",
        ],
        [
          "Wrong item on the bill",
          "Delete and re-add before payment. After payment, run a sales return instead — history must not be edited",
        ],
        [
          "Internet drops mid-bill",
          "Offline-first: billing continues locally and syncs on reconnect with conflict handling so stock isn't double-counted",
        ],
      ],
    },
  },
  {
    id: "b2b",
    title: "Step 4 · Quotations, orders & invoices (B2B)",
    body: [
      "Away from the counter, the same sales engine handles the paper chase. These documents live under Sales and require the B2B sales module.",
    ],
    list: [
      "Quotation → create under Sales, convert to a sale when the customer accepts (conversion is its own permission).",
      "Sales order → booked commitments that invoice against delivery notes.",
      "Delivery note → proof of dispatch with dispatch, deliver and invoice permission steps.",
      "Invoice → the tax-ready document, downloadable as PDF.",
      "Every conversion keeps one lineage: quotation → order → delivery → invoice, visible from any of them.",
    ],
  },
  {
    id: "return",
    title: "Step 5 · Sales return & exchange",
    body: [
      "Returns go back against the original invoice — never by editing it. Stock returns to the sale's branch automatically and the customer's payment is reversed in the ledger.",
    ],
    steps: [
      {
        title: "Find the invoice",
        detail: "Sales history → open the sale → Return.",
      },
      {
        title: "Pick the lines and quantities",
        detail:
          "Return only what came back. Quantity caps apply — you can't return more than was sold.",
      },
      {
        title: "Choose the settlement",
        detail:
          "Cash refund, credit to customer, or exchange. Exchanges can be recorded as exchange slips when your workspace's exchange policy allows it.",
      },
      {
        title: "Confirm",
        detail:
          "Stock increments at the original branch, a return number is issued, and both documents stay linked for audit.",
      },
    ],
    note:
      "Marketplace returns arrive automatically — refunds synced from your online stores are restock-accounted so units are never double-counted.",
  },
  {
    id: "close",
    title: "Step 6 · Close the shift",
    body: [
      "End of day: close the shift from the POS. Count the drawer, enter the expected vs actual cash, and the close records variances with your remark. The Z-report that follows is the day's truth: sales by method, returns, discounts and the cash difference — reconcile against the float before handing over the drawer.",
    ],
    list: [
      "Print the Z-report and keep it with the physical cash bag.",
      "A variance isn't a crime — an unexplained one is. Note the reason at close.",
      "Shift history stays queryable while open, and the shift list lives in reports afterwards.",
    ],
  },
  {
    id: "trouble",
    title: "Troubleshooting",
    faqs: [
      {
        q: "The POS won't let me bill — 'Access Denied'.",
        a: "You need sale-create rights AND the POS access right, plus the POS module on your plan. If quotations also fail, the B2B module is separate — check both.",
      },
      {
        q: "The printer prints nothing (or the wrong width).",
        a: "Confirm the printer is 80mm/58mm and selected as the browser's default, print a test page from the OS first, then from Report Layout settings. Browser print dialogs need the popup allowed for the CoDesk tab.",
      },
      {
        q: "Stock went negative after an offline rush.",
        a: "It shouldn't — offline sales sync with conflict handling. Check for unreceived transfers (the stock may be sitting at another branch) and review recent adjustments before correcting.",
      },
      {
        q: "I need to reprint yesterday's receipt.",
        a: "Sales history → open the invoice → print/share. The invoice number is permanent; reprints don't create new sales.",
      },
      {
        q: "The shift won't close.",
        a: "Closing a shift needs shift-management rights. If variances block you, your workspace may require a remark — enter one and retry.",
      },
      {
        q: "A marketplace order landed as a POS sale.",
        a: "It didn't — marketplace orders are tagged with their own source. Filter Sales history by source to see them separately from counter sales.",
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
        detail: "Transfers, adjustments and low-stock alerts behind the counter.",
        href: "/tutorials/inventory",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting basics",
        detail: "Where every POS sale posts itself in the ledger.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Tutorial 08",
        title: "HRM & payroll",
        detail: "Shifts, attendance and payslips for the team on the floor.",
        href: "/tutorials/hrm",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Printer, scanner, offline and receipt issues with fixes.",
        href: "/help",
      },
    ],
  },
];

export default function SalesPosTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 03 · Sales"
        title="Sell at the POS"
        metaLabel="Shift → bill → split payments → B2B documents → returns → Z-report"
        intro="Open the drawer and trade: barcode billing at counter speed, holds and split payments for the awkward cases, B2B documents for the office, and returns that keep stock and history intact."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Inventory", href: "/tutorials/inventory" },
        ]}
        sections={sections}
        contactTitle="Training a new cashier?"
        contactBody={
          <>
            This page doubles as a counter-training handout — print it, or ask
            us for a live session at{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
          </>
        }
      />
    </>
  );
}
