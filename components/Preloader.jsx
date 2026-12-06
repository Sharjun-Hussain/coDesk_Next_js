"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Logo from "./Logo";

export default function Preloader() {
  const rootRef = useRef(null);
  const [hidden, setHidden] = useState(false);
  const counterRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("codesk:intro") === "1";
    } catch {
      seen = false;
    }

    const finish = () => {
      document.documentElement.classList.remove("is-loading");
      document.documentElement.dataset.codeskReady = "1";
      window.dispatchEvent(new Event("codesk:ready"));
    };

    if (seen || reduce) {
      setHidden(true);
      finish();
      return undefined;
    }

    document.documentElement.classList.add("is-loading");
    const state = { value: 0 };

    const timeline = gsap.timeline({
      onComplete: () => {
        try {
          window.sessionStorage.setItem("codesk:intro", "1");
        } catch {
          /* storage can be unavailable */
        }
        setHidden(true);
        finish();
      },
    });

    timeline
      .to(state, {
        value: 100,
        duration: 1.45,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(
              Math.round(state.value),
            ).padStart(3, "0");
          }
        },
      })
      .fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.45, ease: "power2.inOut" },
        0,
      )
      .fromTo(
        ".preloader-meta",
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" },
        0.15,
      )
      .to(
        ".preloader-inner",
        { yPercent: -35, autoAlpha: 0, duration: 0.55, ease: "power3.in" },
        "+=0.12",
      )
      .to(
        rootRef.current,
        { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
        "-=0.12",
      );

    return () => timeline.kill();
  }, []);

  if (hidden) return null;

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-top">
          <Logo />
          <span className="preloader-tag">Cloud ERP Platform</span>
        </div>

        <div className="preloader-center">
          <span className="preloader-label">Loading command center</span>
          <div className="preloader-count">
            <span ref={counterRef}>000</span>
            <span className="preloader-percent">%</span>
          </div>
        </div>

        <div className="preloader-bottom">
          <div className="preloader-bar">
            <span className="preloader-bar-fill" ref={barRef} />
          </div>
          <div className="preloader-meta">
            <span>Colombo · Singapore · Dubai</span>
            <span>v4.0.2</span>
          </div>
        </div>
      </div>
    </div>
  );
}
