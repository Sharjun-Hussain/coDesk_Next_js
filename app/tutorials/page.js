import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorials",
  description:
    "Step-by-step CoDesk tutorials: create products, run purchases and purchase returns, bill at the POS, transfer stock, configure roles and permissions, post accounting entries and set up automations.",
  alternates: { canonical: "/tutorials" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tutorials",
      item: `${SITE.url}/tutorials`,
    },
  ],
};

const sections = [
  {
    id: "start",
    title: "Start here",
    body: [
      "Each tutorial is a complete walkthrough of one real workflow — the same steps our onboarding team runs with you, written for the person who has to do the task.",
      "Tutorials assume a fresh workspace with at least one branch and one administrator account. If you are mid-migration, do the Migration Guide first so your opening balances are in place.",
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
        tag: "Tutorial 02",
        title: "Purchases, GRN & purchase returns",
        detail:
          "Supplier master → purchase order → goods received note → paying the supplier → returning damaged goods with credit.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail:
          "Shifts, barcode billing, split payments, holds, quotations, invoices, sales returns and exchange slips.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial 04",
        title: "Inventory: transfers & adjustments",
        detail:
          "Branch transfers, stock adjustments, batch/expiry metadata, low-stock thresholds and reorder alerts.",
        href: "/tutorials/inventory",
      },
      {
        tag: "Tutorial 05",
        title: "Roles & permissions",
        detail:
          "How permission keys work, the fallback rules, module gates, branch scoping and how to build a least-privilege role.",
        href: "/tutorials/permissions",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting basics",
        detail:
          "How every transaction posts itself, manual journals, expenses, cheques, VAT and month-end reports.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Tutorial 07",
        title: "CRM: leads to won deals",
        detail:
          "Leads, pipelines, quotations, automations and outbound webhooks that push events to your systems.",
        href: "/tutorials/crm",
      },
      {
        tag: "Tutorial 08",
        title: "HRM & payroll",
        detail:
          "Employees, attendance, shifts, leave, salary runs and EPF/ETF-ready payslips.",
        href: "/tutorials/hrm",
      },
    ],
  },
  {
    id: "order",
    title: "Recommended order",
    body: [
      "Following this sequence keeps every tutorial's prerequisites satisfied.",
    ],
    steps: [
      {
        title: "Set the workspace",
        detail:
          "Company details, branch, tax/VAT settings and currency — done once during onboarding (see the Migration Guide).",
      },
      {
        title: "Build the catalogue",
        detail:
          "Tutorial 01 — categories, brands, units, then products with opening stock.",
      },
      {
        title: "Add suppliers and buy stock",
        detail:
          "Tutorial 02 — supplier master, purchase order, GRN, then a purchase return to see the credit flow.",
      },
      {
        title: "Start selling",
        detail:
          "Tutorial 03 — open a shift, bill at the POS, then run a sales return against the invoice.",
      },
      {
        title: "Control who can do what",
        detail:
          "Tutorial 05 — create a cashier role (POS-only), a storekeeper role (inventory-only) and an accountant role.",
      },
      {
        title: "Close the loop",
        detail:
          "Tutorials 04, 06, 07 and 08 — inventory control, accounting reports, CRM pipeline and payroll.",
      },
    ],
  },
  {
    id: "help",
    title: "While you work",
    body: [
      "Every tutorial links back to the reference material when you need the exact permission key or a fix for something that went wrong.",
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
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail:
          "Bring products, stock and opening balances over before you start.",
        href: "/migration",
      },
    ],
  },
];

export default function TutorialsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Learn"
        title="Tutorials"
        metaLabel="8 guided walkthroughs · Real workflows, step by step"
        intro="How to actually do the work in CoDesk — from creating your first product to running a purchase return, closing a shift and building a least-privilege role."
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
