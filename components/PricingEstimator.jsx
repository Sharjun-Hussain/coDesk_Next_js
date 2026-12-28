"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Store, Truck } from "./Icons";
import SplitText from "./SplitText";

const PLAN_CONFIG = {
  Launch: {
    monthly: 7500,
    annual: 6000,
    includedBranches: 1,
    includedUsers: 3,
    extraBranch: 2500,
    extraUser: 800,
    ecommerceIncluded: false,
    ecommercePerStore: 1500,
  },
  Scale: {
    monthly: 16500,
    annual: 13200,
    includedBranches: 3,
    includedUsers: 10,
    extraBranch: 2000,
    extraUser: 650,
    ecommerceIncluded: true,
    ecommercePerStore: 0,
  },
};

const formatRs = (amount) => `Rs ${Math.round(amount).toLocaleString("en-US")}`;

export default function PricingEstimator() {
  const [plan, setPlan] = useState("Scale");
  const [annual, setAnnual] = useState(true);
  const [branches, setBranches] = useState(3);
  const [users, setUsers] = useState(10);
  const [dmsReps, setDmsReps] = useState(0);
  const [stores, setStores] = useState(1);

  const breakdown = useMemo(() => {
    const cfg = PLAN_CONFIG[plan];
    const base = annual ? cfg.annual : cfg.monthly;
    const extraBranches = Math.max(0, branches - cfg.includedBranches);
    const extraUsers = Math.max(0, users - cfg.includedUsers);
    const branchCost = extraBranches * cfg.extraBranch;
    const userCost = extraUsers * cfg.extraUser;
    const dmsCost = dmsReps * 3500;
    const ecomCost = cfg.ecommerceIncluded ? 0 : stores * cfg.ecommercePerStore;
    const total = base + branchCost + userCost + dmsCost + ecomCost;

    const monthlyEquivalentBase = cfg.monthly;
    const annualSavingsPerYear = annual
      ? (monthlyEquivalentBase - cfg.annual) * 12
      : 0;

    return {
      cfg,
      base,
      extraBranches,
      extraUsers,
      branchCost,
      userCost,
      dmsCost,
      ecomCost,
      total,
      annualSavingsPerYear,
    };
  }, [plan, annual, branches, users, dmsReps, stores]);

  const handlePlanChange = (nextPlan) => {
    setPlan(nextPlan);
    const cfg = PLAN_CONFIG[nextPlan];
    if (branches < cfg.includedBranches) setBranches(cfg.includedBranches);
    if (users < cfg.includedUsers) setUsers(cfg.includedUsers);
  };

  const { cfg } = breakdown;
  const sliders = [
    ["est-branches", "Shops", `${cfg.includedBranches} included`, branches, setBranches, 1, 15],
    ["est-users", "People", `${cfg.includedUsers} included`, users, setUsers, 1, 40],
    ["est-dms", "Van sales reps", "Rs 3,500 each", dmsReps, setDmsReps, 0, 15],
    !cfg.ecommerceIncluded && ["est-stores", "Online stores", "Rs 1,500 each", stores, setStores, 0, 4],
  ].filter(Boolean);
  const lines = [
    [`${plan} plan`, formatRs(breakdown.base)],
    [`${breakdown.extraBranches} extra shops`, formatRs(breakdown.branchCost)],
    [`${breakdown.extraUsers} extra people`, formatRs(breakdown.userCost)],
    [`${dmsReps} van sales reps`, formatRs(breakdown.dmsCost)],
    ["Online store sync", cfg.ecommerceIncluded ? "Included" : formatRs(breakdown.ecomCost)],
  ];

  return (
    <section className="est section" id="estimator">
      <div className="container">
        <SplitText text="Build your price." className="section-title" />
        <div className="est-grid">
          <div className="est-play">
            <div className="est-town" aria-hidden="true">
              <div className="est-shops">
                {Array.from({ length: branches }, (_, i) => (
                  <i key={i}>
                    <Store size={30} />
                  </i>
                ))}
              </div>
              <div className="est-people">
                {Array.from({ length: users }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <div className="est-vans">
                {Array.from({ length: dmsReps }, (_, i) => (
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
                    style={{ "--fill": `${((value - min) / (max - min)) * 100}%` }}
                    onChange={(event) => set(Number(event.target.value))}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="est-bill">
            <div className="plans-toggle" role="group" aria-label="Plan">
              {["Launch", "Scale"].map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={plan === name}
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
                Annual <b>-20%</b>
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
              <strong key={breakdown.total}>{formatRs(breakdown.total)}</strong> /month
            </p>
            {breakdown.annualSavingsPerYear > 0 && (
              <p className="est-save">You save {formatRs(breakdown.annualSavingsPerYear)} a year</p>
            )}
            <button type="button" className="mod-btn" data-demo="trial" data-plan={plan}>
              Start free for 14 days
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
