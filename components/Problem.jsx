"use client";

import gsap from "gsap";
import { ArrowRight } from "./Icons";
import { useScene } from "./LiveScene";
import Logo from "./Logo";
import SplitText from "./SplitText";

const FIXES = [
  ["Orders in five dashboards", "Every channel, one view"],
  ["Month-end takes a week", "Accounts update themselves"],
  ["Customer history scattered", "One profile per customer"],
];

function build({ $, $$, loop }) {
  const stage = $(".mess-stage");
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
  const tools = $$(".mess-tool");
  const counts = $$(".mess-count");
  const hub = $(".mess-hub");
  const midX = stage.clientWidth / 2;
  const midY = stage.clientHeight / 2;
  const toMiddle = (el) => ({
    x: midX - el.offsetLeft - el.offsetWidth / 2,
    y: midY - el.offsetTop - el.offsetHeight / 2,
  });
  const tilt = [-5, 4, 3, -4];

  tl.set(tools, { opacity: 1 }, 0)
    .set(hub, { autoAlpha: 0 }, 0)
    .fromTo(
      tools,
      { x: (i) => (i % 2 ? 260 : -260), y: 60, rotation: (i) => tilt[i] * 5, scale: 0.7, autoAlpha: 0 },
      {
        x: 0,
        y: 0,
        rotation: (i) => tilt[i],
        scale: 1,
        autoAlpha: 1,
        duration: 0.7,
        stagger: 0.16,
        ease: "back.out(1.4)",
      },
      0,
    )
    // Four tools, four different answers.
    .fromTo(
      $(".mess-ask"),
      { scale: 0 },
      { scale: 1, duration: 0.5, ease: "back.out(2)" },
      0.9,
    )
    .fromTo(
      counts,
      { scale: 1, backgroundColor: "#ffe3e8" },
      { scale: 1.22, backgroundColor: "#ffb3c0", duration: 0.18, yoyo: true, repeat: 3, stagger: 0.32 },
      1.4,
    )
    .to(tools, { rotation: (i) => -tilt[i], duration: 0.09, repeat: 11, yoyo: true }, 3)
    // Everything is pulled into one place.
    .to($(".mess-ask"), { scale: 0, duration: 0.25, ease: "back.in(2)" }, 3.9)
    .to(
      tools,
      {
        x: (_, el) => toMiddle(el).x,
        y: (_, el) => toMiddle(el).y,
        scale: 0.1,
        rotation: (i) => (i % 2 ? 200 : -200),
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.in",
      },
      4,
    )
    .set(tools, { autoAlpha: 0 }, 4.87)
    .fromTo(
      $$(".mess-burst"),
      { scale: 0.2, opacity: 1 },
      { scale: 1, opacity: 0, duration: 1, stagger: 0.12, ease: "power2.out", immediateRender: false },
      4.72,
    )
    .set(hub, { autoAlpha: 1 }, 4.78)
    .fromTo(hub, { scale: 0.15 }, { scale: 1, duration: 0.9, ease: "elastic.out(1,.55)" }, 4.78)
    .fromTo(
      $$(".mess-tile"),
      { y: 40, scale: 0.6, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.5, stagger: 0.12, ease: "back.out(1.8)" },
      5.15,
    )
    .to(hub, { scale: 0.85, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 9.4);

  loop(stage, tl);
}

export default function Problem() {
  const ref = useScene(build);

  return (
    <section className="problems section mess" id="why" ref={ref}>
      <div className="container">
        <div className="mess-head">
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            The daily reality
          </span>
          <SplitText
            text={"Your business isn't the problem.\nDisconnected tools are."}
            className="section-title"
          />
        </div>

        <div className="mess-stage" aria-hidden="true">
          <div className="mess-tool mess-sheet">
            <div className="mess-bar">Stock.xlsx</div>
            <div className="mess-grid">
              <span>Item</span>
              <span>Qty</span>
              <span>Buns</span>
              <span className="mess-count">24</span>
              <span>Cheese</span>
              <span>#REF!</span>
            </div>
          </div>
          <div className="mess-tool mess-bill">
            <div className="mess-bar">Billing app</div>
            <div className="mess-line">
              Burger buns sold <b>5</b>
            </div>
            <div className="mess-line">
              Left <b className="mess-count">19</b>
            </div>
          </div>
          <div className="mess-tool mess-chat">
            <div className="mess-bar">Shop group</div>
            <p>How many buns left?</p>
            <p>
              I think <b className="mess-count">30</b>?
            </p>
          </div>
          <div className="mess-tool mess-note">
            <p>
              Buns: <b className="mess-count">12</b>
            </p>
            <p>Ask Nimal!!</p>
          </div>

          <div className="mess-ask">Which one is right?</div>

          <i className="mess-burst" />
          <i className="mess-burst" />
          <div className="mess-hub">
            <Logo />
            <div className="mess-tiles">
              <div className="mess-tile">
                <span>Burger buns</span>
                <b>19 left</b>
              </div>
              <div className="mess-tile">
                <span>Sales today</span>
                <b>Rs 148,200</b>
              </div>
              <div className="mess-tile">
                <span>Books</span>
                <b>Up to date</b>
              </div>
            </div>
          </div>
        </div>

        <ul className="mess-fixes" data-reveal-group>
          {FIXES.map(([before, after]) => (
            <li className="reveal-item" key={after}>
              <s>{before}</s>
              <h3>{after}</h3>
            </li>
          ))}
        </ul>

        <div className="mess-cta">
          <button type="button" className="link-arrow" data-demo="demo">
            See the difference in 20 minutes
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
