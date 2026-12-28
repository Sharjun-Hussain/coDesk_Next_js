import ProductPage from "@/components/ProductPage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "POS System & Billing Software Sri Lanka",
  description:
    "Bill faster with CoDesk POS: barcode billing, split payments, offline mode, returns, receipts and live stock for shops, restaurants and wholesalers.",
  path: "/core/sales",
});

const stories = [
  {
    scene: "offline",
    tone: "dark",
    title: "Internet down? Keep billing.",
    body: "On plans with offline billing, every bill is saved and sent when you are back.",
  },
  {
    scene: "split",
    tone: "yellow",
    title: "One bill, any way to pay.",
    body: "Cash, card, QR, wallet, cheque or credit.",
  },
  {
    scene: "chain",
    tone: "soft",
    title: "Quote to payment, typed once.",
    body: "The same items and prices follow the order all the way.",
  },
];

const sections = [
  {
    id: "overview",
    title: "One sales engine, every way you sell",
    body: [
      "CoDesk Sales covers the whole path of a sale - from the barcode you scan at the counter to the invoice your accountant files. The counter, the restaurant floor, the van and the online store all run on the same products, stock and prices. No syncing, no double entry, no “which number is right?”.",
    ],
    grid: [
      {
        title: "POS that fits your shop",
        detail:
          "Five visual layouts - Modern Desktop, Classic Industrial, Retail, Odoo and Shopify styles - plus purpose-built restaurant and manufacturing pages driven by your business type.",
      },
      {
        title: "Seven tenders, split bills",
        detail:
          "Cash, card, online transfer, web order, QR, digital wallet and cheque - plus credit-to-account and the exchange-slip tender, all splittable across one sale.",
      },
      {
        title: "Billing through an outage",
        detail:
          "The offline queue records every sale with a client reference and replays it on reconnect - a sale can never sync twice, so revenue and stock stay honest.",
      },
      {
        title: "Inventory that moves with the sale",
        detail:
          "Every bill deducts FIFO (or first-expiry-first-out for batch goods), with branch transfers, low-stock thresholds and a daily 08:30 digest.",
      },
      {
        title: "B2B: quote to payment",
        detail:
          "Quotation → sales order → delivery note → invoice → payment, each conversion posting exactly what it should - revenue when goods dispatch, nothing when you make an offer.",
      },
      {
        title: "Returns, exchanges & receipts",
        detail:
          "Returns restore stock and reverse revenue (loyalty points handed back automatically); exchange slips hold credit inside your policy window; receipts print on thermal or A4 templates.",
      },
    ],
  },
  {
    id: "counter",
    title: "The counter loop",
    body: [
      "A shift, a scanner and a printer - that's the whole setup. The loop your cashiers learn in ten minutes:",
    ],
    steps: [
      {
        title: "Open the shift",
        detail:
          "Declare the opening float, confirm the branch, start billing. Shift totals per tender reconcile against the drawer at close - no shift, no sale.",
      },
      {
        title: "Scan or search",
        detail:
          "Barcode lands the exact variant in the cart with its price. Adjust quantity, apply a line discount or a matching promotion, attach the customer for loyalty.",
      },
      {
        title: "Take the payment",
        detail:
          "One tender or several - part cash, part card. Credit posts to the customer's account when they settle later; the exchange-slip tender redeems a slip's held value.",
      },
      {
        title: "Print or share",
        detail:
          "Thermal receipt (58mm or 80mm raw ESC/POS) or A4 invoice on your chosen template - printed silently through QZ Tray, no browser dialogs.",
      },
      {
        title: "Close the shift",
        detail:
          "Count the drawer, review the tenders, close. The shift report becomes the night's reconciliation document.",
      },
    ],
    note: "Holds, partial quantities and mixed tenders are all native - nothing about an awkward sale needs a workaround or a second system.",
  },
  {
    id: "channels",
    title: "Three channels, one truth",
    body: [
      "Where a sale starts decides what it can do - but the customer, product and stock behind it are always the same record.",
    ],
    table: {
      head: ["Channel", "Sources", "What it adds"],
      rows: [
        [
          "POS",
          "Counter, restaurant floor, warehouse",
          "Shifts, tenders, receipts, holds, offline queue, KOT & table settlement",
        ],
        [
          "B2B",
          "Quotation, sales order, delivery note, invoice",
          "Document chain, terms, partial fulfilment, receivables and aging",
        ],
        [
          "E-commerce",
          "Shopify, WooCommerce, Daraz, custom store",
          "Channel order IDs, online payments, returns from the channel, shared stock",
        ],
        [
          "Field / DMS",
          "CoDesk Sales & CoDesk DMS Android apps",
          "Route orders, van stock, credit ledgers, proof of delivery",
        ],
      ],
    },
    list: [
      "Cross-channel returns are normal - bought online, returned in store - and run through the same returns workflow.",
      "Channel sales arrive with their own tender rules: an e-commerce order settles online, a counter sale settles at the till.",
      "One unit sold online is one unit less at the POS: every channel draws from the same branch stock.",
    ],
  },
  {
    id: "rough",
    title: "Built for real counters",
    body: [
      "Retail conditions aren't kind: outages, rushed cashiers, duplicate taps, wrong paper widths. CoDesk is built so the common failures can't happen:",
    ],
    list: [
      "Offline sales carry a client reference - a replayed sync is accepted, never re-created (no double revenue, no double stock deduction).",
      "A cleared cheque is permanent, a posted journal is reversed rather than edited, and a reprint never creates a new sale.",
      "Serial-tracked units are claimed under lock - two terminals can't sell the same IMEI at the same moment.",
      "Price changes go through an audited revision, so “why did this sell at 1,490 last Tuesday” always has an answer.",
      "Permissions gate every move: who can sell, discount, return, convert documents or close a shift is a role you define.",
    ],
    note: "Offline POS is a plan feature - Essential stays online-only. Everything else above ships with the Sales module on every plan that includes it.",
  },
];

const faqs = [
  {
    q: "Do I need a separate system for my online store?",
    a: "No - Shopify, WooCommerce, Daraz and custom e-commerce connect through Integrations, and their orders land in the same sales history, stock and accounting as the counter.",
  },
  {
    q: "What happens if the internet drops mid-shift?",
    a: "Billing continues on the offline queue with a unique reference per sale. When the connection returns, the queue replays each sale exactly once and the offline monitor shows what synced.",
  },
  {
    q: "Can one bill be paid with two methods?",
    a: "Yes - the tender dialog accepts multiple payment lines against one sale (part cash, part card is the classic split), and every line is listed on the sale afterwards.",
  },
  {
    q: "Which permissions do cashiers need?",
    a: "Sale create + POS access is enough to bill. Discounts, returns, document conversions and shift closing are separate rights - split them so a cashier can't discount their own till.",
  },
  {
    q: "Does the POS work for restaurants?",
    a: "Yes - with the restaurant business type, the POS switches to the dining page with areas, tables, kitchen order tickets and the KDS flow (pending → preparing → ready → served).",
  },
];

const related = [
  {
    title: "Sell at the POS",
    href: "/tutorials/sales-pos",
  },
  {
    title: "Payments & offline mode",
    href: "/tutorials/payments-offline",
  },
  {
    title: "B2B sales lineage",
    href: "/tutorials/b2b-sales",
  },
  {
    title: "Inventory control",
    href: "/tutorials/inventory",
  },
];

export default function SalesCorePage() {
  return (
    <ProductPage
      slug="sales"
      name="Sales & POS"
      title="Every sale. Every channel. One truth."
      intro="Counter, online, van and wholesale. All in one place."
      heroScene="channels"
      stories={stories}
      shot={{
        name: "pos",
        title: "The real till",
        label: "CoDesk · Point of sale",
        alt: "CoDesk point of sale with a product grid, a five-item cart and the Pay Now button",
      }}
      sections={sections}
      faqs={faqs}
      related={related}
      contactTitle="See the counter running on your stock?"
      contactBody={
        <>
          We run a 20-minute walkthrough on your own catalogue, branches and
          tenders - no slides. Email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or book the demo.
        </>
      }
    />
  );
}
