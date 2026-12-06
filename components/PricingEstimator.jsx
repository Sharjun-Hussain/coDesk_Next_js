"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "./Icons";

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

  return (
    <section className="estimator-section section" id="estimator">
      <div className="container">
        <div className="section-head section-head-split estimator-head">
          <div>
            <span className="eyebrow eyebrow-on-dark">
              <span className="eyebrow-mark" aria-hidden="true" />
              Estimate your bill
            </span>
            <h2 className="section-title">
              Calculate your exact
              <br />
              monthly LKR total.
            </h2>
          </div>
          <div className="section-head-side">
            <p>
              No guesswork when adding branches or staff. Pick your base plan
              and adjust your team size below to see the exact monthly total.
            </p>
          </div>
        </div>

        <div className="estimator-grid">
          <div className="estimator-controls">
            <div className="estimator-row-switches">
              <div className="estimator-switch-group">
                <span className="estimator-label">Base plan</span>
                <div className="estimator-seg" role="group" aria-label="Base plan">
                  {["Launch", "Scale"].map((name) => (
                    <button
                      key={name}
                      type="button"
                      className={plan === name ? "is-active" : ""}
                      onClick={() => handlePlanChange(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="estimator-switch-group">
                <span className="estimator-label">Billing cycle</span>
                <div className="estimator-seg" role="group" aria-label="Billing cycle">
                  <button
                    type="button"
                    className={!annual ? "is-active" : ""}
                    onClick={() => setAnnual(false)}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    className={annual ? "is-active" : ""}
                    onClick={() => setAnnual(true)}
                  >
                    Annual (−20%)
                  </button>
                </div>
              </div>
            </div>

            <div className="estimator-sliders">
              <div className="range-field">
                <div className="range-label">
                  <label htmlFor="est-branches">
                    Branches / outlets{" "}
                    <small>({breakdown.cfg.includedBranches} included)</small>
                  </label>
                  <output htmlFor="est-branches">{branches}</output>
                </div>
                <input
                  id="est-branches"
                  type="range"
                  min={1}
                  max={15}
                  step={1}
                  value={branches}
                  onChange={(e) => setBranches(Number(e.target.value))}
                />
              </div>

              <div className="range-field">
                <div className="range-label">
                  <label htmlFor="est-users">
                    Team members / users{" "}
                    <small>({breakdown.cfg.includedUsers} included)</small>
                  </label>
                  <output htmlFor="est-users">{users}</output>
                </div>
                <input
                  id="est-users"
                  type="range"
                  min={1}
                  max={40}
                  step={1}
                  value={users}
                  onChange={(e) => setUsers(Number(e.target.value))}
                />
              </div>

              <div className="range-field">
                <div className="range-label">
                  <label htmlFor="est-dms">
                    CoDesk DMS field reps{" "}
                    <small>(Rs 3,500 / rep)</small>
                  </label>
                  <output htmlFor="est-dms">{dmsReps}</output>
                </div>
                <input
                  id="est-dms"
                  type="range"
                  min={0}
                  max={15}
                  step={1}
                  value={dmsReps}
                  onChange={(e) => setDmsReps(Number(e.target.value))}
                />
              </div>

              {!breakdown.cfg.ecommerceIncluded && (
                <div className="range-field">
                  <div className="range-label">
                    <label htmlFor="est-stores">
                      E-commerce stores{" "}
                      <small>(Shopify / Woo / Daraz · Rs 1,500 / store)</small>
                    </label>
                    <output htmlFor="est-stores">{stores}</output>
                  </div>
                  <input
                    id="est-stores"
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={stores}
                    onChange={(e) => setStores(Number(e.target.value))}
                  />
                </div>
              )}
            </div>
          </div>

          <aside className="estimator-summary">
            <div className="estimator-summary-head">
              <span>Monthly breakdown</span>
              <strong>{plan} Plan</strong>
            </div>

            <div className="estimator-lines">
              <div className="estimator-line">
                <span>
                  {plan} base ({annual ? "annual rate" : "monthly"})
                </span>
                <b>{formatRs(breakdown.base)}</b>
              </div>
              <div className="estimator-line">
                <span>
                  Extra branches ({breakdown.extraBranches} ×{" "}
                  {formatRs(breakdown.cfg.extraBranch)})
                </span>
                <b>{formatRs(breakdown.branchCost)}</b>
              </div>
              <div className="estimator-line">
                <span>
                  Extra team members ({breakdown.extraUsers} ×{" "}
                  {formatRs(breakdown.cfg.extraUser)})
                </span>
                <b>{formatRs(breakdown.userCost)}</b>
              </div>
              <div className="estimator-line">
                <span>CoDesk DMS field reps ({dmsReps} × Rs 3,500)</span>
                <b>{formatRs(breakdown.dmsCost)}</b>
              </div>
              <div className="estimator-line">
                <span>E-commerce channel sync</span>
                <b>
                  {breakdown.cfg.ecommerceIncluded
                    ? "Included"
                    : formatRs(breakdown.ecomCost)}
                </b>
              </div>
            </div>

            <div className="estimator-total">
              <div>
                <span>Estimated monthly total</span>
                {breakdown.annualSavingsPerYear > 0 && (
                  <small>
                    Saves {formatRs(breakdown.annualSavingsPerYear)}/year on annual
                  </small>
                )}
              </div>
              <strong>
                {formatRs(breakdown.total)}
                <span>/mo</span>
              </strong>
            </div>

            <button
              type="button"
              className="btn btn-acid btn-lg btn-block"
              data-demo="trial"
              data-plan={plan}
            >
              Start 14-day free trial
              <ArrowUpRight size={17} />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

