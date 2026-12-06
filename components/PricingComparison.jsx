import { Check } from "./Icons";

const COMPARISON_GROUPS = [
  {
    group: "Capacity & Branches",
    rows: [
      ["Included branches", "1 branch", "Up to 3 branches", "10+ branches"],
      ["Included team members", "3 users", "10 users", "Custom seats"],
      ["Additional branch rate", "Rs 2,500 / mo", "Rs 2,000 / mo", "Volume rate"],
      ["Additional member rate", "Rs 800 / mo", "Rs 650 / mo", "Volume rate"],
    ],
  },
  {
    group: "Sales & POS",
    rows: [
      ["Basic offline-first POS & thermal receipts", true, true, true],
      ["Advanced POS, customer display & promotions", false, true, true],
      ["Custom invoice builder & report layouts", false, true, true],
      ["Delivery notes, credit notes, returns & exchanges", false, true, true],
      ["CoDesk Sales Android mobile app", false, true, true],
    ],
  },
  {
    group: "Inventory, Purchasing & Manufacturing",
    rows: [
      ["Single-store stock & low-stock alerts", true, true, true],
      ["Multi-warehouse transfers & barcode label printing", false, true, true],
      ["Batch, expiry & serial warranty tracking", false, true, true],
      ["Purchase orders (PO), GRN & purchase returns", false, true, true],
      ["Manufacturing BOM, production & wastage control", false, "Add-on", true],
      ["Custom manufacturing dashboards & project BOQ", false, false, true],
    ],
  },
  {
    group: "Hospitality & Distribution",
    rows: [
      ["Restaurant dining, tables, waiter & KOT kitchen", false, "Add-on", true],
      ["CoDesk DMS route sales, van stock & POD", "Add-on", "Add-on", true],
      ["Shop credit limits & distributor ledgers", false, false, true],
    ],
  },
  {
    group: "CRM, HRM & Accounting",
    rows: [
      ["Basic customer records & bill history", true, true, true],
      ["CRM leads, pipelines, WhatsApp & Text.lk SMS alerts", false, true, true],
      ["HRM attendance, shifts, leave & EPF/ETF payroll", false, true, true],
      ["Double-entry accounting, PDC cheques & aging ledgers", false, true, true],
      ["IRD VAT-ready tax & financial statements", false, true, true],
    ],
  },
  {
    group: "Marketplace & Support",
    rows: [
      ["Shopify, WooCommerce & Daraz 2-way sync", "Rs 1,500 / store", "Included", "Included"],
      ["Sri Lanka Post / courier & API webhooks", false, true, true],
      ["Data migration & Colombo support", "Email & Phone", "Priority 24/7", "Dedicated + Onsite"],
    ],
  },
];

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="cmp-check" aria-label="Included">
        <Check size={14} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="cmp-dash" aria-label="Not included">
        —
      </span>
    );
  }
  return <span className="cmp-text">{value}</span>;
}

export default function PricingComparison() {
  return (
    <section className="cmp-section section" id="compare">
      <div className="container">
        <div className="section-head section-head-split cmp-head">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Plan comparison
            </span>
            <h2 className="section-title">Compare every feature.</h2>
          </div>
          <div className="section-head-side">
            <p>
              See every real module included across Launch, Scale and
              Enterprise—from offline POS, KOT and barcode inventory to
              manufacturing, CRM, HRM payroll and accounting.
            </p>
          </div>
        </div>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">
                  <span>Launch</span>
                  <small>Rs 6,000 / mo</small>
                </th>
                <th scope="col" className="is-featured">
                  <span>Scale</span>
                  <small>Rs 13,200 / mo</small>
                </th>
                <th scope="col">
                  <span>Enterprise</span>
                  <small>Custom</small>
                </th>
              </tr>
            </thead>
            {COMPARISON_GROUPS.map((section) => (
              <tbody key={section.group}>
                <tr className="cmp-group-row">
                  <th colSpan={4} scope="rowgroup">
                    {section.group}
                  </th>
                </tr>
                {section.rows.map(([feature, launch, scale, enterprise]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    <td>
                      <CellValue value={launch} />
                    </td>
                    <td className="is-featured">
                      <CellValue value={scale} />
                    </td>
                    <td>
                      <CellValue value={enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
