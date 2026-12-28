"use client";

import Link from "next/link";
import { useState } from "react";
import { PLAN_ADDONS, PLANS } from "@/data/site";
import CountTo from "./CountTo";
import { ArrowRight, Check, Store, Users } from "./Icons";
import SplitText from "./SplitText";

const INCLUDED = [
  "Offline-first POS",
  "Live inventory",
  "Sales & stock reports",
  "Role-based access",
  "Daily backups",
  "Phone & email support",
];

const TONES = { Launch: "is-white", Scale: "is-purple", Enterprise: "is-dark" };

export default function Pricing({ page = false }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="plans section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="plans-head">
          <div>
            <SplitText
              id="pricing-title"
              text={page ? "Pick your plan." : "Clear pricing.\nAll in rupees."}
              className="section-title"
            />
          </div>
          <div className="plans-toggle" role="group" aria-label="Billing period">
            <button type="button" onClick={() => setAnnual(false)} aria-pressed={!annual}>
              Monthly
            </button>
            <button type="button" onClick={() => setAnnual(true)} aria-pressed={annual}>
              Annual <b>-20%</b>
            </button>
          </div>
        </div>

        <div className="plans-grid">
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <article className={`plan ${TONES[plan.name]}`} key={plan.name}>
                {plan.featured && <span className="plan-badge">Most popular</span>}
                <h3>{plan.name}</h3>
                <p>{plan.kicker}</p>
                <div className="plan-price">
                  {price === null ? <strong>Custom</strong> : <CountTo value={price} />}
                  {price !== null && <span>/month</span>}
                </div>
                <small>
                  {price === null
                    ? "A price made for you"
                    : annual
                      ? "Paid once a year. You save 20%."
                      : "Paid every month. Cancel anytime."}
                </small>
                <button
                  type="button"
                  className="mod-btn"
                  data-demo={plan.name === "Enterprise" ? "demo" : "trial"}
                  data-plan={plan.name}
                >
                  {plan.cta}
                </button>
                <div className="plan-size">
                  {[
                    [Store, plan.branches],
                    [Users, plan.users],
                  ].map(([Icon, [included, more]]) => (
                    <div key={included}>
                      <Icon size={22} />
                      <b>{included}</b>
                      <span>{more}</span>
                    </div>
                  ))}
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={18} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {!page && (
          <div className="plans-compare">
            <Link className="mod-btn" href="/pricing#compare">
              See full comparison
              <ArrowRight size={18} />
            </Link>
          </div>
        )}

        <div className="plans-included">
          <h3>In every plan</h3>
          <ul>
            {INCLUDED.map((item) => (
              <li key={item}>
                <Check size={18} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="plans-extra-title">Add more anytime</h3>
        <ul className="plans-extra">
          {PLAN_ADDONS.map((addon) => (
            <li key={addon.name}>
              <span>{addon.name}</span>
              <strong>{addon.price}</strong>
              <p>{addon.detail}</p>
            </li>
          ))}
        </ul>

        <p className="plans-note">
          Prices are in Sri Lankan rupees per month, without taxes. Annual plans are paid upfront
          for 12 months. 14 days free, no credit card.
        </p>
      </div>
    </section>
  );
}
