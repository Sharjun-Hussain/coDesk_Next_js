"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, Play } from "./Icons";
import Logo from "./Logo";

const BARS = [32, 46, 38, 58, 50, 66, 56, 78, 64, 86, 72, 92, 80, 88, 76, 96, 88, 100];

const FEED = [
  { label: "Invoice #10428 paid", meta: "Northline · 2m ago", tone: "good" },
  { label: "PO-2291 received", meta: "Warehouse 02 · 9m ago", tone: "neutral" },
  { label: "Low stock · Arabica 1kg", meta: "SKU-2291 · 4 left", tone: "warn" },
];

export default function Hero() {
  const rootRef = useRef(null);
  const played = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });

      timeline
        .from(".hero-eyebrow", { y: 22, autoAlpha: 0, duration: 0.7 }, 0)
        .from(
          ".hero-line-inner",
          { yPercent: 116, rotate: 2.5, duration: 1.15, stagger: 0.085 },
          0.05,
        )
        .from(".hero-sub", { y: 26, autoAlpha: 0, duration: 0.85 }, 0.42)
        .from(".hero-actions > *", { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 0.52)
        .from(".hero-trust", { y: 18, autoAlpha: 0, duration: 0.7 }, 0.66)
        .from(
          ".hero-visual",
          { y: 64, autoAlpha: 0, rotateX: 9, scale: 0.965, duration: 1.2 },
          0.3,
        )
        .from(".hv-bar", { scaleY: 0, transformOrigin: "bottom", duration: 0.75, stagger: 0.024 }, 0.75)
        .from(".hv-line", { strokeDashoffset: 460, duration: 1.3, ease: "power2.inOut" }, 0.85)
        .from(
          ".hv-float",
          { y: 18, scale: 0.85, autoAlpha: 0, duration: 0.55, stagger: 0.08 },
          0.95,
        )
        .from(".hero-orbit", { scale: 0.7, autoAlpha: 0, rotate: -40, duration: 0.9 }, 1)
        .from(".hero-foot > *", { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.06 }, 0.9);

      const play = () => {
        if (played.current) return;
        played.current = true;
        timeline.play(0);
      };

      if (document.documentElement.dataset.codeskReady === "1") play();
      window.addEventListener("codesk:ready", play);
      const fallback = window.setTimeout(play, 3400);
      return () => {
        window.removeEventListener("codesk:ready", play);
        window.clearTimeout(fallback);
        timeline.kill();
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={rootRef}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-lines" />
        <div className="hero-glow hero-glow-a" />
        <div className="hero-glow hero-glow-b" />
        <div className="hero-watermark">CODESK</div>
      </div>

      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span>CoDesk Cloud ERP</span>
            <span className="hero-eyebrow-divider" aria-hidden="true" />
            <span className="hero-eyebrow-muted">Built for Sri Lankan SMEs &amp; growing teams</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">Run the whole</span>
            </span>
            <span className="hero-line hero-line-accent">
              <span className="hero-line-inner">
                <em>operation.</em>
                <span className="hero-title-mark" aria-hidden="true">
                  <svg viewBox="0 0 120 22" fill="none">
                    <path
                      d="M2 15c28-9 59-11 116-6"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner">Not the chaos.</span>
            </span>
          </h1>

          <p className="hero-sub">
            All-in-one cloud ERP for retail, wholesale and distribution —
            uniting POS &amp; sales, inventory, CRM, HR &amp; payroll, and
            accounting with Shopify, WooCommerce and Daraz sync.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-acid btn-lg" data-demo="trial" data-magnetic>
              Start free trial
              <ArrowUpRight size={18} />
            </button>
            <button type="button" className="btn btn-ghost btn-lg" data-demo="demo" data-magnetic>
              <span className="btn-play" aria-hidden="true">
                <Play size={12} />
              </span>
              See CoDesk in action
            </button>
          </div>

          <div className="hero-trust">
            <div className="hero-avatars" aria-hidden="true">
              <span style={{ background: "#8f5bff" }}>DP</span>
              <span style={{ background: "#FF7A45" }}>AF</span>
              <span style={{ background: "#9AA8FF" }}>RK</span>
              <span style={{ background: "#F2F1EC" }}>+2k</span>
            </div>
            <p>
              <strong>2,400+ operators</strong> run their business on CoDesk.
              <span>14-day trial · no credit card.</span>
            </p>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-visual" data-tilt>
            <div className="hv-frame">
              <div className="hv-topbar">
                <div className="hv-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="hv-url">app.codesk.app / command</span>
                <span className="hv-live">
                  <i aria-hidden="true" /> Live
                </span>
              </div>

              <div className="hv-body">
                <aside className="hv-side" aria-hidden="true">
                  <span className="hv-side-logo">
                    <Logo markOnly />
                  </span>
                  <span className="hv-side-item is-active" />
                  <span className="hv-side-item" />
                  <span className="hv-side-item" />
                  <span className="hv-side-item" />
                  <span className="hv-side-spacer" />
                  <span className="hv-side-avatar">AR</span>
                </aside>

                <div className="hv-main">
                  <div className="hv-head">
                    <div>
                      <span className="hv-kicker">Mon, 08:42 · All locations</span>
                      <h2>Command center</h2>
                    </div>
                    <span className="hv-chip">
                      <i aria-hidden="true" /> Synced
                    </span>
                  </div>

                  <div className="hv-kpis">
                    <div className="hv-kpi">
                      <span className="hv-kpi-label">Net revenue</span>
                      <strong>Rs 8.4M</strong>
                      <span className="hv-kpi-delta">+18.4%</span>
                    </div>
                    <div className="hv-kpi">
                      <span className="hv-kpi-label">Orders</span>
                      <strong>1,284</strong>
                      <span className="hv-kpi-delta">+12.1%</span>
                    </div>
                    <div className="hv-kpi">
                      <span className="hv-kpi-label">Stock accuracy</span>
                      <strong>99.2%</strong>
                      <span className="hv-kpi-delta">+2.8%</span>
                    </div>
                  </div>

                  <div className="hv-chart">
                    <div className="hv-chart-head">
                      <span>Revenue vs target</span>
                      <span className="hv-chart-legend">
                        <i /> Last 30 days
                      </span>
                    </div>
                    <div className="hv-bars" aria-hidden="true">
                      {BARS.map((height, index) => (
                        <span
                          className={`hv-bar${index > 13 ? " is-hot" : ""}`}
                          key={`${height}-${index}`}
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <svg className="hv-spark" viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true">
                      <path
                        className="hv-line"
                        d="M0 74 C22 70 32 58 52 60 S86 42 104 48 S138 30 158 36 S194 22 214 28 S248 10 268 18 S300 6 320 10"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2"
                        strokeDasharray="460"
                        strokeDashoffset="0"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>

                  <div className="hv-feed">
                    {FEED.map((item) => (
                      <div className="hv-feed-row" key={item.label}>
                        <span className={`hv-feed-dot ${item.tone}`} aria-hidden="true" />
                        <span className="hv-feed-label">{item.label}</span>
                        <span className="hv-feed-meta">{item.meta}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="hv-float hv-float-a">
              <span className="hv-float-label">Net revenue</span>
              <strong>+18.4%</strong>
              <span className="hv-float-sub">vs last month</span>
            </div>

            <div className="hv-float hv-float-b">
              <span className="hv-float-icon" aria-hidden="true">
                !
              </span>
              <div>
                <span className="hv-float-label">Low stock</span>
                <strong>SKU-2291 · 4 left</strong>
              </div>
            </div>

            <div className="hv-float hv-float-c">
              <span className="hv-float-label">Invoice paid</span>
              <strong>Rs 84,500</strong>
              <span className="hv-float-sub">Auto-reconciled</span>
            </div>
          </div>

          <div className="hero-orbit" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path
                  id="orbitPath"
                  d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                />
              </defs>
              <text>
                <textPath href="#orbitPath" startOffset="0%">
                  TOTAL CONTROL · ONE DESK · CODESK ·
                </textPath>
              </text>
            </svg>
            <span className="hero-orbit-center">
              <Logo markOnly />
            </span>
          </div>
        </div>
      </div>

      <div className="container hero-foot">
        <a className="hero-scroll" href="#platform">
          <span className="hero-scroll-line" aria-hidden="true" />
          Scroll to explore
        </a>
        <ul className="hero-micro">
          <li>14-day free trial</li>
          <li>No credit card</li>
          <li>Guided migration</li>
          <li>Cancel anytime</li>
        </ul>
      </div>
    </section>
  );
}
