"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MOBILE_APPS } from "@/data/site";
import { ArrowLeft, ArrowRight, Check } from "./Icons";
import Logo from "./Logo";
import SplitText from "./SplitText";

const PLAY_STORE_BADGE_URL =
  "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg";

/**
 * Screenshot slots for each app.
 * Replace any `image` path below with your real app screenshot in
 * `public/screenshots/` (e.g. "/screenshots/my-sales-pos.png") or an online URL.
 */
const APP_SHOWCASE = {
  sales: {
    version: "v4.2 · 18 MB",
    platform: "Android · Offline-first",
    screens: [
      {
        id: "pos",
        code: "01",
        tab: "Quick POS",
        title: "Counter & field billing in 3 taps",
        caption: "Barcode scan, split tenders, discounts & offline receipt queue.",
        image: "/screenshots/sales-pos.svg",
      },
      {
        id: "stock",
        code: "02",
        tab: "Live Stock",
        title: "Multi-branch stock before you promise",
        caption: "Check counter, store & warehouse quantities with batch alerts.",
        image: "/screenshots/sales-stock.svg",
      },
      {
        id: "orders",
        code: "03",
        tab: "Omnichannel",
        title: "Counter, Shopify, Daraz & WhatsApp",
        caption: "Unified order queue with instant SMS & WhatsApp receipts.",
        image: "/screenshots/sales-orders.svg",
      },
    ],
  },
  dms: {
    version: "v4.1 · 21 MB",
    platform: "Android · GPS Route OS",
    screens: [
      {
        id: "route",
        code: "01",
        tab: "Route Sales",
        title: "Van stock & pre-loaded shop stops",
        caption: "Track daily collection targets, van load & next shop distance.",
        image: "/screenshots/dms-route.svg",
      },
      {
        id: "ledger",
        code: "02",
        tab: "Credit Ledger",
        title: "Shop limits, aging & instant collection",
        caption: "Monitor overdue balances and record cash or cheque on site.",
        image: "/screenshots/dms-ledger.svg",
      },
      {
        id: "delivery",
        code: "03",
        tab: "Delivery POD",
        title: "Batch verification & digital signature",
        caption: "Log return crates, GPS-tagged signatures & print invoices.",
        image: "/screenshots/dms-delivery.svg",
      },
    ],
  },
};

function AppShowcaseCard({ app }) {
  const config = APP_SHOWCASE[app.id];
  const screens = config.screens;
  const [slide, setSlide] = useState({ current: 0, previous: null, dir: 1 });

  const deviceRef = useRef(null);
  const incomingRef = useRef(null);
  const outgoingRef = useRef(null);
  const peekLeftRef = useRef(null);
  const peekRightRef = useRef(null);
  const captionRef = useRef(null);
  const tlRef = useRef(null);

  const activeIndex = slide.current;
  const activeScreen = screens[activeIndex];
  const prevIndex = (activeIndex - 1 + screens.length) % screens.length;
  const nextIndex = (activeIndex + 1) % screens.length;

  const selectScreen = (targetIndex, explicitDir) => {
    setSlide((prev) => {
      if (targetIndex === prev.current) return prev;
      let dir = explicitDir;
      if (!dir) {
        dir = targetIndex > prev.current ? 1 : -1;
      }
      return { current: targetIndex, previous: prev.current, dir };
    });
  };

  useEffect(() => {
    if (slide.previous === null) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setSlide((prev) => ({ ...prev, previous: null }));
      return undefined;
    }

    tlRef.current?.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        setSlide((prev) =>
          prev.current === slide.current ? { ...prev, previous: null } : prev,
        );
      },
    });
    tlRef.current = tl;

    if (outgoingRef.current) {
      tl.fromTo(
        outgoingRef.current,
        { xPercent: 0, scale: 1, autoAlpha: 1 },
        {
          xPercent: -18 * slide.dir,
          scale: 0.94,
          autoAlpha: 0,
          duration: 0.44,
          ease: "power3.inOut",
        },
        0,
      );
    }

    if (incomingRef.current) {
      tl.fromTo(
        incomingRef.current,
        { xPercent: 20 * slide.dir, scale: 1.04, autoAlpha: 0 },
        {
          xPercent: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.56,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
        0.04,
      );
    }

    if (deviceRef.current) {
      tl.fromTo(
        deviceRef.current,
        { rotationY: slide.dir * 5.5, y: -4 },
        {
          rotationY: 0,
          y: 0,
          duration: 0.68,
          ease: "power3.out",
          clearProps: "transform",
        },
        0,
      );
    }

    const peeks = [peekLeftRef.current, peekRightRef.current].filter(Boolean);
    if (peeks.length) {
      tl.fromTo(
        peeks,
        { opacity: 0.22 },
        {
          opacity: 0.56,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "opacity",
        },
        0.06,
      );
    }

    if (captionRef.current) {
      tl.fromTo(
        captionRef.current,
        { y: 8 * slide.dir, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.38,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
        0.08,
      );
    }

    return () => {
      tl.kill();
    };
  }, [slide.current, slide.previous, slide.dir]);

  const outgoingScreen =
    slide.previous !== null ? screens[slide.previous] : null;

  return (
    <article
      id={`mobile-${app.id}`}
      className={`mobile-card mobile-card-${app.id} reveal-item`}
      data-spotlight
    >
      <div className="mobile-card-copy">
        <div className="mobile-card-top">
          <span className="mobile-app-mark">
            <Logo markOnly />
          </span>
          <div className="mobile-app-eyebrow">
            <span className="mobile-tag">{app.label}</span>
            <span className="mobile-eyebrow-sep" aria-hidden="true" />
            <span className="mobile-platform-pill">{config.platform}</span>
          </div>
        </div>

        <h3>{app.name}</h3>
        <p className="mobile-card-lede">{app.body}</p>

        <div className="mobile-screen-tabs" role="tablist" aria-label={`${app.name} screens`}>
          {screens.map((screen, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`mobile-screen-tab${isSelected ? " is-active" : ""}`}
                onClick={() => selectScreen(index)}
              >
                <span className="mobile-screen-tab-head">
                  <span className="mobile-screen-code">{screen.code}</span>
                  <strong>{screen.tab}</strong>
                </span>
                <span className="mobile-screen-tab-desc">{screen.caption}</span>
              </button>
            );
          })}
        </div>

        <ul className="mobile-points">
          {app.points.map((point) => (
            <li key={point}>
              <Check size={12} />
              {point}
            </li>
          ))}
        </ul>

        <div className="mobile-cta-row">
          <a
            className="mobile-play-badge"
            href={app.playStore}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get ${app.name} on Google Play`}
          >
            <img
              src={PLAY_STORE_BADGE_URL}
              alt="Get it on Google Play"
              width={180}
              height={54}
            />
          </a>
          <div className="mobile-spec-meta">
            <span>{config.version}</span>
            <span>Free with CoDesk</span>
          </div>
        </div>
      </div>

      <div className="mobile-stage">
        <div className="mobile-stage-glow" aria-hidden="true" />

        <div className="mobile-device-deck">
          <button
            type="button"
            ref={peekLeftRef}
            className="mobile-peek mobile-peek-left"
            onClick={() => selectScreen(prevIndex, -1)}
            aria-label={`Preview ${screens[prevIndex].tab}`}
          >
            <img
              src={screens[prevIndex].image}
              alt=""
              width={390}
              height={844}
              loading="lazy"
            />
          </button>

          <div className="mobile-device" ref={deviceRef}>
            <div className="mobile-device-island" aria-hidden="true">
              <span className="mobile-device-cam" />
            </div>
            <div className="mobile-device-screen">
              {outgoingScreen && (
                <img
                  key={`out-${outgoingScreen.id}`}
                  ref={outgoingRef}
                  src={outgoingScreen.image}
                  alt=""
                  aria-hidden="true"
                  width={390}
                  height={844}
                  className="mobile-screen-img is-outgoing"
                />
              )}
              <img
                key={`in-${activeScreen.id}`}
                ref={incomingRef}
                src={activeScreen.image}
                alt={`${app.name} — ${activeScreen.title}`}
                width={390}
                height={844}
                className="mobile-screen-img is-incoming"
              />
            </div>
            <div className="mobile-device-glare" aria-hidden="true" />
          </div>

          <button
            type="button"
            ref={peekRightRef}
            className="mobile-peek mobile-peek-right"
            onClick={() => selectScreen(nextIndex, 1)}
            aria-label={`Preview ${screens[nextIndex].tab}`}
          >
            <img
              src={screens[nextIndex].image}
              alt=""
              width={390}
              height={844}
              loading="lazy"
            />
          </button>
        </div>

        <div className="mobile-stage-bar">
          <button
            type="button"
            className="mobile-stage-arrow"
            onClick={() => selectScreen(prevIndex, -1)}
            aria-label="Previous screen"
          >
            <ArrowLeft size={14} />
          </button>

          <div className="mobile-stage-caption" ref={captionRef}>
            <span>
              {activeScreen.code} / 0{screens.length}
            </span>
            <strong>{activeScreen.title}</strong>
          </div>

          <button
            type="button"
            className="mobile-stage-arrow"
            onClick={() => selectScreen(nextIndex, 1)}
            aria-label="Next screen"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function MobileApps() {
  return (
    <section className="mobile-apps section" id="mobile">
      <div className="container">
        <div className="mobile-head">
          <div>
            <span className="eyebrow eyebrow-on-dark" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              On the floor, on the road
            </span>
            <SplitText
              text={"Two apps.\nEvery edge of the business."}
              className="section-title"
            />
          </div>

          <div className="mobile-head-side" data-reveal>
            <p>
              CoDesk doesn&apos;t stop at the desk. Put the counter in your
              team&apos;s pocket with CoDesk Sales, and give field distributors
              route sales, credit ledgers and proof of delivery with CoDesk DMS.
            </p>
            <div className="mobile-head-meta">
              <span className="mobile-store">Google Play · Android</span>
              <div className="mobile-jump-links">
                <a href="#mobile-sales">01 · CoDesk Sales</a>
                <a href="#mobile-dms">02 · CoDesk DMS</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mobile-grid" data-reveal-group>
          {MOBILE_APPS.map((app) => (
            <AppShowcaseCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </section>
  );
}
