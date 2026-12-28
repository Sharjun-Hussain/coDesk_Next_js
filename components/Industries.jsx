"use client";

import { INDUSTRIES } from "@/data/site";
import { ArrowUpRight, Check } from "./Icons";
import SplitText from "./SplitText";
import { useAutoTabs } from "./useAutoTabs";

/* Each shop is drawn on a 160 x 150 plot. `.w` is a window that lights up. */
const SHOPS = {
  pharmacy: (
    <>
      <path className="wall" fill="#1fa37b" d="M20 40h120v110H20z" />
      <path fill="#fff" d="M10 34h140v16H10z" />
      <circle cx="80" cy="22" r="20" fill="#fff" />
      <path fill="#e0245e" d="M75 10h10v7h7v10h-7v7H75v-7h-7V17h7z" />
      <path className="w" d="M32 64h42v44H32zM86 64h42v22H86z" />
      <path fill="#0c5c44" d="M88 98h38v52H88z" />
    </>
  ),
  manufacturing: (
    <>
      <path fill="#8b93c9" d="M112 10h16v60h-16z" />
      <g className="smoke" fill="#d7daf5">
        <circle cx="120" cy="2" r="7" />
        <circle cx="120" cy="2" r="7" />
        <circle cx="120" cy="2" r="7" />
      </g>
      <path className="wall" fill="#4c5bd4" d="M12 150V74l34-24v24l34-24v24l34-24v24h34v76z" />
      <path className="w" d="M26 90h24v18H26zM60 90h24v18H60zM94 90h24v18H94z" />
      <path fill="#2a338a" d="M56 120h48v30H56z" />
    </>
  ),
  distribution: (
    <>
      <path className="wall" fill="#ef7d22" d="M8 52l72-26 72 26v98H8z" />
      <path className="w" d="M58 46h44v14H58z" />
      <path fill="#8f430a" d="M22 80h50v70H22zM88 80h50v70H88z" />
      <path fill="#b9601c" d="M22 90h50v4H22zM22 104h50v4H22zM88 90h50v4H88z" />
      <path fill="#ffd9a8" d="M96 128h16v22H96zM114 134h16v16h-16z" />
    </>
  ),
  retail: (
    <>
      <path className="wall" fill="#d92b6a" d="M12 34h136v116H12z" />
      <path fill="#ffd640" d="M34 12h92v24H34z" />
      <path fill="#150e33" d="M48 21h64v6H48z" />
      <path fill="#fff" d="M4 52h152l-8 24H12z" />
      <path fill="#ff7aa8" d="M23 52h19l-4 24H20zM61 52h19v24H61zM99 52h19l2 24h-19zM137 52h19l-8 24h-9z" />
      <path className="w" d="M22 88h62v40H22z" />
      <path fill="#7d0f38" d="M98 88h38v62H98z" />
    </>
  ),
  ecommerce: (
    <>
      <path className="wall" fill="#8a45ff" d="M26 24h108v126H26z" />
      <path className="w" d="M38 38h84v52H38z" />
      <path fill="#fff" d="M62 52h36l-5 20H67z" />
      <circle cx="71" cy="79" r="4" fill="#fff" />
      <circle cx="90" cy="79" r="4" fill="#fff" />
      <path fill="#4a16a8" d="M38 100h40v50H38z" />
      <path fill="#e2b071" d="M88 122h30v28H88z" />
      <path fill="#b98243" d="M100 122h6v28h-6z" />
    </>
  ),
  wholesale: (
    <>
      <path className="wall" fill="#17a2b8" d="M6 58C40 30 120 30 154 58v92H6z" />
      <path className="w" d="M20 68h32v18H20zM64 68h32v18H64zM108 68h32v18h-32z" />
      <path fill="#0b5a68" d="M36 98h88v52H36z" />
      <path fill="#ffd640" d="M44 128h22v22H44zM68 128h22v22H68zM56 105h22v22H56z" />
    </>
  ),
};

export default function Industries() {
  const { ref, active, pick, onKeyDown, visible } = useAutoTabs(INDUSTRIES.length, 6500);

  return (
    <section
      className="industries section"
      id="industries"
      aria-labelledby="industries-title"
    >
      <div className="container">
        <div className="section-head section-head-split street-head">
          <div>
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
          <button type="button" className="link-arrow" data-demo="demo">
            Talk through your operation
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className={`street${visible ? "" : " is-paused"}`} ref={ref}>
          <div
            className="street-scene"
            style={{ "--at": active, "--n": INDUSTRIES.length }}
          >
            <div className="street-stars" aria-hidden="true" />
            <div
              className="street-shops"
              role="tablist"
              aria-label="Industries"
              onKeyDown={onKeyDown}
            >
              {INDUSTRIES.map((industry, index) => (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  id={`street-tab-${industry.id}`}
                  aria-selected={index === active}
                  aria-controls={`street-panel-${industry.id}`}
                  tabIndex={index === active ? 0 : -1}
                  className={`street-shop${index === active ? " is-active" : ""}`}
                  onClick={() => pick(index)}
                >
                  <svg viewBox="0 -14 160 164" aria-hidden="true">
                    {SHOPS[industry.id]}
                  </svg>
                  <span>{industry.short}</span>
                </button>
              ))}
            </div>
            <div className="street-road" aria-hidden="true">
              <svg className="street-van" viewBox="0 0 96 50" key={`van-${active % 2}`}>
                <path fill="#fff" d="M4 6h56v34H4z" />
                <path fill="#ffd640" d="M60 14h18l14 14v12H60z" />
                <path fill="#130c2e" d="M66 19h10l9 9H66z" />
                <path fill="#6a2ff0" d="M12 18h38v8H12z" />
                <circle cx="22" cy="41" r="8" fill="#150e33" stroke="#fff" strokeWidth="3" />
                <circle cx="74" cy="41" r="8" fill="#150e33" stroke="#fff" strokeWidth="3" />
              </svg>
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
              <ol className="street-flow">
                {industry.flow.map((step, i) => (
                  <li key={step.label} style={{ "--t": `${0.4 + i * 1.1}s` }}>
                    <i aria-hidden="true">
                      <Check size={20} />
                    </i>
                    <strong>{step.label}</strong>
                    <span>{step.note}</span>
                  </li>
                ))}
                <span className="street-parcel" aria-hidden="true" />
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
