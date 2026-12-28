"use client";

import { useEffect } from "react";
import { ArrowUpRight } from "./Icons";
import SplitText from "./SplitText";
import { SUITE_SCENES } from "./SuiteScenes";
import { useAutoTabs } from "./useAutoTabs";

const ERP_SUITES = [
  {
    id: "sales",
    color: "#6a2ff0",
    label: "Sales & POS",
    tagline: "Counter, wholesale, mobile & online billing",
    items: [
      "Basic & Advanced POS",
      "Customer Display & Receipts",
      "Custom Invoice Builder",
      "Delivery Notes & Credit Notes",
      "Returns, Exchanges & Warranties",
      "Promotions & Card Reconciliation",
    ],
  },
  {
    id: "restaurant",
    color: "#d9480f",
    label: "Restaurant & KOT",
    tagline: "Dining floors, kitchen tickets & waiter orders",
    items: [
      "Table & Floor Management",
      "Kitchen Order Tickets (KOT)",
      "Waiter Ordering & Modifiers",
    ],
  },
  {
    id: "inventory",
    color: "#0b7285",
    label: "Inventory & Warehouse",
    tagline: "Multi-branch stock, barcodes, batches & expiry",
    items: [
      "Multi-Warehouse Management",
      "Barcode Generator & Printing",
      "Batch, Expiry & Serial Tracking",
      "Variants, Units & Pricing Tiers",
      "Inventory Insights",
    ],
  },
  {
    id: "purchase",
    color: "#2b6a1e",
    label: "Purchasing & GRN",
    tagline: "Procurement, suppliers & returns",
    items: [
      "Purchase Orders (PO)",
      "Goods Received Notes (GRN)",
      "Purchase Returns & Supplier Ledgers",
    ],
  },
  {
    id: "manufacturing",
    color: "#364fc7",
    label: "Manufacturing",
    tagline: "Production runs, wastage & custom dashboards",
    items: [
      "Production & BOM Management",
      "Wastage & Batch Costing",
      "Custom Manufacturing Dashboards",
    ],
  },
  {
    id: "crm",
    color: "#b8106f",
    label: "CRM & Messaging",
    tagline: "Leads, pipelines, WhatsApp & SMS alerts",
    items: [
      "Leads, Deals & Pipelines",
      "WhatsApp & Unified Inbox",
      "Text.lk SMS Alerts & Campaigns",
    ],
  },
  {
    id: "hrm",
    color: "#0a62c4",
    label: "HRM & Payroll",
    tagline: "Attendance, shifts, EPF/ETF & staff assets",
    items: [
      "Attendance, Shifts & Leave",
      "Payroll & Salary Revisions",
      "Employees, Assets & Vehicles",
    ],
  },
  {
    id: "accounting",
    color: "#04724f",
    label: "Accounting & Finance",
    tagline: "Automated books, cheques & ledgers",
    items: [
      "Automated Double-Entry Ledger",
      "Cheques, Bills & Expenses",
      "Aging & VAT-Ready Reports",
    ],
  },
];

export default function ModuleCatalog() {
  const { ref, active, pick, onKeyDown, auto, visible } = useAutoTabs(ERP_SUITES.length, 6000);
  const suite = ERP_SUITES[active];

  // On phones the tabs are one long row: keep the open one in view.
  useEffect(() => {
    const row = ref.current.querySelector('[role="tablist"]');
    const tab = row.children[active];
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active, ref]);

  const Scene = SUITE_SCENES[suite.id];

  return (
    <section className="catalog section" id="modules">
      <div className="container">
        <div className="section-head section-head-split suites-head">
          <div>
            <span className="eyebrow eyebrow-on-dark" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              Complete ERP suite
            </span>
            <SplitText
              text={"Every workflow.\nReady out of the box."}
              className="section-title"
            />
          </div>
          <button type="button" className="link-arrow" data-demo="demo">
            Request a full walkthrough
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="suites" ref={ref}>
          <div
            className="suites-tabs"
            role="tablist"
            aria-label="ERP module suites"
            onKeyDown={onKeyDown}
          >
            {ERP_SUITES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`suite-tab-${item.id}`}
                aria-selected={index === active}
                aria-controls="suite-panel"
                tabIndex={index === active ? 0 : -1}
                className={`suites-tab${index === active ? " is-active" : ""}`}
                style={{ "--c": item.color }}
                onClick={() => pick(index)}
              >
                {item.label}
                {index === active && auto && <i className="suites-time" aria-hidden="true" />}
              </button>
            ))}
          </div>

          <div
            className="suites-stage"
            role="tabpanel"
            id="suite-panel"
            aria-labelledby={`suite-tab-${suite.id}`}
            style={{ "--c": suite.color }}
          >
            <div
              className={`suites-scene${visible ? "" : " is-paused"}`}
              key={suite.id}
              aria-hidden="true"
            >
              <Scene />
            </div>
            <h3>{suite.tagline}</h3>
          </div>

          {/* Every feature name stays on the page; only the open suite shows. */}
          {ERP_SUITES.map((item, index) => (
            <ul className="suites-list" key={item.id} hidden={index !== active}>
              {item.items.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
