import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Receipts & invoice templates",
  description:
    "Design and print CoDesk documents: thermal receipt templates (58mm, raw ESC/POS 80/58) and A4 invoice templates (professional, basic, modern, classic), which printer tab each setting lives in, and how to test before go-live.",
  alternates: { canonical: "/tutorials/receipts" },
};

const sections = [
  {
    id: "model",
    title: "What a template actually controls",
    body: [
      "A template decides what a printed document LOOKS like — header, logo, layout, paper size. It never changes the numbers: totals, tax and payment lines come from the sale itself. Pick the wrong template and your receipt is ugly; your books are fine.",
    ],
    table: {
      head: ["Document", "Template family", "Where it's set"],
      rows: [
        ["Counter receipt (thermal)", "thermal_58, raw_escpos_80, raw_escpos_58", "Settings → POS → Hardware control"],
        ["Invoice to print as A4", "a4_professional, a4_basic, a4_modern, a4_classic", "Invoice/receipt settings"],
        ["Preview in history", "Follows the same template", "Sales history → print/preview"],
      ],
    },
    note: "The seven templates above are plan-gated as advanced templates. If only basic ones appear, that's entitlement — not a bug.",
  },
  {
    id: "choose",
    title: "Step 1 · Choose the receipt template",
    body: ["Settings → POS → Hardware control → template. Three thermal choices:"],
    table: {
      head: ["Template", "Paper", "Use when"],
      rows: [
        ["thermal_58", "58mm roll", "Small portable printers, narrow receipts (café/food truck)"],
        ["raw_escpos_80", "80mm roll", "Standard counter printer — the default for most shops"],
        ["raw_escpos_58", "58mm roll", "58mm printer needing raw ESC/POS control (logos, cut, beeps)"],
      ],
    },
    steps: [
      {
        title: "Match the physical paper",
        detail:
          "Template and roll width must agree. An 80mm template on 58mm paper truncates the right edge — the classic first-day printing bug.",
      },
      {
        title: "Print a test sale",
        detail:
          "Run a small real sale, print, and check: logo clear, totals aligned, payment lines readable, barcode (if printed) scannable.",
      },
      {
        title: "Confirm the printer path",
        detail:
          "Same tab holds printer selection and hardware signing — if printing is silent after changing templates, check this tab first (see Help Centre for printer troubleshooting).",
      },
    ],
  },
  {
    id: "a4",
    title: "Step 2 · Choose the A4 invoice template",
    body: [
      "For documents customers file — tax invoices, statements — the A4 family. Four styles, same data:",
    ],
    table: {
      head: ["Template", "Character"],
      rows: [
        ["a4_professional", "Full letterhead treatment: logo block, addresses, tax IDs, signature area — the safe default for B2B"],
        ["a4_basic", "Clean and minimal — essentials only, prints fast on any office printer"],
        ["a4_modern", "Contemporary layout with stronger visual hierarchy"],
        ["a4_classic", "Traditional ruled-document look — familiar to older bookkeepers and banks"],
      ],
    },
    list: [
      "One template per organization at a time — consistency beats per-document variety on filed paperwork.",
      "Whatever the style, the tax-invoice essentials (your details, customer details, line items, tax breakdown, document number) are always present — templates arrange them, never drop them.",
      "Preview from sales history before committing: what you see is what prints.",
    ],
    note: "Restaurants and delivery outlets: your counter receipt also carries the template your business type expects (restaurant receipt template) — set once, applies to every table settle.",
  },
  {
    id: "rollout",
    title: "Step 3 · Roll out",
    steps: [
      {
        title: "Set template + printer together",
        detail:
          "Never change one without reprinting the other. The Hardware control tab holds both for exactly this reason.",
      },
      {
        title: "Test on every printer model you own",
        detail:
          "Two counters, two printers, different ages? Test both — ESC/POS quirks are per-model.",
      },
      {
        title: "Keep a reference copy",
        detail:
          "Pin one printed sample of each document type (receipt, A4 invoice, return note) at the counter. New staff see what 'correct' looks like.",
      },
      {
        title: "Change templates outside peak",
        detail:
          "Template switches are instant, but the first receipt after a change deserves an eyeball — do it before the lunch rush, not during.",
      },
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "The receipt prints but looks cut off.",
        a: "Template width ≠ paper width. Match thermal_58/raw_escpos_58 to 58mm and raw_escpos_80 to 80mm, then reprint.",
      },
      {
        q: "Can each counter have a different receipt template?",
        a: "Template selection is organization-wide in POS settings. Physical printer differences are handled per machine at setup; the design stays consistent.",
      },
      {
        q: "Do I need a template to email a receipt?",
        a: "The same template renders digital output — the layout is shared between print and preview/email paths.",
      },
      {
        q: "Where do I change what appears (footer text, thank-you note)?",
        a: "Receipt content settings sit with invoice/receipt configuration — the template picks the arrangement, content settings fill the text fields.",
      },
      {
        q: "Which permission?",
        a: "POS settings rights (settings:pos:update) to change templates. Cashiers with only sale rights can print, not redesign.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial B2",
        title: "POS layouts & terminal setup",
        detail: "The Hardware control tab where printing lives.",
        href: "/tutorials/pos-layouts",
      },
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail: "The billing loop that produces the receipt.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial B6",
        title: "B2B sales lineage",
        detail: "The A4 documents between quotation and payment.",
        href: "/tutorials/b2b-sales",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Printer prints nothing, wrong width, driver issues.",
        href: "/help",
      },
    ],
  },
];

export default function ReceiptsTutorial() {
  return (
    <TutorialPage
      slug="receipts"
      name="Receipts & invoice templates"
      eyebrow="Tutorials · B4 · Sales & POS"
      title="Receipts & invoice templates"
      metaLabel="Three thermal styles · Four A4 styles · Test before go-live"
      intro="What your printed documents look like: the thermal receipt templates (58mm and raw ESC/POS 80/58), the four A4 invoice styles for paperwork customers file, which settings tab holds each choice, and the test-print routine that catches paper-width and printer problems before your customers do."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: POS layouts", href: "/tutorials/pos-layouts" },
      ]}
      sections={sections}
      contactTitle="Printing problems at a new outlet?"
      contactBody={
        <>
          We configure printers, templates and test prints during onboarding —
          email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
