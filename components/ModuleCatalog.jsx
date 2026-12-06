"use client";

import { useState } from "react";
import { ArrowUpRight } from "./Icons";
import SplitText from "./SplitText";

const ERP_SUITES = [
  {
    id: "sales",
    label: "Sales & POS",
    tagline: "Counter, wholesale, mobile & online billing",
    items: [
      {
        name: "Basic & Advanced POS",
        desc: "Fast touch checkout with offline IndexedDB sync, hold/resume bills and split payments.",
      },
      {
        name: "Customer Display & Receipts",
        desc: "Live dual-screen customer display plus thermal, A4, SMS and WhatsApp receipt printing.",
      },
      {
        name: "Custom Invoice Builder",
        desc: "Design branded tax invoices, VAT bills and custom report layouts without code.",
      },
      {
        name: "Delivery Notes & Credit Notes",
        desc: "Issue dispatch delivery notes, partial deliveries and customer credit notes in one click.",
      },
      {
        name: "Returns, Exchanges & Warranties",
        desc: "Track item returns, instant exchanges, warranty terms and serial numbers.",
      },
      {
        name: "Promotions & Card Reconciliation",
        desc: "Run discounts, loyalty promos and reconcile end-of-day cash, card and shift totals.",
      },
    ],
  },
  {
    id: "restaurant",
    label: "Restaurant & KOT",
    tagline: "Dining floors, kitchen tickets & waiter orders",
    items: [
      {
        name: "Table & Floor Management",
        desc: "Live table occupancy, floor layouts, table transfers and bill splitting for dining rooms.",
      },
      {
        name: "Kitchen Order Tickets (KOT)",
        desc: "Route orders straight to kitchen stations with live prep status and bump screens.",
      },
      {
        name: "Waiter Ordering & Modifiers",
        desc: "Handheld waiter order entry with spice levels, add-ons, modifiers and combo meals.",
      },
    ],
  },
  {
    id: "inventory",
    label: "Inventory & Warehouse",
    tagline: "Multi-branch stock, barcodes, batches & expiry",
    items: [
      {
        name: "Multi-Warehouse Management",
        desc: "Live stock across shops, depots and containers with inter-branch stock transfers.",
      },
      {
        name: "Barcode Generator & Printing",
        desc: "Generate custom SKU barcode stickers and scan items directly at POS or stock-take.",
      },
      {
        name: "Batch, Expiry & Serial Tracking",
        desc: "Track batch numbers, expiry alerts for pharmacies/FMCG and serials for electronics.",
      },
      {
        name: "Variants, Units & Pricing Tiers",
        desc: "Manage sizes, colors, unit conversions (box to piece) and wholesale/retail price lists.",
      },
      {
        name: "Inventory Insights",
        desc: "Spot dead stock, fast movers, low-stock alerts and automated reorder points.",
      },
    ],
  },
  {
    id: "purchase",
    label: "Purchasing & GRN",
    tagline: "Procurement, suppliers & returns",
    items: [
      {
        name: "Purchase Orders (PO)",
        desc: "Create supplier POs from low-stock alerts and track pending inbound deliveries.",
      },
      {
        name: "Goods Received Notes (GRN)",
        desc: "Verify received quantities, update cost prices, batches and warehouse stock automatically.",
      },
      {
        name: "Purchase Returns & Supplier Ledgers",
        desc: "Record damaged/rejected stock returns and track supplier payables and credit balances.",
      },
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    tagline: "Production runs, wastage & custom dashboards",
    items: [
      {
        name: "Production & BOM Management",
        desc: "Manage raw-material bills of materials (BOM), assembly orders and finished goods output.",
      },
      {
        name: "Wastage & Batch Costing",
        desc: "Log production scrap, wastage percentages and exact per-unit manufacturing cost.",
      },
      {
        name: "Custom Manufacturing Dashboards",
        desc: "Monitor factory throughput, batch yields, raw stock levels and project BOQ & labour.",
      },
    ],
  },
  {
    id: "crm",
    label: "CRM & Messaging",
    tagline: "Leads, pipelines, WhatsApp & SMS alerts",
    items: [
      {
        name: "Leads, Deals & Pipelines",
        desc: "Visual sales stages, follow-up tasks, activities and automated lead assignment.",
      },
      {
        name: "WhatsApp & Unified Inbox",
        desc: "Manage WhatsApp, Chatwoot and customer support tickets linked to order history.",
      },
      {
        name: "Text.lk SMS Alerts & Campaigns",
        desc: "Automatic SMS receipts, payment reminders, bulk SMS campaigns and follow-up sequences.",
      },
    ],
  },
  {
    id: "hrm",
    label: "HRM & Payroll",
    tagline: "Attendance, shifts, EPF/ETF & staff assets",
    items: [
      {
        name: "Attendance, Shifts & Leave",
        desc: "Track daily check-ins, shift rosters, overtime, leave balances and approvals.",
      },
      {
        name: "Payroll & Salary Revisions",
        desc: "Automated monthly salary runs, allowances, deductions, EPF/ETF/APIT & final settlements.",
      },
      {
        name: "Employees, Assets & Vehicles",
        desc: "Manage employee files, recruitment, appraisals, company assets, vehicles and clearance.",
      },
    ],
  },
  {
    id: "accounting",
    label: "Accounting & Finance",
    tagline: "Automated books, cheques & ledgers",
    items: [
      {
        name: "Automated Double-Entry Ledger",
        desc: "Every sale, GRN, return and expense posts straight to your chart of accounts.",
      },
      {
        name: "Cheques, Bills & Expenses",
        desc: "Track post-dated cheques (PDC), supplier bills, expense categories and capital reports.",
      },
      {
        name: "Aging & VAT-Ready Reports",
        desc: "Customer, supplier and distributor aging ledgers plus P&L, balance sheet and tax reports.",
      },
    ],
  },
];

export default function ModuleCatalog() {
  const [activeSuiteId, setActiveSuiteId] = useState("sales");
  const activeSuite =
    ERP_SUITES.find((suite) => suite.id === activeSuiteId) || ERP_SUITES[0];

  return (
    <section className="catalog section" id="capabilities">
      <div className="container">
        <div className="section-head section-head-split catalog-head">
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
          <div className="section-head-side" data-reveal>
            <p>
              Explore every module included inside CoDesk — from offline POS,
              restaurant KOT and barcode inventory to manufacturing, CRM, HRM
              payroll and automated accounting.
            </p>
            <button type="button" className="link-arrow" data-demo="demo">
              Request a full walkthrough
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div
          className="catalog-tabs"
          role="tablist"
          aria-label="ERP module suites"
        >
          {ERP_SUITES.map((suite) => {
            const isActive = suite.id === activeSuiteId;
            return (
              <button
                key={suite.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`catalog-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActiveSuiteId(suite.id)}
              >
                {suite.label}
              </button>
            );
          })}
        </div>

        <div className="catalog-meta">
          <strong>{activeSuite.label}</strong>
          <span>{activeSuite.tagline}</span>
        </div>

        <div className="catalog-grid" role="tabpanel">
          {activeSuite.items.map((item, idx) => (
            <div className="catalog-item" key={item.name}>
              <span className="catalog-item-num">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

