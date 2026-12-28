export default function manifest() {
  return {
    name: "CoDesk — Cloud ERP, POS, Accounting, CRM & HR Software",
    short_name: "CoDesk",
    description:
      "All-in-one cloud ERP for growing businesses: POS, sales, inventory, CRM, HR & payroll, and accounting.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/codesk-symbol.png",
        sizes: "790x500",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
