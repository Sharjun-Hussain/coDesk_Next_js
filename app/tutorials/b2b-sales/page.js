import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · B2B sales lineage — quotation to payment",
  description:
    "Run the document chain in CoDesk: quotation → sales order → delivery note → invoice → payment, what each conversion posts to stock and accounting, who can convert what, and the PDFs that travel with each step.",
  alternates: { canonical: "/tutorials/b2b-sales" },
};

const sections = [
  {
    id: "lineage",
    title: "The chain",
    body: [
      "B2B sales are documents that convert into each other. Each step has one job — and each conversion is where stock or money moves. Learn the chain and the accounting explains itself.",
    ],
    table: {
      head: ["Document", "Job", "What it does when created"],
      rows: [
        ["Quotation", "A priced offer to the customer", "Nothing — it's a draft, no stock, no money"],
        ["Sales order", "The accepted commitment", "Still nothing physical — it locks what was agreed"],
        ["Delivery note", "Goods leaving the building", "Stock out + COGS posted on dispatch"],
        ["Invoice", "The demand for payment", "Revenue + accounts receivable posted"],
        ["Payment", "Money arriving", "Cash/bank up, receivable down (allocated)"],
      ],
    },
    note: "The ordering is not optional: invoice a delivery note, not a quotation — revenue posts when goods are dispatched, not when you make an offer. CoDesk's conversion buttons enforce the sequence.",
  },
  {
    id: "convert",
    title: "Step 1 · Convert along the chain",
    body: ["Each arrow is a button on the source document — never a re-typed copy."],
    steps: [
      {
        title: "Quotation → Sales order",
        detail:
          "From the quotation: convert. Line items, prices and the customer carry over exactly — nothing is re-keyed, so nothing drifts.",
      },
      {
        title: "Sales order → Delivery note",
        detail:
          "Create the delivery note against the order: quantities actually shipped (partial shipments allowed — ship what you have, the rest stays on the order).",
      },
      {
        title: "Delivery note (or order) → Invoice",
        detail:
          "Invoice from the document whose goods have shipped. Revenue and receivable post at this moment, through the order-to-cash flow.",
      },
      {
        title: "Invoice → Payment",
        detail:
          "Record the customer's payment against the invoice (or leave it unallocated for later — see Payments, bills & aging).",
      },
    ],
    list: [
      "A faster path exists for simple deals: quotation → convert straight to invoice. Use it when nothing ships before billing (services, deposits).",
      "Every step keeps a reference to its parent — open any document and walk back up the chain to the quotation it came from.",
      "Each conversion has its own permission: conversion rights are separate from creation rights, so a junior salesperson can draft quotes but only a manager converts.",
    ],
  },
  {
    id: "channels",
    title: "Channels: POS vs B2B vs e-commerce",
    body: [
      "One sales engine, three capability channels. Where a sale starts decides what it can do:",
    ],
    table: {
      head: ["Channel", "Sources", "Typical features"],
      rows: [
        ["b2b", "quotation, sales_order, delivery_note, invoice", "The full document chain, terms, receivables"],
        ["pos", "pos", "Shifts, tenders, receipts, holds — the counter"],
        ["ecommerce", "shopify, woocommerce, daraz, custom e-commerce", "Channel order IDs, online payments, returns from the channel"],
      ],
    },
    list: [
      "The same customer, product and stock serve all three — no separate catalogues.",
      "A quotation is a draft Sale with source 'quotation'; converting it changes what the document is allowed to become, not the underlying record.",
      "Cross-channel returns are normal (bought online, returned in store) — handled through the returns workflow.",
    ],
  },
  {
    id: "pdfs",
    title: "Step 2 · The documents customers see",
    body: [
      "Each step can produce a printed/PDF document on your A4 template — the same four styles as receipts (professional, basic, modern, classic). What matters for B2B:",
    ],
    list: [
      "Quotation PDF: your offer, valid per your terms — the document customers approve.",
      "Delivery note PDF: proof of dispatch — what left, in what quantity, signed at the door.",
      "Tax invoice PDF: the legally filed document — tax breakdown, document numbers, both parties' details. Never renumber or edit after issue; corrections are credit notes, not edits.",
      "Document numbering follows your voucher settings (prefixes, auto-numbering) — configure once in accounting settings.",
    ],
    note: "Print documents from their own screens, not from screenshots of the UI — the templates carry the required legal fields the app screens don't.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Can I convert a quotation directly to an invoice?",
        a: "Yes — for anything that doesn't physically ship first. For goods, go through the delivery note so stock and COGS post at dispatch, not at quote acceptance.",
      },
      {
        q: "The customer only takes half the order.",
        a: "Partially fulfill: create the delivery note for the shipped quantity. The order keeps tracking what's outstanding.",
      },
      {
        q: "Where do I see everything for one customer?",
        a: "The customer's ledger: every quotation, order, delivery, invoice and payment with running balance (Accounting → Customer ledgers).",
      },
      {
        q: "Which permissions do I need?",
        a: "Sale rights to create the documents, conversion rights to advance them, finance rights to invoice and record payments — split deliberately so drafting and committing are different jobs.",
      },
      {
        q: "Does the POS share this chain?",
        a: "The POS is the instant version: one document, paid immediately, no chain. Everything downstream (stock, COGS, revenue, receipts) is identical.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail: "The counter-side of the same sales engine.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial E3",
        title: "Payments, bills & aging",
        detail: "Allocating the payment at the end of the chain.",
        href: "/tutorials/payments-aging",
      },
      {
        tag: "Tutorial 05",
        title: "Roles & permissions",
        detail: "Conversion rights vs creation rights.",
        href: "/tutorials/permissions",
      },
      {
        tag: "Tutorial B4",
        title: "Receipts & invoice templates",
        detail: "The A4 documents this chain prints on.",
        href: "/tutorials/receipts",
      },
    ],
  },
];

export default function B2bSalesTutorial() {
  return (
    <TutorialPage
      slug="b2b-sales"
      name="B2B sales lineage"
      eyebrow="Tutorials · B6 · Sales & POS"
      title="B2B sales lineage: quotation to payment"
      metaLabel="Quote → order → dispatch → invoice → money"
      intro="The document chain that carries a B2B deal from offer to bank: which conversions exist, what each one posts to stock and receivables (and what deliberately posts nothing), how channels split the same sales engine, and the PDFs customers approve, sign and file."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Payments & tenders", href: "/tutorials/payments-offline" },
      ]}
      sections={sections}
        contactTitle="Standardising your quote-to-invoice flow?"
      contactBody={
        <>
          We map your document flow onto the chain during onboarding — email{" "}
          <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
