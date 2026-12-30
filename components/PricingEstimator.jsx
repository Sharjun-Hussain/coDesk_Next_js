"use client";

import { useState } from "react";
import { formatRs } from "@/data/pricing";
import CountTo from "./CountTo";
import { ArrowUpRight, Store, Truck } from "./Icons";
import { usePricing } from "./PricingContext";
import SplitText from "./SplitText";

/* Shops and people start with what the plan includes. */
const START = { branches: 2, users: 3, stores: 1 };

export default function PricingEstimator() {
  const { estimator: plans, saving, trialDays } = usePricing();
  const [chosen, setChosen] = useState(plans.length > 1 ? plans[1].name : plans[0]?.name);
  const [annual, setAnnual] = useState(true);
  const [amounts, setAmounts] = useState(START);

  const plan = plans.find(({ name }) => name === chosen) || plans[0];
  if (!plan) return null;

  const base = annual ? plan.annual : plan.monthly;
  const rows = plan.extras.map((extra) => {
    const unlimited = extra.included < 0;
    const floor = extra.id === "branches" || extra.id === "users" ? 1 : 0;
    const value = Math.min(extra.max, Math.max(floor, amounts[extra.id] ?? extra.included));
    const more = unlimited ? 0 : Math.max(0, value - extra.included);
    const unit = (annual ? extra.annual : extra.monthly) || 0;
    return { ...extra, unlimited, floor, value, more, unit, cost: more * unit };
  });
  const total = base + rows.reduce((sum, row) => sum + row.cost, 0);
  const saved = annual
    ? rows.reduce((sum, row) => sum + row.more * ((row.monthly || 0) - (row.annual || 0)), plan.monthly - plan.annual) * 12
    : 0;
  const valueOf = (id) => rows.find((row) => row.id === id)?.value || 0;

  const handlePlanChange = (name) => {
    setChosen(name);
    const next = plans.find((item) => item.name === name);
    setAmounts((current) => {
      const result = { ...current };
      for (const { id, included } of next.extras) result[id] = Math.max(result[id] ?? 0, included, 0);
      return result;
    });
  };

  // Something the plan already covers needs no slider, except shops and people.
  const sliders = rows
    .filter((row) => !row.unlimited || row.floor === 1)
    .map((row) => [
      `est-${row.id}`,
      row.label,
      row.unlimited ? "Unlimited" : row.included > 0 ? `${row.included} included` : `${formatRs(row.unit)} each`,
      row.value,
      (value) => setAmounts((current) => ({ ...current, [row.id]: value })),
      row.floor,
      row.max,
    ]);
  const lines = [
    [`${plan.name} plan`, formatRs(base)],
    ...rows.map((row) => (row.unlimited ? [row.covered || row.label, "Included"] : [`${row.more} ${row.line}`, formatRs(row.cost)])),
  ];

  return (
    <section className="est section" id="estimator">
      <div className="container">
        <SplitText text="Build your price." className="section-title" />
        <div className="est-grid">
          <div className="est-play">
            <div className="est-town" aria-hidden="true">
              <div className="est-shops">
                {Array.from({ length: valueOf("branches") }, (_, i) => (
                  <i key={i}>
                    <Store size={30} />
                  </i>
                ))}
              </div>
              <div className="est-people">
                {Array.from({ length: valueOf("users") }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <div className="est-vans">
                {Array.from({ length: valueOf("dms") }, (_, i) => (
                  <i key={i}>
                    <Truck size={24} />
                  </i>
                ))}
              </div>
            </div>

            <div className="est-sliders">
              {sliders.map(([id, label, note, value, set, min, max]) => (
                <div key={id}>
                  <label htmlFor={id}>
                    {label} <small>{note}</small>
                  </label>
                  <output htmlFor={id}>{value}</output>
                  <input
                    id={id}
                    className="slider"
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    disabled={max <= min}
                    style={{ "--fill": `${max > min ? ((value - min) / (max - min)) * 100 : 100}%` }}
                    onChange={(event) => set(Number(event.target.value))}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="est-bill">
            <div className="plans-toggle" role="group" aria-label="Plan">
              {plans.map(({ name }) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={plan.name === name}
                  onClick={() => handlePlanChange(name)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="plans-toggle" role="group" aria-label="Billing period">
              <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>
                Monthly
              </button>
              <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>
                Annual {saving > 0 && <b>-{saving}%</b>}
              </button>
            </div>
            <dl>
              {lines.map(([label, amount]) => (
                <div key={label.replace(/^\d+ /, "")}>
                  <dt>{label}</dt>
                  <dd>{amount}</dd>
                </div>
              ))}
            </dl>
            <p className="est-total">
              <CountTo value={total} /> /month
            </p>
            {saved > 0 && (
              <p className="est-save">You save {formatRs(saved)} a year</p>
            )}
            <button type="button" className="mod-btn" data-demo="trial" data-plan={plan.name}>
              Start free for {trialDays} days
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
