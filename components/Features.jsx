"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FEATURES } from "@/data/site";
import { ArrowUpRight } from "./Icons";
import SplitText from "./SplitText";

const FEATURE_ILLUSTRATIONS = {
  sales: ["credit-card-payment", "A business taking a card payment at the counter"],
  crm: ["meeting", "Two colleagues reviewing a customer relationship"],
  hrm: ["co-workers", "Co-workers planning a team schedule together"],
  accounting: ["finance", "A finance owner reviewing the cash position"],
  marketplace: ["online-shopping", "A shopper buying from an online store"],
  intelligence: ["predictive-analytics", "A manager reading the sales forecast on a board"],
};

export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".platform-row").forEach((row) => {
        const copy = row.querySelector(".platform-row-copy");
        const media = row.querySelector(".platform-row-art");

        gsap.from([copy, media].filter(Boolean), {
          opacity: 0,
          y: 28,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="features section" id="platform" ref={sectionRef}>
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <span className="eyebrow" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              The platform
            </span>
            <SplitText
              text={"Four systems.\nOne login."}
              className="section-title"
            />
          </div>
          <div className="section-head-side" data-reveal>
            <p>
              Sales, CRM, HRM and accounting on one data model — plus an apps
              marketplace that brings Shopify, WooCommerce, Daraz and your own
              storefront into the same order book.
            </p>
            <a href="#modules" className="link-arrow">
              Explore the modules
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="platform-rows">
          {FEATURES.map((feature, index) => {
            const scene = FEATURE_ILLUSTRATIONS[feature.id];
            const isReversed = index % 2 === 1;

            return (
              <article
                key={feature.id}
                id={`platform-${feature.id}`}
                className={`platform-row${isReversed ? " is-reversed" : ""}`}
              >
                <div className="platform-row-copy">
                  <div className="platform-row-meta">
                    <span className="platform-row-num">0{index + 1}</span>
                    <span className="platform-row-tag">{feature.tag}</span>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                  <p className="platform-row-caps">
                    {feature.bullets.join("  ·  ")}
                  </p>
                </div>

                {scene && (
                  <div className="platform-row-art">
                    <img
                      src={`/illustrations/${scene[0]}.svg`}
                      alt={scene[1]}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
