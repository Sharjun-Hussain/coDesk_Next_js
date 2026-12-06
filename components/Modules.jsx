"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Chart, IdCard, Receipt, Users } from "./Icons";
import { MODULES } from "@/data/site";
import SplitText from "./SplitText";

const MODULE_ICONS = {
  sales: Receipt,
  crm: Users,
  hrm: IdCard,
  accounting: Chart,
};

export default function Modules() {
  const viewportRef = useRef(null);
  const progressRef = useRef(null);
  const smoothRef = useRef({
    target: 0,
    current: 0,
    rafId: 0,
    lastTime: 0,
    active: false,
  });
  const dragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const updateProgress = () => {
    const viewport = viewportRef.current;
    const bar = progressRef.current;
    if (!viewport || !bar) return;
    const max = viewport.scrollWidth - viewport.clientWidth;
    bar.style.transform = `scaleX(${max > 0 ? viewport.scrollLeft / max : 0})`;
  };

  const stopSmooth = () => {
    const smooth = smoothRef.current;
    if (smooth.rafId) {
      window.cancelAnimationFrame(smooth.rafId);
      smooth.rafId = 0;
    }
    smooth.active = false;
  };

  const animateTo = (nextTarget) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const smooth = smoothRef.current;
    if (!smooth.active) {
      smooth.current = viewport.scrollLeft;
    }
    smooth.target = Math.max(0, Math.min(max, nextTarget));
    if (smooth.active) return;

    smooth.active = true;
    smooth.lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - smooth.lastTime) / 1000));
      smooth.lastTime = now;

      const factor = 1 - Math.exp(-9.5 * dt);
      smooth.current += (smooth.target - smooth.current) * factor;
      viewport.scrollLeft = smooth.current;

      if (Math.abs(smooth.target - smooth.current) < 0.5) {
        viewport.scrollLeft = smooth.target;
        smooth.current = smooth.target;
        smooth.rafId = 0;
        smooth.active = false;
        return;
      }

      smooth.rafId = window.requestAnimationFrame(tick);
    };

    smooth.rafId = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    updateProgress();

    const onWheel = (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        stopSmooth();
        return;
      }
      const max = viewport.scrollWidth - viewport.clientWidth;
      if (max <= 0) return;

      const delta = event.deltaMode === 1 ? event.deltaY * 32 : event.deltaY;
      const base = smoothRef.current.active
        ? smoothRef.current.target
        : viewport.scrollLeft;
      const atStart = base <= 0.5;
      const atEnd = base >= max - 0.5;
      if ((delta > 0 && atEnd) || (delta < 0 && atStart)) return;

      event.preventDefault();
      event.stopPropagation();

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        viewport.scrollLeft = Math.max(0, Math.min(max, base + delta));
        return;
      }

      animateTo(base + delta * 1.15);
    };

    viewport.addEventListener("scroll", updateProgress, { passive: true });
    viewport.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", updateProgress);

    return () => {
      stopSmooth();
      viewport.removeEventListener("scroll", updateProgress);
      viewport.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const scrollByCard = (direction) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const panel = viewport.querySelector(".module-panel");
    const step = panel
      ? panel.getBoundingClientRect().width + 18
      : viewport.clientWidth * 0.8;
    const base = smoothRef.current.active
      ? smoothRef.current.target
      : viewport.scrollLeft;
    animateTo(base + direction * step);
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "touch") return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    stopSmooth();
    dragRef.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: viewport.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const delta = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(delta) < 5) return;
      drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("is-dragging");
    }

    viewport.scrollLeft = drag.scrollLeft - delta;
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const viewport = viewportRef.current;
    drag.active = false;
    if (!viewport) return;
    viewport.classList.remove("is-dragging");
    if (viewport.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId);
    }
  };

  const onClickCapture = (event) => {
    if (dragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  return (
    <section className="modules" id="modules">
      <div className="modules-pin">
        <div className="container modules-head">
          <div>
            <span className="eyebrow eyebrow-on-dark" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              The modules
            </span>
            <SplitText
              text={"One desk.\nEvery department."}
              className="section-title modules-title"
            />
          </div>

          <div className="modules-head-side" data-reveal>
            <p>
              Four core systems, built on one data model. Sales, CRM, HRM and
              accounting share the same customers, orders and numbers — no
              syncing, no exports, no “which number is right?” conversations.
            </p>
            <span className="modules-drag">
              <span aria-hidden="true">↔</span> Scroll, drag or use arrows
            </span>
          </div>
        </div>

        <div
          className="modules-viewport"
          ref={viewportRef}
          data-lenis-prevent
          tabIndex={0}
          role="region"
          aria-label="CoDesk modules — scroll horizontally to explore"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
        >
          <div className="modules-track">
            {MODULES.map((module) => {
              const Icon = MODULE_ICONS[module.id] ?? Receipt;

              return (
                <article className="module-panel" key={module.id}>
                  <div className="module-panel-top">
                    <div className="module-meta">
                      <span className="module-index">{module.index}</span>
                      <span className="module-label">{module.label}</span>
                    </div>
                    <span className="module-glyph" aria-hidden="true">
                      <Icon size={26} />
                    </span>
                  </div>

                  <div className="module-panel-copy">
                    <h3>{module.title}</h3>
                    <p>{module.body}</p>
                    <ul className="module-points">
                      {module.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className="module-card-cta"
                    data-demo="demo"
                    data-plan={module.label}
                  >
                    See {module.label} in action
                    <ArrowUpRight size={15} />
                  </button>
                </article>
              );
            })}

            <article className="module-panel module-panel-cta">
              <div className="module-cta-inner">
                <span className="module-index">05 / Next</span>
                <h3>
                  See your whole
                  <br />
                  operation in one screen.
                </h3>
                <p>
                  A 20-minute walkthrough, tailored to your locations, stock and
                  workflows. No slides — just your business, running on CoDesk.
                </p>
                <button
                  type="button"
                  className="btn btn-dark btn-lg"
                  data-demo="demo"
                  data-magnetic
                >
                  Book your walkthrough
                  <ArrowUpRight size={18} />
                </button>
                <span className="module-cta-note">
                  14-day trial · no credit card · guided migration
                </span>
              </div>
            </article>
          </div>
        </div>

        <div className="container modules-foot">
          <div className="modules-foot-left">
            <span className="modules-progress">
              <span className="modules-progress-bar" ref={progressRef} />
            </span>
            <div className="modules-controls">
              <button
                type="button"
                aria-label="Scroll modules left"
                onClick={() => scrollByCard(-1)}
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Scroll modules right"
                onClick={() => scrollByCard(1)}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
          <span className="modules-foot-label">
            04 core modules · one cloud ERP
          </span>
        </div>
      </div>
    </section>
  );
}
