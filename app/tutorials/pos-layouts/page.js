import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · POS layouts & terminal setup",
  description:
    "Choose and configure the right CoDesk POS layout: Modern Desktop, Classic Industrial, Retail Workstation, Odoo Style and Shopify Style — plus touch UI, column setup, business-type layouts and terminal behaviour settings.",
  alternates: { canonical: "/tutorials/pos-layouts" },
};


const sections = [
  {
    id: "overview",
    title: "What a layout actually is",
    body: [
      "The same POS engine, five different workstations. A layout changes how the screen is organized — product grid, cart, numpad and category rail — never how sales, stock or accounting behave. Switch it any time; nothing about open shifts or held bills is lost.",
    ],
    table: {
      head: ["Layout", "Style", "Best for"],
      rows: [
        ["Modern Desktop", "Touch-friendly & visual, cart on the side", "General retail, touch screens, mixed counters"],
        ["Classic Industrial", "Keyboard-first & compact", "Fast typists, warehouses, small screens, keyboard-heavy counters"],
        ["Retail Workstation", "Product-first, left layout", "Dense catalogues where the product grid must dominate"],
        ["Odoo Style", "Category rail + image grid + numpad", "Teams coming from Odoo, image-led browsing"],
        ["Shopify Style", "Catalog + right-side cart", "Teams coming from Shopify POS, familiar cart flow"],
      ],
    },
    note:
      "Changing layout is cosmetic and instant — Settings → POS → Layout, pick a card, save. Cashiers can be on different layouts in different branches; the setting is per organization, so agree on one before training day.",
  },
  {
    id: "choose",
    title: "Step 1 · Choose the layout",
    body: ["Settings → POS → Terminal Behavior → Layout. Five cards, one click each."],
    steps: [
      {
        title: "Match the hardware",
        detail:
          "Touch screen? Modern Desktop or Retail Workstation. Keyboard-and-scanner station with a small monitor? Classic Industrial. The layout should fit the physical counter, not the other way round.",
      },
      {
        title: "Match the team's background",
        detail:
          "Ex-Shopify staff ramp up fastest on Shopify Style; ex-Odoo teams on Odoo Style. Familiarity beats theoretical optimality on week one.",
      },
      {
        title: "Match the catalogue shape",
        detail:
          "Hundreds of visual products (fashion, food) → image grids (Odoo/Retail). Search-and-scan driven counters (electronics parts) → Classic, where the search box is king.",
      },
      {
        title: "Save and test with a real barcode",
        detail:
          "Open the POS, scan a real product, add a line, split a payment. The layout is right when the common path needs no thinking.",
      },
    ],
  },
  {
    id: "business",
    title: "Step 2 · Business-type layouts (restaurant & manufacturing)",
    body: [
      "Beyond the five visual styles, your organization's business type switches the POS into a purpose-built page:",
    ],
    table: {
      head: ["Business type", "POS becomes", "Adds"],
      rows: [
        ["Restaurant", "Restaurant POS page", "Table selection, dining areas, KOT sending, waiter flow, restaurant receipt template"],
        ["Manufacturing", "Manufacturer POS page", "Production-aware counter flow for made-to-order goods"],
        ["Retail / general", "Standard page", "The five layouts above apply"],
      ],
    },
    note:
      "Restaurant and manufacturing layouts aren't pickable in the layout cards — they're driven by the business type under Settings → Business → Commercial Environment, an Organization Admin setting. If your restaurant POS looks 'different', that's why. See the dining & KOT tutorial for the restaurant flow.",
  },
  {
    id: "columns",
    title: "Step 3 · Tune the cart columns & touch UI",
    body: [
      "Under the same POS settings you control what the bill grid shows and how it feels under the finger:",
    ],
    list: [
      "Cart columns: toggle Item Code, Name, Qty, MRP, Price, Discount, Net, Batch, Expiry per column — hide MRP on a simple counter, show Batch/Expiry in a pharmacy.",
      "Touch UI mode: bigger targets for touch screens; turn off for keyboard-first Classic stations.",
      "Line-item discounts, extra checkout discount and wholesale mode: each is a toggle — enable only what your counters actually use, because every visible control is a possible mis-tap.",
      "Pricing mode (FIFO vs manual batch) and batch picker: decide here whether cashiers choose batches — see the batch & expiry tutorial.",
      "Insufficient-stock alerts, sound effects: on for training weeks, tune down later.",
    ],
    note:
      "Column and behaviour settings apply to the whole organization. If one branch needs Batch and Expiry columns and another doesn't — show them everywhere; hiding is easier than explaining a missing column.",
  },
  {
    id: "hardware",
    title: "Step 4 · Hardware & terminal behaviour tabs",
    body: ["Settings → POS has four tabs — set them once per counter type:"],
    table: {
      head: ["Tab", "Configure here"],
      rows: [
        ["Terminal Behavior", "Layout, cart columns, discounts, wholesale, sounds, pricing mode"],
        ["Hardware Control", "Receipt printer selection and templates (58/80mm thermal, raw ESC/POS), drawer, scanner behaviour"],
        ["Payment Protocol", "Which tender methods appear at checkout, split-payment rules"],
        ["Customer Display", "Second-screen customer-facing display content"],
      ],
    },
    list: [
      "Printer templates: thermal_58, raw_escpos_80, raw_escpos_58 — match the physical paper width, then print a test receipt.",
      "Receipt/A4 invoice templates (professional/basic/modern/classic) live under invoice/receipt settings, not here — that's document design, this is terminal behaviour.",
      "Hardware signing exists for printer/drawer commands — if printing silently fails after a layout change, verify the hardware tab first, not the layout.",
    ],
  },
  {
    id: "rollout",
    title: "Step 5 · Roll out to counters",
    steps: [
      {
        title: "Pick one layout per counter type",
        detail:
          "Grocery checkout, pharmacy counter and warehouse despatch may legitimately differ — but write it down. 'Everyone on Modern except warehouse on Classic' beats a mystery.",
      },
      {
        title: "Reprint the cheat sheet",
        detail:
          "Each layout puts held bills, returns and the customer button in slightly different corners. One screenshot per layout on the counter wall saves a week of questions.",
      },
      {
        title: "Verify before training",
        detail:
          "Test: scan → qty change → discount → hold → resume → split payment → print. Five minutes per layout catches 90% of layout confusion.",
      },
      {
        title: "Change safely later",
        detail:
          "Switching layouts mid-day is safe — held bills and the open shift are independent of layout. Don't switch the morning of a training session.",
      },
    ],
    faqs: [
      {
        q: "The POS opened in a layout I didn't choose.",
        a: "The layout comes from the server setting first, with a local fallback to Modern. Confirm the setting saved (Settings → POS → Layout) and that you're looking at the same organization — a second browser may have been set before the change.",
      },
      {
        q: "Can each cashier have their own layout?",
        a: "No — layout is an organization-wide setting, not a per-user one. Different branches can't differ either. Per-user variation comes from permissions and the branch selector, not layout.",
      },
      {
        q: "Where did the restaurant tables go after switching layout?",
        a: "Tables belong to the restaurant business-type page. If the business type changed (or you picked a retail layout on a restaurant org), table selection disappears — an Organization Admin restores it under Settings → Business → Commercial Environment, and the tables come straight back.",
      },
      {
        q: "Do layouts change receipts?",
        a: "No — receipts follow the receipt template and report layout settings. Layout only changes the live billing screen.",
      },
      {
        q: "Which permission opens POS settings?",
        a: "The POS settings right (settings:pos:update) or full system settings. Cashiers with only sale rights can't change layout — by design.",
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
        detail: "The billing flow every layout shares.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial B8",
        title: "Dining, KOT & kitchen display",
        detail: "The restaurant layout's table and ticket flow.",
        href: "/tutorials/kot-dining",
      },
      {
        tag: "Tutorial B4",
        title: "Receipts & invoice templates",
        detail: "Thermal and A4 document design (separate from layout).",
        href: "/tutorials/receipts",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Printer and hardware issues by tab.",
        href: "/help",
      },
    ],
  },
];

export default function PosLayoutsTutorial() {
  return (
    <>
            <TutorialPage slug="pos-layouts" name="POS layouts"
        eyebrow="Tutorials · B2 · Sales & POS"
        title="POS layouts & terminal setup"
        metaLabel="Five visual styles + business-type pages + hardware tabs"
        intro="Same engine, five workstations: Modern Desktop, Classic Industrial, Retail Workstation, Odoo Style and Shopify Style — how to pick one, what the restaurant and manufacturing pages add on top, and how to tune columns, touch UI and hardware so the counter feels right on day one."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Sell at the POS", href: "/tutorials/sales-pos" },
        ]}
        sections={sections}
        contactTitle="Configuring multiple counter types?"
        contactBody={
          <>
            We set up layouts, printers and tender rules per counter during
            onboarding — email{" "}
            <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
          </>
        }
      />
    </>
  );
}
