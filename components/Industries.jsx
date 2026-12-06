"use client";

import { useState } from "react";
import { INDUSTRIES } from "@/data/site";
import {
  ArrowUpRight,
  Cart,
  Check,
  Factory,
  Pharmacy,
  Store,
  Truck,
  Warehouse,
} from "./Icons";
import SplitText from "./SplitText";

const ICONS = {
  pharmacy: Pharmacy,
  manufacturing: Factory,
  distribution: Truck,
  retail: Store,
  ecommerce: Cart,
  wholesale: Warehouse,
};

export default function Industries() {
  const [openIds, setOpenIds] = useState([INDUSTRIES[0].id]);

  const toggle = (id) => {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section
      className="industries section"
      id="industries"
      aria-labelledby="industries-title"
    >
      <div className="container">
        <div className="ind-head">
          <div className="ind-head-main">
            <span className="eyebrow" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              Industries
            </span>
            <SplitText
              id="industries-title"
              text={"One ERP.\nEvery industry."}
              className="section-title"
            />
          </div>

          <div className="ind-head-side" data-reveal>
            <p>
              Pharmacy, manufacturing, distribution, retail, wholesale or
              e-commerce — CoDesk adapts to the way you sell, stock, produce and
              account.
            </p>

            <div className="ind-head-meta">
              <span>06 industries</span>
              <span>One shared ledger</span>
            </div>

            <button type="button" className="link-arrow" data-demo="demo">
              Talk through your operation
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div className="ind-list-cap" aria-hidden="true">
          <span>Industry index</span>
          <span>Select a row to open the workflow</span>
        </div>

        <ul className="ind-list" data-reveal-group>
          {INDUSTRIES.map((industry) => {
            const open = openIds.includes(industry.id);
            const Icon = ICONS[industry.icon] ?? Factory;

            return (
              <li
                className="ind-item reveal-item"
                key={industry.id}
                data-open={open}
              >
                <button
                  id={`ind-trigger-${industry.id}`}
                  className="ind-trigger"
                  type="button"
                  aria-expanded={open}
                  aria-controls={`ind-panel-${industry.id}`}
                  onClick={() => toggle(industry.id)}
                >
                  <span className="ind-num">{industry.number}</span>

                  <span className="ind-name">
                    <span className="ind-name-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <span className="ind-name-text">{industry.name}</span>
                  </span>

                  <span className="ind-tag">{industry.tag}</span>

                  <span className="ind-toggle" aria-hidden="true" />
                </button>

                <div
                  className="ind-panel"
                  id={`ind-panel-${industry.id}`}
                  role="region"
                  aria-labelledby={`ind-trigger-${industry.id}`}
                  inert={!open}
                >
                  <div className="ind-panel-clip">
                    <div className="ind-panel-inner">
                      <div className="ind-sheet">
                        <span className="ind-sheet-kicker">
                          <span className="ind-sheet-icon" aria-hidden="true">
                            <Icon size={14} />
                          </span>
                          {industry.number} / {industry.name}
                        </span>

                        <h3>{industry.headline}</h3>

                        <div className="ind-sheet-body">
                          <p>{industry.body}</p>

                          <ul className="ind-points">
                            {industry.points.map((point) => (
                              <li key={point}>
                                <Check size={13} />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="ind-flow">
                          <div className="ind-flow-head">
                            <span>Core workflow</span>
                            <b>
                              {String(industry.flow.length).padStart(2, "0")}{" "}
                              steps
                            </b>
                          </div>

                          <ol className="ind-flow-steps">
                            {industry.flow.map((step, stepIndex) => (
                              <li className="ind-flow-step" key={step.label}>
                                <span className="ind-flow-num">
                                  {String(stepIndex + 1).padStart(2, "0")}
                                </span>
                                <strong>{step.label}</strong>
                                <span className="ind-flow-note">
                                  {step.note}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="ind-sheet-foot">
                          <div className="ind-modules">
                            <span className="ind-modules-label">
                              Modules in play
                            </span>
                            {industry.modules.map((module) => (
                              <span className="ind-module" key={module}>
                                {module}
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            className="link-arrow ind-sheet-cta"
                            data-demo="demo"
                            data-plan={industry.short}
                          >
                            See a live {industry.short.toLowerCase()} walkthrough
                            <ArrowUpRight size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="ind-note" data-reveal>
          <p>
            <strong>Different operation?</strong> If you sell, stock, produce or
            deliver, we can map CoDesk to your workflow — not the other way
            around.
          </p>
          <button type="button" className="link-arrow" data-demo="demo">
            Talk to a solutions specialist
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
