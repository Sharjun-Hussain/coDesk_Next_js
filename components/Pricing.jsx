"use client";

import { useState } from "react";
import { PLAN_ADDONS, PLANS } from "@/data/site";
import { ArrowUpRight, Check } from "./Icons";
import SplitText from "./SplitText";

const INCLUDED = [
  "Offline-first POS",
  "Live inventory",
  "Sales & stock reports",
  "Role-based access",
  "Daily backups",
  "Phone & email support",
];

export default function Pricing({ page = false }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="pricing section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="pricing-head">
          <div className="pricing-head-main">
            <span className="eyebrow" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              Pricing · LKR
            </span>
            <SplitText
              id="pricing-title"
              as={page ? "h1" : "h2"}
              text={
                page
                  ? "ERP and POS pricing.\nClear, in rupees."
                  : "Clear pricing.\nAll in rupees."
              }
              className="pricing-title"
            />
            <p className="pricing-sub" data-reveal>
              One subscription for <strong>sales, inventory, CRM, HRM and
              accounting</strong> - with offline POS, marketplace sync and
              support included, wherever you trade. Start free for 14 days. No
              credit card, no setup fee, no hidden line items.
            </p>
          </div>

          <aside className="pricing-brief" data-reveal>
            <span className="pricing-brief-kicker">Billing options</span>
            <strong>Start with 14 days free.</strong>
            <p>
              Choose monthly flexibility or save 20% with annual billing. Every
              plan is priced in Sri Lankan Rupees (LKR), so the number you see
              is the number you pay.
            </p>
            <div
              className="billing-toggle"
              role="group"
              aria-label="Billing period"
            >
              <button
                type="button"
                className={!annual ? "is-active" : ""}
                onClick={() => setAnnual(false)}
                aria-pressed={!annual}
              >
                Monthly
              </button>
              <button
                type="button"
                className={annual ? "is-active" : ""}
                onClick={() => setAnnual(true)}
                aria-pressed={annual}
              >
                Annual
                <span className="billing-save">−20%</span>
              </button>
            </div>
            <ul className="pricing-brief-facts">
              <li>
                <Check size={12} /> No credit card required
              </li>
              <li>
                <Check size={12} /> VAT-ready invoices
              </li>
              <li>
                <Check size={12} /> Cancel or change anytime
              </li>
            </ul>
            <button type="button" className="pricing-brief-link" data-demo="demo">
              Need a custom rollout? Talk to sales
              <ArrowUpRight size={14} />
            </button>
          </aside>
        </div>

        <div className="pricing-included" data-reveal>
          <span className="pricing-included-label">Included in every plan</span>
          <ul className="pricing-included-list">
            {INCLUDED.map((item) => (
              <li key={item}>
                <Check size={13} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="pricing-grid" data-reveal-group>
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <article
                className={`price-card reveal-item${plan.featured ? " is-featured" : ""}`}
                key={plan.name}
              >
                {plan.featured && (
                  <span className="price-badge">Most popular</span>
                )}

                <header className="price-head">
                  <h3>{plan.name}</h3>
                  <p>{plan.kicker}</p>
                </header>

                <div className="price">
                  {price === null ? (
                    <strong className="price-custom">Custom</strong>
                  ) : (
                    <>
                      <span className="price-currency">Rs</span>
                      <strong className="price-value" key={`${plan.name}-${annual}`}>
                        {price.toLocaleString("en-US")}
                      </strong>
                      <span className="price-period">/mo</span>
                    </>
                  )}
                </div>
                <p className="price-billing">
                  {price === null
                    ? "Tailored for multi-depot operations"
                    : annual
                      ? "Billed annually · 20% saved"
                      : "Billed monthly · cancel anytime"}
                </p>

                <button
                  type="button"
                  className={`btn btn-block ${plan.featured ? "btn-acid" : "btn-ghost"}`}
                  data-demo={plan.name === "Enterprise" ? "demo" : "trial"}
                  data-plan={plan.name}
                >
                  {plan.cta}
                </button>

                <ul className="price-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="price-check">
                        <Check size={12} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="price-addons-meta">
                  <span>{plan.extraBranch}</span>
                  <span>{plan.extraUser}</span>
                </div>
              </article>
            );
          })}
        </div>

        <p className="pricing-note" data-reveal>
          All prices are shown in Sri Lankan Rupees (LKR) per month, excluding
          applicable taxes. Annual plans are billed upfront for 12 months. Extra
          branches and team members can be added at any time.
        </p>

        <div className="pricing-addons" data-reveal>
          <div className="pricing-addons-head">
            <span>Flexible scaling</span>
            <strong>Add extra branches, team members &amp; modules anytime</strong>
          </div>
          <div className="pricing-addons-grid">
            {PLAN_ADDONS.map((addon) => (
              <div className="pricing-addon-item" key={addon.name}>
                <span className="pricing-addon-name">{addon.name}</span>
                <strong className="pricing-addon-price">{addon.price}</strong>
                <span className="pricing-addon-detail">{addon.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pricing-guarantee" data-reveal>
          {[
            "14-day free trial",
            "No credit card required",
            "Free guided migration",
            "Phone & email support",
          ].map((item) => (
            <span key={item}>
              <Check size={14} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
