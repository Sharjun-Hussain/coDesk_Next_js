import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorials",
  description:
    "Every CoDesk workflow, organized in 7 tracks: catalogue, sales & POS, purchasing & inventory, manufacturing, accounting, people & access, and growth & data. 31 guided in-app walkthroughs.",
  alternates: { canonical: "/tutorials" },
};

const sections = [
  {
    id: "start",
    title: "Start here",
    body: [
      "Every CoDesk workflow, written as a walkthrough of the actual screens — the same sequence our onboarding team runs with you. 31 walkthroughs across 7 tracks, all published.",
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
      "Build the structure first, then the products, then the pricing.",
    ],
    items: [
      {
        tag: "A1",
        title: "Create a product",
        detail:
          "The product form end to end: variants, pricing, opening stock, barcodes and import.",
        href: "/tutorials/create-product",
      },
      {
        tag: "A2",
        title: "Product masters: categories, brands, units & attributes",
        detail:
          "The six masters behind every product — main/sub categories, brands, units vs measurement units, containers, attributes — and the order to create them.",
        href: "/tutorials/masters",
      },
      {
        tag: "A3",
        title: "Pricing & price revisions",
        detail:
          "Cost, retail and wholesale prices with the audited revision flow, plus wholesale mode and batch pricing at the POS.",
        href: "/tutorials/pricing",
      },
      {
        tag: "A4",
        title: "Barcodes & labels",
        detail:
          "Unique codes per variant, the label designer (sizes, fields, printed history), scanner setup and scan-to-bill.",
        href: "/tutorials/barcodes",
      },
      {
        tag: "A5",
        title: "Serials, IMEI & warranty",
        detail:
          "Unit identity: serial capture at GRN, lock-protected claims at the POS, warranty types and stamping chain, after-sales lookup.",
        href: "/tutorials/serials-warranty",
      },
      {
        tag: "A6",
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
        tag: "B1",
        title: "Sell at the POS",
        detail:
          "Shifts, barcode billing, split payments, holds, quotations, invoices, returns and exchange slips.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "B2",
        title: "POS layouts & terminal setup",
        detail:
          "Modern Desktop, Classic Industrial, Retail, Odoo and Shopify styles — plus restaurant/manufacturing pages, cart columns, touch UI and hardware tabs.",
        href: "/tutorials/pos-layouts",
      },
      {
        tag: "B3",
        title: "Payments, tenders & offline mode",
        detail:
          "Seven tender methods, split bills, credit and exchange-slip tenders, and the offline queue that syncs every sale exactly once.",
        href: "/tutorials/payments-offline",
      },
      {
        tag: "B4",
        title: "Receipts & invoice templates",
        detail:
          "Thermal receipt styles (58mm, raw ESC/POS 80/58) and the four A4 invoice templates — with the test-print routine.",
        href: "/tutorials/receipts",
      },
      {
        tag: "B5",
        title: "Promotions, coupons & loyalty",
        detail:
          "Seven promotion types, targeting by scope/schedule/channel, coupons with usage guards, and loyalty points that return honestly.",
        href: "/tutorials/promotions",
      },
      {
        tag: "B6",
        title: "B2B sales lineage",
        detail:
          "Quotation → sales order → delivery note → invoice → payment, what each conversion posts, and the PDFs along the way.",
        href: "/tutorials/b2b-sales",
      },
      {
        tag: "B7",
        title: "Returns, exchanges & exchange slips",
        detail:
          "Returns that restore stock and reverse revenue, slips within the policy window, and the exchange counter settings.",
        href: "/tutorials/returns-exchanges",
      },
      {
        tag: "B8",
        title: "Dining, KOT & kitchen display",
        detail:
          "Areas and tables, sending kitchen order tickets, the pending → preparing → ready → served flow on the KDS, waiter app and table settlement.",
        href: "/tutorials/kot-dining",
      },
      {
        tag: "B9",
        title: "Hardware & printers setup",
        detail:
          "QZ Tray for silent thermal printing, printer selection and test prints, cash-drawer kick, scanners, serial scales and the VFD customer display.",
        href: "/tutorials/hardware-printers",
      },
    ],
  },
  {
    id: "track-c",
    title: "Track C · Purchasing & inventory",
    body: ["Buy it, receive it, move it, count it."],
    items: [
      {
        tag: "C1",
        title: "Purchases, GRN & purchase returns",
        detail:
          "Supplier master → purchase order → goods received note → paying the supplier → returning damaged goods with credit.",
        href: "/tutorials/purchases",
      },
      {
        tag: "C2",
        title: "Inventory: transfers & adjustments",
        detail:
          "Branch transfers, stock adjustments, batch/expiry metadata, low-stock thresholds and reorder alerts.",
        href: "/tutorials/inventory",
      },
      {
        tag: "C3",
        title: "Stock alerts & inventory reports",
        detail:
          "Per-variant and global thresholds, the daily 08:30 low-stock digest, and the seven inventory reports with a weekly rhythm.",
        href: "/tutorials/stock-alerts",
      },
    ],
  },
  {
    id: "track-d",
    title: "Track D · Manufacturing",
    body: ["Plan the recipe, run the batch, account for what was lost."],
    items: [
      {
        tag: "D1",
        title: "Recipes (BOM) setup",
        detail:
          "Finished good → raw materials, quantities, units, waste percentage and how the cost roll-up is calculated.",
        href: "/tutorials/recipes",
      },
      {
        tag: "D2",
        title: "Production orders: plan, complete & cost a run",
        detail:
          "Plan against a recipe, complete with FIFO raw-material deduction, finished-good batch costing, wastage recording and the manufacturing reports.",
        href: "/tutorials/production-orders",
      },
      {
        tag: "D3",
        title: "Wastage & production reports",
        detail:
          "Record loss with a mandatory reason (FIFO deduct, three types), reconcile it against recipes, and read the manufacturing reports.",
        href: "/tutorials/wastage-reports",
      },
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
        tag: "E1",
        title: "Accounting: journals & close",
        detail:
          "How every transaction posts itself, manual journals, period lock, fiscal year close and the core reports.",
        href: "/tutorials/accounting",
      },
      {
        tag: "E2",
        title: "Chart of accounts & accounting settings",
        detail:
          "Ensure the chart, map the seven account roles, fiscal year presets (31 Mar / 31 Dec / 30 Jun / 30 Sep), quarters, strict lock and voucher rules.",
        href: "/tutorials/chart-of-accounts",
      },
      {
        tag: "E3",
        title: "Payments, bills & aging (AR/AP)",
        detail:
          "Record and allocate payments, reverse mistakes safely, read party statements, and work the five aging buckets across AR, AP and distributors.",
        href: "/tutorials/payments-aging",
      },
      {
        tag: "E4",
        title: "Expenses & cheques",
        detail:
          "Expense categories and claims with receipt attachments, plus the cheque lifecycle — pending, cleared, bounced, cancelled — and what each transition posts.",
        href: "/tutorials/expenses-cheques",
      },
      {
        tag: "E5",
        title: "Financial reports & auto-posting map",
        detail:
          "Trial balance, P&L, balance sheet, ledger and parity check — plus the map of which business event posts what, and why it never posts twice.",
        href: "/tutorials/financial-reports",
      },
    ],
  },
  {
    id: "track-f",
    title: "Track F · People & access",
    body: ["Who can do what, and how the team is managed."],
    items: [
      {
        tag: "F1",
        title: "Roles & permissions",
        detail:
          "How permission keys work, the fallback rules, module gates, branch scoping and how to build a least-privilege role.",
        href: "/tutorials/permissions",
      },
      {
        tag: "F2",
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
        tag: "G1",
        title: "CRM: leads to won deals",
        detail:
          "Leads, pipelines, quotations, automations and outbound webhooks that push events to your systems.",
        href: "/tutorials/crm",
      },
      {
        tag: "G2",
        title: "Apps & integrations setup",
        detail:
          "Toggle capabilities in the module catalog and connect Shopify, WooCommerce, Daraz and custom e-commerce — one shared stock across all channels.",
        href: "/tutorials/apps",
      },
      {
        tag: "G3",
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
    <TutorialPage
      name="Tutorials"
      eyebrow="Resources · Learn"
      title="Tutorials"
      metaLabel="31 walkthroughs · 7 tracks · In-app, step by step"
      intro="Every CoDesk workflow as a guided walkthrough of the real screens — catalogue, sales & POS, purchasing, manufacturing, accounting, people and growth. All 31 published; pick your track."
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
  );
}
