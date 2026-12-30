import { getPricing } from "@/data/offer";
import { formatRs } from "@/data/pricing";
import { Check } from "./Icons";
import SplitText from "./SplitText";

const COMPARISON_GROUPS = [
  {
    group: "Capacity & Branches",
    rows: [
      ["Included branches", "1 branch", "2 branches", "10+ branches"],
      ["Included users", "1 user", "3 users", "Custom users"],
      ["Additional branch rate", "Rs 2,500 / mo", "Rs 2,500 / mo", "Volume rate"],
      ["Additional user rate", "Rs 1,500 / mo", "Rs 1,500 / mo", "Volume rate"],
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
      ["Data migration & human support", "Email & Phone", "Priority", "Dedicated + Onsite"],
    ],
  },
];

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="cmp-check" aria-label="Included">
        <Check size={18} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="cmp-dash" aria-label="Not included">
        –
      </span>
    );
  }
  return <span className="cmp-text">{value}</span>;
}

export default async function PricingComparison() {
  const pricing = await getPricing();
  const { plans } = pricing;
  const groups = pricing.compare || COMPARISON_GROUPS;

  return (
    <section className="cmp section" id="compare">
      <div className="container">
        <SplitText text="Compare every feature." className="section-title" />

        <div className="cmp-wrap" tabIndex={0} role="region" aria-label="Plan comparison">
          <table>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                {plans.map((plan) => (
                  <th scope="col" key={plan.name} className={plan.featured ? "is-featured" : undefined}>
                    <span>{plan.name}</span>
                    <small>{plan.annual === null ? "Custom" : `${formatRs(plan.annual)} / mo`}</small>
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((section) => (
              <tbody key={section.group}>
                <tr className="cmp-group-row">
                  <th colSpan={plans.length + 1} scope="rowgroup">
                    {section.group}
                  </th>
                </tr>
                {section.rows.map(([feature, ...values]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    {plans.map((plan, i) => (
                      <td key={plan.name} className={plan.featured ? "is-featured" : undefined}>
                        <CellValue value={values[i]} />
                      </td>
                    ))}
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
