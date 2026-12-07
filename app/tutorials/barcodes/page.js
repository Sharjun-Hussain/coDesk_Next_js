import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Barcodes & labels",
  description:
    "Set up barcodes in CoDesk: barcodes on variants, the label designer (size, layout, fields, printed history), scanner setup at the POS, and how barcode lookup finds products while billing.",
  alternates: { canonical: "/tutorials/barcodes" },
};

const sections = [
  {
    id: "model",
    title: "One barcode, three places it matters",
    body: [
      "The barcode string on a variant is the join between your physical shelf and the software. It has to be right in three places:",
    ],
    table: {
      head: ["Place", "Uses the barcode for"],
      rows: [
        ["Label printing", "The sticker you put on the shelf/pack — printed from the label designer"],
        ["POS lookup", "Scan → instant product line, no search box, no typing"],
        ["Stock & receiving", "Matching deliveries and counts to the right variant"],
      ],
    },
    list: [
      "Barcodes live on the variant, not the product — a 3-pack and a single pack scan separately.",
      "Uniqueness matters within your organization: two variants with the same barcode scan as whichever the POS finds first.",
      "No barcode yet? The label designer can generate one as part of printing — but decide your scheme first (EAN-13 supplier codes vs your own SKU-style codes).",
    ],
    note: "Decide the scheme before printing 5,000 labels. Re-printing labels is cheap; fixing a duplicated barcode across a shelf is not.",
  },
  {
    id: "designer",
    title: "Step 1 · The label designer",
    body: ["Sidebar → Barcode. It's a print studio for shelf labels:"],
    steps: [
      {
        title: "Set the label size",
        detail:
          "Width and height in millimetres (50×30 is a common default) plus labels per row — matched to the label sheet or roll in your printer.",
      },
      {
        title: "Pick the fields",
        detail:
          "Sri Lanka-standard label fields are on by default: name, price, barcode, variant info. Toggle what your shelf actually needs — a grocery label and an electronics label aren't the same.",
      },
      {
        title: "Select products and variants",
        detail:
          "Pick across products (selections from other screens carry over — select on the product list, print here). Every variant prints its own barcode.",
      },
      {
        title: "Print, and watch the printed history",
        detail:
          "Printed labels are marked (stored in your browser) with a count — 'already printed' badges stop double-printing and let you spot what's still missing.",
      },
    ],
    list: [
      "Print one sheet first, scan every label on it, and only then run the full batch.",
      "Clear the printed marks when starting a fresh run (new shelf, new rollout).",
      "The printed history is per browser — a colleague's browser starts fresh. Coordinate who prints what.",
    ],
  },
  {
    id: "scanner",
    title: "Step 2 · Scanner setup at the POS",
    body: [
      "Scanners in keyboard mode need no pairing drama: scan into the POS search field and the product resolves. The hardware tab confirms what the system sees.",
    ],
    steps: [
      {
        title: "Check the scanner is listening",
        detail:
          "Settings → POS → Hardware control shows scanner status ('Standard HID Scanner — listening'). If it says otherwise, fix the connection there first.",
      },
      {
        title: "Test the resolve",
        detail:
          "Scan a label: the product lands in the search/cart immediately. Scan a wrong barcode: you should get a clean not-found, not a frozen screen.",
      },
      {
        title: "Train the beep",
        detail:
          "Cashiers should scan, glance, next item. If they're scanning twice, either the beep is off or the barcode is duplicated — both are fixable today.",
      },
    ],
    note: "A scanner is a keyboard: it types the digits and presses Enter. If nothing happens in the POS but it types into Notepad, the problem is the POS field focus, not the scanner.",
  },
  {
    id: "lookup",
    title: "Step 3 · Barcode lookup while billing",
    body: [
      "At the POS, a scan resolves straight to the exact variant — quantity one, correct price, correct batch rules. What that depends on:",
    ],
    list: [
      "Barcode present on the scanned variant (see the model section).",
      "Product active and in the branch's catalogue.",
      "Price and variant correct — the scan pulls them, it never guesses.",
      "Scanning the same product twice adds a second line (or increments quantity) — standard behaviour, not a duplicate.",
    ],
    table: {
      head: ["Symptom", "Likely cause", "Fix"],
      rows: [
        ["Scan does nothing", "Field focus or scanner mode", "Tap the search field, re-check Hardware control"],
        ["Scan finds the wrong variant", "Duplicated barcode between variants", "Reprint one of the two labels with a unique barcode"],
        ["Scan types digits then stops", "Scanner not sending Enter", "Configure the scanner's suffix (usually in its manual)"],
        ["New product won't scan", "Barcode never set", "Add it on the variant, reprint the label"],
      ],
    },
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Should I use supplier EAN barcodes or my own?",
        a: "If suppliers' barcodes are on the pack and unique, use them — the item arrives labeled. For own-brand, unbranded or repacked goods, generate your own and label at receipt.",
      },
      {
        q: "Can a product have one barcode for all variants?",
        a: "Technically yes, practically no — scanning resolves to one variant. Give each variant its own barcode; that's what they're for.",
      },
      {
        q: "Labels print but won't scan.",
        a: "Print quality first (darkness/resolution), size second (a squashed EAN-13 won't decode), sheet alignment third. Print one label and test before the batch.",
      },
      {
        q: "Which permission?",
        a: "Product rights to set barcodes; the label designer sits under the barcode screen's own access; POS settings rights to configure the scanner tab.",
      },
      {
        q: "Do labels print for batch-tracked items too?",
        a: "Yes — the label identifies the variant; batch and expiry are captured at receiving, not on the shelf sticker.",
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
        detail: "Where the barcode lives on the variant.",
        href: "/tutorials/create-product",
      },
      {
        tag: "Tutorial A2",
        title: "Product masters",
        detail: "Attributes — what distinguishes the variants you're labeling.",
        href: "/tutorials/masters",
      },
      {
        tag: "Tutorial B2",
        title: "POS layouts & terminal setup",
        detail: "Scanner and hardware configuration per counter.",
        href: "/tutorials/pos-layouts",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Scanner not scanning, label printing problems.",
        href: "/help",
      },
    ],
  },
];

export default function BarcodesTutorial() {
  return (
    <TutorialPage
      slug="barcodes"
      name="Barcodes & labels"
      eyebrow="Tutorials · A4 · Catalogue"
      title="Barcodes & labels"
      metaLabel="Unique codes → printed labels → scan-to-bill"
      intro="Barcodes that work end to end: unique codes on every variant, the label designer (millimetre sizes, per-row layout, standard fields, printed history), scanner setup on the POS hardware tab, and the symptom table for when a scan doesn't resolve."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Serials & warranty", href: "/tutorials/serials-warranty" },
      ]}
      sections={sections}
      contactTitle="Labeling a whole new shelf?"
      contactBody={
        <>
          We set up barcode schemes, label sizes and scanner configs during
          onboarding — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
