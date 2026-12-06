import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Hardware & Multiple Printers Setup",
  description:
    "Set up 80mm/58mm thermal receipt printers (Xprinter, SAM4S, Epson), QZ Tray, multiple KOT & counter printers, barcode scanners and cash drawers in CoDesk.",
  alternates: { canonical: "/tutorials/hardware-printers" },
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
    {
      "@type": "ListItem",
      position: 3,
      name: "Hardware & Multiple Printers",
      item: `${SITE.url}/tutorials/hardware-printers`,
    },
  ],
};

const sections = [
  {
    id: "supported-hardware",
    title: "Supported POS hardware",
    body: [
      "CoDesk works with standard retail and restaurant hardware over USB, LAN (Ethernet) or Bluetooth — no proprietary dongles required.",
    ],
    items: [
      {
        tag: "Thermal Printers",
        title: "80mm & 58mm ESC/POS Printers",
        detail:
          "Native ESC/POS support for Xprinter, SAM4S, Epson TM-series and compatible thermal receipt printers via QZ Tray.",
      },
      {
        tag: "Barcode Scanners",
        title: "USB & Wireless HID Scanners",
        detail:
          "Plug-and-play 1D/2D barcode scanners (CODE39, EAN-13, QR). Works instantly in POS search and stocktake.",
      },
      {
        tag: "Cash Drawers",
        title: "RJ11 / RJ12 Cash Drawers",
        detail:
          "Connects directly to your thermal receipt printer's DK port and pops open automatically on cash sales.",
      },
      {
        tag: "Label & A4",
        title: "Barcode Label & A4 Printers",
        detail:
          "Print product barcode stickers (CODE39) and A4 VAT tax invoices, quotations or GRNs.",
      },
    ],
  },
  {
    id: "qz-tray-setup",
    title: "Step 1 · Install QZ Tray",
    body: [
      "CoDesk uses QZ Tray as a lightweight local bridge so the web POS can send raw ESC/POS commands directly to your thermal printers with zero browser print-dialog popups.",
      "1. Download and install QZ Tray on your Windows or macOS POS workstation.",
      "2. Install your printer's OS driver (USB or Network IP) and print a Windows/macOS test page first.",
      "3. Open CoDesk → Settings → Hardware & Printers and click Detect Printers. QZ Tray will list every connected printer.",
    ],
  },
  {
    id: "multiple-printers",
    title: "Step 2 · Configure multiple printers",
    body: [
      "You can assign different printers to different jobs on the same workstation or branch:",
    ],
    items: [
      {
        tag: "Counter",
        title: "Primary Receipt Printer",
        detail:
          "80mm or 58mm thermal printer at the cashier desk for customer bills, returns and shift Z-reports.",
      },
      {
        tag: "Restaurant",
        title: "Kitchen & Bar KOT Printers",
        detail:
          "Route food items to the Kitchen LAN printer and drinks to the Bar printer automatically when firing a KOT.",
      },
      {
        tag: "Back Office",
        title: "Barcode Label Printer",
        detail:
          "Dedicated label printer for SKU stickers and shelf tags generated from GRNs or product masters.",
      },
      {
        tag: "Office",
        title: "A4 Document Printer",
        detail:
          "Standard A4 laser/inkjet printer for formal VAT invoices, purchase orders and supplier statements.",
      },
    ],
  },
  {
    id: "printer-profiles",
    title: "Step 3 · Printer model profiles (Xprinter & SAM4S)",
    body: [
      "Different thermal printers handle alignment and bold commands slightly differently. CoDesk's built-in ESC/POS encoder includes tuned profiles:",
      "• Xprinter (default): Standard ESC @ reset, full-width 80mm/58mm layout, CODE39 barcode support and auto-cut.",
      "• SAM4S: Automatically re-applies text alignment after font-size changes so headers and totals stay centered.",
      "• If your printer prints garbled text or skips cuts, switch the Printer Model profile in Hardware Settings and run a Test Print.",
    ],
  },
  {
    id: "troubleshooting",
    title: "Quick troubleshooting",
    body: [
      "• Printer not listed: Make sure QZ Tray is running in your system tray (green icon) and refresh the Hardware Settings page.",
      "• Cash drawer not opening: Verify the RJ11 cable is plugged into the printer's DK/Cash Drawer port (not Ethernet) and enable 'Open drawer on cash sale'.",
      "• Barcode scanner not scanning into POS: Ensure the scanner is in USB HID (Keyboard Wedge) mode with an Enter/CR suffix enabled.",
    ],
  },
];

export default function HardwarePrintersTutorialPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <TutorialPage
        eyebrow="Tutorials · Hardware & Printers"
        title="Hardware & Multiple Printers"
        metaLabel="QZ Tray · ESC/POS · Xprinter & SAM4S · KOT Routing"
        intro="Connect 80mm/58mm thermal receipt printers, route multiple KOT & counter printers, and set up barcode scanners and cash drawers."
        heroActions={[
          { label: "POS & Sales tutorial", href: "/tutorials/sales-pos", primary: true },
          { label: "All tutorials", href: "/tutorials" },
        ]}
        sections={sections}
      />
    </>
  );
}

