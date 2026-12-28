"use client";

import { useEffect, useState } from "react";
import { INDUSTRIES } from "@/data/site";
import { ArrowUpRight, Check } from "./Icons";
import { ShopArt } from "./ShopArt";
import ShopStory from "./ShopStory";
import SplitText from "./SplitText";
import { useAutoTabs } from "./useAutoTabs";

/* One shop: the truck arrives, then its four steps. */
const STORY_MS = 8800;
const ROUTES = ["distribution", "furniture"]; // the truck goes out and comes back

export default function Industries() {
  const { ref, active, pick, onKeyDown, auto, visible } = useAutoTabs(INDUSTRIES.length, STORY_MS);

  // `run` counts how often the open shop has played; the truck turns round to go back.
  const [trip, setTrip] = useState({ at: 0, back: false, run: 0, first: true });
  if (trip.at !== active) setTrip({ at: active, back: active < trip.at, run: 0, first: false });

  // A shop the visitor picked stays open and plays again.
  useEffect(() => {
    if (auto || !visible) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setTimeout(
      () => setTrip((now) => ({ ...now, run: now.run + 1, first: false })),
      STORY_MS,
    );
    return () => clearTimeout(timer);
  }, [auto, visible, active, trip.run]);

  // The header menu can ask for one shop, from this page or another one.
  useEffect(() => {
    const open = () => {
      const index = INDUSTRIES.findIndex((item) => item.id === sessionStorage.getItem("industry"));
      sessionStorage.removeItem("industry");
      if (index >= 0) pick(index);
    };
    open();
    window.addEventListener("pick-industry", open);
    return () => window.removeEventListener("pick-industry", open);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // On phones the names are one long row: keep the open one in view.
  useEffect(() => {
    const row = ref.current.querySelector('[role="tablist"]');
    const tab = row.children[active];
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active, ref]);

  return (
    <section
      className="industries section"
      id="industries"
      aria-labelledby="industries-title"
    >
      <div className="container">
        <div className="section-head section-head-split street-head">
          <div>
            <SplitText
              id="industries-title"
              text={"One ERP.\nEvery industry."}
              className="section-title"
            />
          </div>
          <button type="button" className="link-arrow" data-demo="demo">
            Talk through your operation
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className={`street${visible ? "" : " is-paused"}`} ref={ref}>
          <div className="street-tabs" role="tablist" aria-label="Industries" onKeyDown={onKeyDown}>
            {INDUSTRIES.map((industry, index) => (
              <button
                key={industry.id}
                type="button"
                role="tab"
                id={`street-tab-${industry.id}`}
                aria-selected={index === active}
                aria-controls={`street-panel-${industry.id}`}
                tabIndex={index === active ? 0 : -1}
                className={`suites-tab${index === active ? " is-active" : ""}${
                  index === active && auto ? " is-filling" : ""
                }`}
                style={{ "--c": industry.color }}
                onClick={() => pick(index)}
              >
                {index === active && auto && <i className="suites-liquid" aria-hidden="true" />}
                {industry.short}
              </button>
            ))}
          </div>

          <div
            className="street-scene"
            style={{ "--at": active, "--n": INDUSTRIES.length }}
          >
            <div className="street-stars" aria-hidden="true" />
            {/* The names above do the same for the keyboard and screen readers. */}
            <div className="street-shops" aria-hidden="true">
              {INDUSTRIES.map((industry, index) => (
                <div
                  key={industry.id}
                  className={`street-shop${index === active ? " is-active" : ""}`}
                  onClick={() => pick(index)}
                >
                  <ShopArt id={industry.id}>
                    {index === active && <ShopStory id={industry.id} key={trip.run} />}
                  </ShopArt>
                  <span>{industry.short}</span>
                </div>
              ))}
            </div>
            <div className="street-road" aria-hidden="true">
              <i className="street-dashes" />
              <div className={`street-van${trip.back ? " is-back" : ""}`}>
                <div
                  className={[
                    "street-drive",
                    trip.first && "is-first",
                    trip.run === 0 && "is-driving",
                    ROUTES.includes(INDUSTRIES[active].id) && "is-route",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  key={`${active}-${trip.run}`}
                >
                  <svg viewBox="0 0 96 50">
                    <path className="street-beam" fill="#ffe37a" d="M92 27l74-9v32l-74-15z" />
                    <g className="street-body">
                      <path fill="#fff" d="M4 6h56v34H4z" />
                      <path fill="#ffd640" d="M60 14h18l14 14v12H60z" />
                      <path fill="#130c2e" d="M66 19h10l9 9H66z" />
                      <path fill="#6a2ff0" d="M12 18h38v8H12z" />
                    </g>
                    {[22, 74].map((x) => (
                      <g className="street-wheel" key={x}>
                        <circle cx={x} cy="41" r="8" fill="#150e33" stroke="#fff" strokeWidth="3" />
                        <path d={`M${x - 6} 41h12M${x} 35v12`} stroke="#9d93c4" strokeWidth="2" />
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {INDUSTRIES.map((industry, index) => (
            <div
              className="street-panel"
              key={industry.id}
              id={`street-panel-${industry.id}`}
              role="tabpanel"
              aria-labelledby={`street-tab-${industry.id}`}
              hidden={index !== active}
            >
              <div className="street-text">
                <h3>{industry.headline}</h3>
                <button
                  type="button"
                  className="link-arrow"
                  data-demo="demo"
                  data-plan={industry.short}
                >
                  See it for {industry.short.toLowerCase()}
                  <ArrowUpRight size={15} />
                </button>
              </div>
              <ol className="street-flow" key={index === active ? trip.run : 0}>
                {industry.flow.map((step, i) => (
                  <li className="street-step" key={step.label} style={{ "--t": `${2.7 + i * 1.7}s` }}>
                    <i aria-hidden="true">
                      <Check size={20} />
                    </i>
                    <strong>{step.label}</strong>
                    <span>{step.note}</span>
                  </li>
                ))}
                <li className="street-track" aria-hidden="true">
                  <b />
                </li>
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
