import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Hardware & printers setup",
  description:
    "Set up POS hardware in CoDesk: QZ Tray for silent thermal printing (58/80mm ESC/POS), printer selection and test prints, cash drawer kick, USB barcode scanners, digital scales over serial and the VFD customer display.",
  alternates: { canonical: "/tutorials/hardware-printers" },
};

const sections = [
  {
    id: "supported",
    title: "Supported POS hardware",
    body: [
      "CoDesk talks to standard retail hardware through QZ Tray — a lightweight local bridge that lets the web POS print silently (no browser print dialogs) and drive peripherals directly. No proprietary dongles required.",
    ],
    items: [
      {
        tag: "Printing",
        title: "Thermal receipt printers (58 / 80mm)",
        detail:
          "ESC/POS printers (Xprinter, SAM4S, Epson TM-series and compatibles) print receipts two ways: raw ESC/POS bytes or rendered HTML — both through QZ Tray.",
      },
      {
        tag: "Scanning",
        title: "USB & wireless HID scanners",
        detail:
          "Plug-and-play 1D/2D scanners (CODE39, EAN-13, QR). The POS hardware tab shows the listening scanner; scan straight into POS search.",
      },
      {
        tag: "Drawer",
        title: "Cash drawers (RJ11/RJ12)",
        detail:
          "Daisy-chained to the printer's DK port — CoDesk sends the standard ESC/POS kick command through the printer to pop it on cash sales.",
      },
      {
        tag: "Scale",
        title: "Digital scales over serial/COM",
        detail:
          "Weight-based selling: the bridge opens the COM port (9600 baud) and reads weight straight into the line.",
      },
      {
        tag: "Display",
        title: "VFD customer display (20×2)",
        detail:
          "Customer-facing display showing the running total — driven over serial with the standard clear + two-line commands.",
      },
      {
        tag: "Documents",
        title: "Barcode label & A4 printers",
        detail:
          "Label stickers from the label designer; A4 laser/inkjet for VAT invoices, POs and statements — via the normal browser print path.",
      },
    ],
    note: "Kitchen tickets are a screen, not a printer: restaurants work the kitchen display (see Dining, KOT & kitchen display). Receipt, label and document printing are what hardware covers.",
  },
  {
    id: "qz-tray",
    title: "Step 1 · Install & connect QZ Tray",
    body: [
      "QZ Tray is the local service that makes silent printing possible. Install it once per POS workstation:",
    ],
    steps: [
      {
        title: "Install QZ Tray on the workstation",
        detail:
          "Download and install QZ Tray on your Windows or macOS POS machine. It sits in the system tray (green icon when running).",
      },
      {
        title: "Install the printer's OS driver first",
        detail:
          "USB or network IP — print a plain Windows/macOS test page before involving CoDesk. A printer that can't print from the OS will never print from the browser.",
      },
      {
        title: "Connect from CoDesk",
        detail:
          "The POS connects to the local QZ Tray service on demand. If it can't, the console reports 'QZ Tray not found — ensure QZ Tray is running'.",
      },
      {
        title: "Approve the signing once",
        detail:
          "Silent printing is certificate-signed: the browser asks CoDesk's backend to sign the print request. That approval happens behind the scenes — you'll only notice if it fails (see troubleshooting).",
      },
    ],
    note: "QZ Tray must be running on every workstation that prints. It's local software — installing it on the manager's laptop doesn't help the counter PC.",
  },
  {
    id: "printers",
    title: "Step 2 · Select printers & test print",
    body: ["Settings → POS → Hardware control holds the printer configuration:"],
    steps: [
      {
        title: "Pick the receipt printer",
        detail:
          "The bridge finds connected printers by name — select yours, then match the template to the paper: thermal_58 for 58mm, raw_escpos_80 for 80mm, raw_escpos_58 for 58mm with raw control.",
      },
      {
        title: "Print a test receipt",
        detail:
          "Run a small real sale and print. Check alignment, logo clarity, totals column and that the cut (if the printer has one) fires.",
      },
      {
        title: "Set the drawer kick",
        detail:
          "With the drawer wired to the printer's DK port, cash sales pop it automatically — the kick is a standard ESC/POS command sent through the same printer.",
      },
      {
        title: "Configure the peripherals",
        detail:
          "Same tab area covers scanner status (should read 'listening') and the customer display output.",
      },
    ],
    table: {
      head: ["Job", "Where it prints", "Mechanism"],
      rows: [
        ["Counter receipts", "Thermal printer via QZ Tray", "Raw ESC/POS or HTML, silent (no dialog)"],
        ["Barcode labels", "Label printer", "Label designer → browser print with size settings"],
        ["A4 invoices/POs", "Office laser/inkjet", "Document templates → browser print"],
        ["Kitchen tickets", "Screen only", "Kitchen display — no printer routing"],
      ],
    },
  },
  {
    id: "multiple",
    title: "Step 3 · Multiple printers on one counter",
    body: [
      "A workstation can drive more than one device — the trick is giving each job its home:",
    ],
    items: [
      {
        tag: "Counter",
        title: "Primary receipt printer",
        detail:
          "The 80mm/58mm thermal at the cashier desk: customer bills, returns, shift reports. One per till.",
      },
      {
        tag: "Labels",
        title: "Barcode label printer",
        detail:
          "A separate label printer for shelf stickers from the label designer — don't feed label rolls through the receipt printer.",
      },
      {
        tag: "Office",
        title: "A4 document printer",
        detail:
          "Standard office printer for VAT invoices, purchase orders and supplier statements.",
      },
      {
        tag: "Kitchen",
        title: "No printer needed",
        detail:
          "The kitchen works from the KDS screen (pending → preparing → ready → served). If your kitchen insists on paper, that's a support conversation, not a setting.",
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Quick troubleshooting",
    faqs: [
      {
        q: "Print button does nothing / 'QZ Tray not found'.",
        a: "QZ Tray isn't running on that workstation — start it (green icon in the tray) and retry. Installing it on another machine doesn't help; it's per workstation.",
      },
      {
        q: "Receipt prints in the browser dialog instead of silently.",
        a: "The print fell back to the browser path — QZ Tray connection wasn't active. Check the connection, then reprint.",
      },
      {
        q: "Cash drawer won't open.",
        a: "Two checks: the drawer's RJ11 cable must be in the printer's DK port (not the wall/Ethernet), and the kick goes through the printer — if the printer can't print, the drawer can't kick either.",
      },
      {
        q: "Scanner doesn't type into POS search.",
        a: "Scanners act as keyboards: confirm it's in USB HID mode with an Enter/CR suffix. It should type into any text field — if it does, tap the POS search field first; if it doesn't, it's the scanner, not CoDesk.",
      },
      {
        q: "Scale shows nothing.",
        a: "The scale is read over a serial/COM port — check the port selection and cable. Most scales answer at 9600 baud; a USB-serial adapter usually needs its driver installed first.",
      },
      {
        q: "Garbled or cut-off receipt text.",
        a: "Template width ≠ paper width: 58mm paper needs thermal_58/raw_escpos_58, 80mm needs raw_escpos_80. Fix the template (Receipts & invoice templates tutorial), then test print.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial B4",
        title: "Receipts & invoice templates",
        detail: "The template that decides what the thermal printer renders.",
        href: "/tutorials/receipts",
      },
      {
        tag: "Tutorial B2",
        title: "POS layouts & terminal setup",
        detail: "The Hardware control tab where printers and scanners live.",
        href: "/tutorials/pos-layouts",
      },
      {
        tag: "Tutorial A4",
        title: "Barcodes & labels",
        detail: "The label designer feeding the label printer.",
        href: "/tutorials/barcodes",
      },
      {
        tag: "Tutorial B8",
        title: "Dining, KOT & kitchen display",
        detail: "How the kitchen actually receives tickets — on screen.",
        href: "/tutorials/kot-dining",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Printer, scanner and hardware fixes in the support checklist.",
        href: "/help",
      },
    ],
  },
];

export default function HardwarePrintersTutorial() {
  return (
    <TutorialPage
      slug="hardware-printers"
      name="Hardware & printers"
      eyebrow="Tutorials · B9 · Sales & POS"
      title="Hardware & printers setup"
      metaLabel="QZ Tray · silent ESC/POS · drawer kick · scales & displays"
      intro="The physical counter: installing QZ Tray for silent thermal printing, selecting printers and matching templates to paper width, the cash-drawer kick through the printer's DK port, scanners, serial scales and the VFD customer display — plus the troubleshooting list for each."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Receipts & templates", href: "/tutorials/receipts" },
      ]}
      sections={sections}
      contactTitle="Outfitting a new counter?"
      contactBody={
        <>
          We configure printers, scanners and drawers during onboarding —
          email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
