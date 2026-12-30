"use client";

import { useMemo, useState } from "react";
import { SAVINGS_DEFAULTS } from "@/data/site";
import { ArrowUpRight } from "./Icons";
import { usePricing } from "./PricingContext";
import SplitText from "./SplitText";

const formatRs = (value) =>
  `Rs ${Math.round(value).toLocaleString("en-US")}`;

export default function Savings() {
  const { typical } = usePricing();
  const planPrice = typical?.monthly ?? 0;
  const [locations, setLocations] = useState(SAVINGS_DEFAULTS.locations);
  const [orders, setOrders] = useState(SAVINGS_DEFAULTS.orders);

  const { hours, annual, payback, posHours, stockHours, booksHours } = useMemo(() => {
    const pos = Math.round(orders * 0.022);
    const stock = locations * 10;
    const books = Math.round(orders * 0.013 + locations * 8);
    const hoursSaved = pos + stock + books;
    const annualValue = hoursSaved * 12 * 1500;
    const planCost = planPrice * 12;
    const paybackDays = Math.max(
      1,
      Math.round((planCost / Math.max(annualValue, 1)) * 365),
    );
    return {
      hours: hoursSaved,
      annual: annualValue,
      payback: paybackDays,
      posHours: pos,
      stockHours: stock,
      booksHours: books,
    };
  }, [locations, orders, planPrice]);

  return (
    <section className="savings section" id="roi">
      <div className="container">
        <div className="section-head section-head-split savings-head">
          <div>
            <SplitText
              text={"Doing nothing\nhas a price."}
              className="section-title"
            />
          </div>

          <div className="section-head-side" data-reveal>
            <p>
              Every manual stock count, re-keyed invoice and late-month report
              costs hours you never get back. Adjust your operation below to see
              what CoDesk gives back.
            </p>
          </div>
        </div>

        <div className="savings-layout">
          <div className="savings-copy" data-reveal>
            <div className="savings-outputs">
              <div className="savings-output">
                <span>Hours saved / month</span>
                <strong>{hours.toLocaleString("en-US")} hrs</strong>
              </div>
              <div className="savings-output">
                <span>Annual value created</span>
                <strong>{formatRs(annual)}</strong>
              </div>
              <div className="savings-output">
                <span>Typical payback</span>
                <strong>{payback} days</strong>
              </div>
            </div>

            <div className="savings-breakdown">
              <div className="savings-breakdown-row">
                <div>
                  <strong>POS &amp; order sync</strong>
                  <span>Eliminates manual re-entry across counters &amp; channels</span>
                </div>
                <b>{posHours.toLocaleString("en-US")} hrs/mo</b>
              </div>
              <div className="savings-breakdown-row">
                <div>
                  <strong>Live stock &amp; transfers</strong>
                  <span>Instant branch counts and automated reorder points</span>
                </div>
                <b>{stockHours.toLocaleString("en-US")} hrs/mo</b>
              </div>
              <div className="savings-breakdown-row">
                <div>
                  <strong>Auto-posted accounting</strong>
                  <span>Sales, purchases and payments reconciled automatically</span>
                </div>
                <b>{booksHours.toLocaleString("en-US")} hrs/mo</b>
              </div>
            </div>

            <p className="savings-disclaimer">
              Estimate assumes 2.1 minutes saved per order and 18 hours/month per
              location, valued at Rs 1,500/hour. Actual savings depend on workflow.
            </p>
          </div>

          <div className="savings-controls" data-reveal>
            <div className="range-field">
              <div className="range-label">
                <label htmlFor="locations">Locations / branches</label>
                <output htmlFor="locations">{locations}</output>
              </div>
              <input
                id="locations"
                className="slider"
                style={{ "--fill": `${((locations - 1) / 24) * 100}%` }}
                type="range"
                min="1"
                max="25"
                step="1"
                value={locations}
                onChange={(event) => setLocations(Number(event.target.value))}
                aria-valuetext={`${locations} locations`}
              />
              <div className="range-scale">
                <span>1 location</span>
                <span>25 locations</span>
              </div>
            </div>

            <div className="range-field">
              <div className="range-label">
                <label htmlFor="orders">Orders per month</label>
                <output htmlFor="orders">{orders.toLocaleString("en-US")}</output>
              </div>
              <input
                id="orders"
                className="slider"
                style={{ "--fill": `${((orders - 1000) / 49000) * 100}%` }}
                type="range"
                min="1000"
                max="50000"
                step="500"
                value={orders}
                onChange={(event) => setOrders(Number(event.target.value))}
                aria-valuetext={`${orders} orders per month`}
              />
              <div className="range-scale">
                <span>1,000 / mo</span>
                <span>50,000 / mo</span>
              </div>
            </div>

            <div className="savings-result">
              <span className="savings-result-label">CoDesk pays for itself in</span>
              <strong>{payback} days</strong>
              <span className="savings-result-note">
                {typical && `Based on the ${typical.name} plan at ${formatRs(typical.monthly)}/month.`}
              </span>
            </div>

            <button
              type="button"
              className="mod-btn"
              data-demo="demo"
            >
              Get a tailored ROI report
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
