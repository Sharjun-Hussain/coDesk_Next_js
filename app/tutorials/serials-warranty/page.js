import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Serials, IMEI & warranty",
  description:
    "Track individual units in CoDesk: serial/IMEI capture at GRN, sell-by-scan with lock-protected claims, the warranty type list and stamping chain, warranty lookup for any unit, and where expiring-warranty visibility lives.",
  alternates: { canonical: "/tutorials/serials-warranty" },
};

const sections = [
  {
    id: "model",
    title: "Unit identity, separate from stock math",
    body: [
      "Serial tracking adds a second layer on top of quantity stock. The stock numbers still work the way they always did (batch, FIFO); the serial layer answers different questions: WHICH physical unit, WHERE is it now, WHO bought it, and WHAT warranty does it carry.",
    ],
    list: [
      "Off by default: products with serial tracking switched on opt into this layer — nothing changes for anything else.",
      "Quantity never lives in the serial table — deducting stock stays in the batch/FIFO engine. The serial row just points at reality.",
      "Two counters can't sell the same IMEI: serial claims are locked while processing, so a race between terminals fails cleanly instead of double-selling.",
      "Selling price, cost and expiry still come from the batch — serials don't override them.",
    ],
    note: "Turn on serial tracking per product — electronics, phones, appliances, anything with an IMEI or serial on the box. Batch tracking stays for consumables. Most retailers use one or the other, not both.",
  },
  {
    id: "capture",
    title: "Step 1 · Capture at receiving",
    body: [
      "GRN is where a unit's identity enters the system. For serial-tracked lines, the receiving screen accepts serials per unit:",
    ],
    steps: [
      {
        title: "Enter serials per line",
        detail:
          "Type them, or paste a supplier sheet's worth at once — the paste accepts plain serial strings and Excel-style columns (IMEI 1, IMEI 2, serial number).",
      },
      {
        title: "Let the warranty stamp apply",
        detail:
          "Each received unit gets a warranty type stamped automatically — resolved from the variant, then the product, then your organization's default. Stale settings fall back safely, so GRN intake never blocks.",
      },
      {
        title: "Verify a unit by scan",
        detail:
          "Look up any serial you just received: it should show received, at this branch, with its warranty type and period.",
      },
    ],
    note: "A serial entered wrong at GRN follows the unit everywhere. Fix it at receiving — by the time it's sold, correcting identity means a return first.",
  },
  {
    id: "sell",
    title: "Step 2 · Selling a specific unit",
    body: [
      "When a serial-tracked product is billed, the sale claims the exact unit: the serial flips to sold, is tied to the sale and the customer, and is locked against anyone else scanning it at the same moment.",
    ],
    list: [
      "Delete the sale (before period close) and the serial releases back to available — identity follows the document, not a permanent flag.",
      "The claim is what makes 'which IMEI did this customer get' answerable six months later during a warranty visit.",
      "Stock quantities still deduct through the normal FIFO path — the serial claim doesn't double-deduct.",
    ],
  },
  {
    id: "warranty",
    title: "Step 3 · Warranty types",
    body: [
      "Sidebar → Warranty types. The list defines what warranties your organization offers — each type has a code that gets stamped onto serial units.",
    ],
    steps: [
      {
        title: "Review the defaults",
        detail:
          "Every organization gets a default list at provisioning (and lazily if the org predates the feature). Rename, add or deactivate to match what you actually sell — 6 months, 1 year, extended, no warranty.",
      },
      {
        title: "Set the stamping chain",
        detail:
          "A unit's warranty resolves: variant setting → product setting → your organization's first active type. Set product-level rules for the lines that differ; leave everything else to the org default.",
      },
      {
        title: "Deactivate, don't delete",
        detail:
          "A type already stamped on sold units must survive — deactivate it so new sales stop offering it while old units keep their history.",
      },
    ],
    table: {
      head: ["Layer", "Sets warranty for", "Falls back to"],
      rows: [
        ["Variant", "That specific variant", "Product setting"],
        ["Product", "All variants of the product", "Organization default"],
        ["Organization default", "Everything else", "'company' type"],
      ],
    },
    note: "Unknown or deactivated codes fall down the chain instead of failing — a product configured with a retired warranty type still receives stock, stamped with the current default.",
  },
  {
    id: "lookup",
    title: "Step 4 · Lookup & after-sales",
    body: [
      "The serial lookup finds a unit by ANY of its codes — serial number, IMEI 1, IMEI 2 — and describes what it is, where it is, and its warranty status. This is the screen your service desk lives on:",
    ],
    steps: [
      {
        title: "Customer walks in with a device",
        detail:
          "Scan or type the IMEI on the box. The lookup returns: product, when and where it was received, whether it's sold, to whom, and which warranty type with what period.",
      },
      {
        title: "Decide from the facts",
        detail:
          "In warranty or not is now a lookup, not an argument. Expiring-warranty visibility exists on the warranty side for proactive outreach before units age out.",
      },
      {
        title: "Record the outcome",
        detail:
          "Warranty claim records (with their status workflow) are part of this layer for tracking a unit's service history — the dedicated claims screen is still catching up to the backend, so today's teams log claims with product rights behind the scenes while the full UI lands.",
      },
    ],
    note: "Permissions: product rights across the layer — view to look up and receive, edit to claim and manage. The lookup needs nothing beyond product:view, so service staff don't get sales rights.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Should I use serials or batches?",
        a: "Serials for units with identity (phones, laptops, appliances). Batches for consumables with lots and expiry (food, pharma). Turn on the right one per product — never both on the same product.",
      },
      {
        q: "Can I add a serial after the sale?",
        a: "Not cleanly — identity is claimed at sale so the answer to 'which unit' is fixed. Correct it with a return flow, then re-ship the right unit.",
      },
      {
        q: "Two IMEIs on one phone (dual SIM)?",
        a: "Both are accepted at receiving — the lookup finds the unit by either one.",
      },
      {
        q: "Does serial tracking change my stock numbers?",
        a: "No. Quantity math stays in the batch/FIFO engine exactly as before; the serial layer is identity and warranty on top.",
      },
      {
        q: "The supplier pasted a sheet with extra columns.",
        a: "The paste accepts Excel-style rows (IMEI 1, IMEI 2, serial number) — it reads the codes it recognizes and ignores the rest.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial A1",
        title: "Create a product",
        detail: "Turning serial tracking on for a product.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Tutorial 02",
        title: "Purchases & GRN",
        detail: "Where serials are captured at receiving.",
        href: "/tutorials/purchases",
      },
      {
        tag: "Tutorial A4",
        title: "Barcodes & labels",
        detail: "The scanning half of unit identity.",
        href: "/tutorials/barcodes",
      },
      {
        tag: "Tutorial A6",
        title: "Batch & expiry",
        detail: "The consumables counterpart to serials.",
        href: "/tutorials/batch-expiry",
      },
    ],
  },
];

export default function SerialsWarrantyTutorial() {
  return (
    <TutorialPage
      slug="serials-warranty"
      name="Serials & warranty"
      eyebrow="Tutorials · A5 · Catalogue"
      title="Serials, IMEI & warranty"
      metaLabel="Receive with identity → sell the exact unit → honour the warranty"
      intro="The unit identity layer: serials and IMEIs captured at receiving (paste from the supplier's sheet), exact-unit claims at the POS that lock two terminals from double-selling one IMEI, the warranty type list and its variant → product → organization stamping chain, and the lookup your service desk answers warranty questions with."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Barcodes & labels", href: "/tutorials/barcodes" },
      ]}
      sections={sections}
        contactTitle="Selling phones, appliances or electronics?"
      contactBody={
        <>
          We set up serial tracking, warranty types and lookup workflows during
          onboarding — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
