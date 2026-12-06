import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorials",
  description:
    "Every CoDesk workflow, organized in 7 tracks: catalogue, sales & POS, purchasing & inventory, manufacturing, accounting, people & access, and growth & data. Guided in-app walkthroughs — screenshots and video coming per tutorial.",
  alternates: { canonical: "/tutorials" },
};


const soon = (title, detail) => ({ tag: "Coming soon", title, detail });

const sections = [
  {
    id: "start",
    title: "Start here",
    body: [
      "Every CoDesk workflow, written as a walkthrough of the actual screens — the same sequence our onboarding team runs with you. 31 tutorials across 7 tracks; published ones are linked, the rest are on the way (tagged Coming soon).",
      "Tutorials assume a fresh workspace with at least one branch and one administrator account. Mid-migration? Do the Migration Guide first so your opening balances are in place.",
    ],
    items: [
      {
        tag: "Tutorial 01",
        title: "Create a product",
        detail:
          "Categories, brands, units, SKUs, barcodes, pricing, variants, opening stock and CSV import — the full catalogue workflow.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail:
          "Shifts, barcode billing, split payments, holds, quotations, invoices, sales returns and exchange slips.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Hardware",
        title: "Hardware & multiple printers",
        detail:
          "QZ Tray, 80mm/58mm thermal printers (Xprinter, SAM4S), KOT routing, barcode scanners and cash drawers.",
        href: "/tutorials/hardware-printers",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting basics",
        detail:
          "How every transaction posts itself, manual journals, expenses, cheques, VAT and month-end reports.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail:
          "Bring products, stock and opening balances over before you start.",
        href: "/migration",
      },
    ],
  },
  {
    id: "track-a",
    title: "Track A · Catalogue & products",
    body: [
      "Build the structure first, then the products, then the pricing. Six tutorials covering everything a catalogue needs before the first sale.",
    ],
    items: [
      {
        tag: "A1 · Published",
        title: "Create a product",
        detail:
          "The product form end to end: variants, pricing, opening stock, barcodes and import.",
        href: "/tutorials/create-product",
      },
      {
        tag: "A2 · Published",
        title: "Product masters: categories, brands, units & attributes",
        detail:
          "The six masters behind every product — main/sub categories, brands, units vs measurement units, containers, attributes — and the order to create them.",
        href: "/tutorials/masters",
      },
      soon(
        "Pricing & price revisions",
        "Cost, selling and wholesale prices with audit-safe history and POS pricing modes.",
      ),
      soon(
        "Barcodes & labels",
        "Barcode settings, label designer, scanner setup and barcode lookup at the POS.",
      ),
      soon(
        "Serials, IMEI & warranty",
        "Serial tracking rules, warranty types and claim handling.",
      ),
      {
        tag: "A6 · Published",
        title: "Batch & expiry management (FEFO)",
        detail:
          "Capture at GRN, first-expiry-first-out selling, the daily watcher's four states (normal → warning → critical → expired) and what to do with expired stock.",
        href: "/tutorials/batch-expiry",
      },
    ],
  },
  {
    id: "track-b",
    title: "Track B · Sales & POS",
    body: [
      "The biggest track: the counter flow, the five layouts, money in, documents out, and the restaurant loop.",
    ],
    items: [
      {
        tag: "B1 · Published",
        title: "Sell at the POS",
        detail:
          "Shifts, barcode billing, split payments, holds, quotations, invoices, returns and exchange slips.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "B2 · Published",
        title: "POS layouts & terminal setup",
        detail:
          "Modern Desktop, Classic Industrial, Retail, Odoo and Shopify styles — plus restaurant/manufacturing pages, cart columns, touch UI and hardware tabs.",
        href: "/tutorials/pos-layouts",
      },
      soon(
        "Payments, tenders & offline mode",
        "Eight tender methods, split payments, the offline queue and how sync settles.",
      ),
      soon(
        "Receipts & invoice templates",
        "Thermal 58/80mm receipts and A4 invoice templates (professional/basic/modern/classic).",
      ),
      soon(
        "Promotions, coupons & loyalty",
        "Promotion types and scopes, coupon limits, loyalty earn and redeem.",
      ),
      soon(
        "B2B sales lineage",
        "Quotation → sales order → delivery note → invoice → payment, with PDFs at each step.",
      ),
      soon(
        "Returns, exchanges & exchange slips",
        "Sales returns, exchange slip policy and expiry, settlement options.",
      ),
      {
        tag: "B8 · Published",
        title: "Dining, KOT & kitchen display",
        detail:
          "Areas and tables, sending kitchen order tickets, the pending → preparing → ready → served flow on the KDS, waiter app and table settlement.",
        href: "/tutorials/kot-dining",
      },
    ],
  },
  {
    id: "track-c",
    title: "Track C · Purchasing & inventory",
    body: ["Buy it, receive it, move it, count it."],
    items: [
      {
        tag: "C1 · Published",
        title: "Purchases, GRN & purchase returns",
        detail:
          "Supplier master → purchase order → goods received note → paying the supplier → returning damaged goods with credit.",
        href: "/tutorials/purchases",
      },
      {
        tag: "C2 · Published",
        title: "Inventory: transfers & adjustments",
        detail:
          "Branch transfers, stock adjustments, batch/expiry metadata, low-stock thresholds and reorder alerts.",
        href: "/tutorials/inventory",
      },
      soon(
        "Stock alerts & inventory reports",
        "Low-stock watcher, insights, valuation, movement matrix and reorder → draft PO.",
      ),
    ],
  },
  {
    id: "track-d",
    title: "Track D · Manufacturing",
    body: ["Plan the recipe, run the batch, account for what was lost."],
    items: [
      {
        tag: "D1 · Published",
        title: "Recipes (BOM) setup",
        detail:
          "Finished good → raw materials, quantities, units, waste percentage and how the cost roll-up is calculated.",
        href: "/tutorials/recipes",
      },
      {
        tag: "D2 · Published",
        title: "Production orders: plan, complete & cost a run",
        detail:
          "Plan against a recipe, complete with FIFO raw-material deduction, finished-good batch costing, wastage recording and the manufacturing reports.",
        href: "/tutorials/production-orders",
      },
      soon(
        "Wastage & production reports",
        "Recording loss with reasons, manufacturing summary, raw-material usage and distribution reports.",
      ),
    ],
  },
  {
    id: "track-e",
    title: "Track E · Accounting",
    body: [
      "Set the chart, book the entries, chase the money, close the period.",
    ],
    items: [
      {
        tag: "E1 · Published",
        title: "Accounting: journals & close",
        detail:
          "How every transaction posts itself, manual journals, period lock, fiscal year close and the core reports.",
        href: "/tutorials/accounting",
      },
      {
        tag: "E2 · Published",
        title: "Chart of accounts & accounting settings",
        detail:
          "Ensure the chart, map the seven account roles, fiscal year presets (31 Mar / 31 Dec / 30 Jun / 30 Sep), quarters, strict lock and voucher rules.",
        href: "/tutorials/chart-of-accounts",
      },
      {
        tag: "E3 · Published",
        title: "Payments, bills & aging (AR/AP)",
        detail:
          "Record and allocate payments, reverse mistakes safely, read party statements, and work the five aging buckets across AR, AP and distributors.",
        href: "/tutorials/payments-aging",
      },
      soon(
        "Expenses & cheques",
        "Expense claims and the cheque lifecycle: issue, clear, bounce, void.",
      ),
      soon(
        "Financial reports & auto-posting map",
        "Trial balance, P&L, balance sheet, ledger, parity — plus which business event posts what.",
      ),
    ],
  },
  {
    id: "track-f",
    title: "Track F · People & access",
    body: ["Who can do what, and how the team is managed."],
    items: [
      {
        tag: "F1 · Published",
        title: "Roles & permissions",
        detail:
          "How permission keys work, the fallback rules, module gates, branch scoping and how to build a least-privilege role.",
        href: "/tutorials/permissions",
      },
      {
        tag: "F2 · Published",
        title: "HRM & payroll",
        detail:
          "Employees, attendance, shifts, leave, salary runs and EPF/ETF-ready payslips.",
        href: "/tutorials/hrm",
      },
    ],
  },
  {
    id: "track-g",
    title: "Track G · Growth & data",
    body: ["Sell more, connect more, move in."],
    items: [
      {
        tag: "G1 · Published",
        title: "CRM: leads to won deals",
        detail:
          "Leads, pipelines, quotations, automations and outbound webhooks that push events to your systems.",
        href: "/tutorials/crm",
      },
      soon(
        "Apps & integrations setup",
        "Install and configure Shopify, WooCommerce, Daraz, WhatsApp and more from inside the app.",
      ),
      {
        tag: "G3 · Published",
        title: "Migration guide",
        detail:
          "Templates & mapping, validation, opening balances, cutover checklist and your first week.",
        href: "/migration",
      },
    ],
  },
  {
    id: "help",
    title: "While you work",
    body: [
      "Tutorials cover how to do the work. When something looks wrong, or you need the exact field or permission key, these are the reference pages.",
    ],
    items: [
      {
        tag: "Troubleshooting",
        title: "Help Centre",
        detail:
          "Common user issues with fixes: wrong stock, blocked actions, printer problems, sync delays.",
        href: "/help",
      },
      {
        tag: "Reference",
        title: "Documentation",
        detail:
          "API reference, permission keys and settings — the field-by-field side of the product.",
        href: "/docs",
      },
      {
        tag: "Developers",
        title: "Webhook documentation",
        detail:
          "Push tutorial outcomes (leads, deals, quotes) to your own systems.",
        href: "/docs/webhooks",
      },
      {
        tag: "Integrations",
        title: "Apps documentation",
        detail:
          "Connect Shopify, WooCommerce, Daraz, WhatsApp and more.",
        href: "/docs/apps",
      },
    ],
  },
];

export default function TutorialsPage() {
  return (
    <>
            <TutorialPage name="Tutorials"
        eyebrow="Resources · Learn"
        title="Tutorials"
        metaLabel="31 walkthroughs · 7 tracks · In-app, step by step"
        intro="Every CoDesk workflow as a guided walkthrough of the real screens — catalogue, sales & POS, purchasing, manufacturing, accounting, people and growth. Published tutorials are linked; the rest are coming soon, in order."
        heroActions={[
          { label: "Start with products", href: "/tutorials/create-product", primary: true },
          { label: "Help Centre", href: "/help" },
          { label: "Migration guide", href: "/migration" },
        ]}
        sections={sections}
        contactTitle="Want this done with you?"
        contactBody={
          <>
            Our onboarding team walks Colombo businesses through every tutorial
            live — email{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a> to book
            a session.
          </>
        }
      />
    </>
  );
}
