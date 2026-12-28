"use client";

import gsap from "gsap";
import { STEPS } from "@/data/site";
import { Check } from "./Icons";
import { useScene } from "./LiveScene";
import Logo from "./Logo";

const ROWS = ["Products", "Customers", "Suppliers", "Balances"];
const SWITCHES = ["Branches", "Taxes", "Staff roles", "Receipts"];
const RING = 339.3; // the length of the clock ring, 2 x pi x 54
const AT = [0.3, 3.6, 6.6];
const END = 10.4;

function build({ $, $$, loop }) {
  const tl = gsap.timeline({ repeat: -1 });
  const acts = $$(".gl-act");
  const labels = $$(".gl-steps li");
  const clock = $(".gl-min");
  const time = { m: 0 };

  // The clock runs for the whole story, up to 20 minutes.
  tl.set(clock, { textContent: "0" }, 0)
    .fromTo(
      time,
      { m: 0 },
      {
        m: 20,
        duration: AT[2] + 0.6 - AT[0],
        ease: "none",
        onUpdate() {
          clock.textContent = String(Math.round(time.m));
        },
      },
      AT[0],
    )
    .fromTo(
      $(".gl-ring"),
      { strokeDashoffset: RING },
      { strokeDashoffset: 0, duration: AT[2] + 0.6 - AT[0], ease: "none" },
      AT[0],
    );

  labels.forEach((label, i) => {
    tl.fromTo(
      label,
      { backgroundColor: "rgba(255,255,255,.14)", color: "#fff" },
      { backgroundColor: "#ffd640", color: "#150e33", duration: 0.25 },
      AT[i],
    ).to(
      label,
      { backgroundColor: "rgba(255,255,255,.14)", color: "#fff", duration: 0.25 },
      AT[i + 1] ?? END - 0.3,
    );
  });

  gsap.set(acts, { autoAlpha: 0 });
  acts.forEach((act, i) => {
    tl.set(act, { autoAlpha: 1 }, AT[i]).to(
      act,
      { autoAlpha: 0, duration: 0.25 },
      (AT[i + 1] ?? END) - 0.25,
    );
  });

  // 1. The spreadsheet pours into CoDesk.
  const box = $(".gl-box");
  const rows = $$(".gl-row");
  tl.fromTo(
    rows,
    { x: -60, autoAlpha: 0 },
    { x: 0, autoAlpha: 1, duration: 0.35, stagger: 0.08 },
    AT[0],
  );
  rows.forEach((row, i) => {
    const at = AT[0] + 0.8 + i * 0.5;
    tl.to(
      row,
      {
        x: box.offsetLeft + box.offsetWidth / 2 - row.offsetLeft - row.offsetWidth / 2,
        y: box.offsetTop + box.offsetHeight / 2 - row.offsetTop - row.offsetHeight / 2,
        scale: 0.1,
        rotation: 30,
        duration: 0.5,
        ease: "power2.in",
      },
      at,
    )
      .set(row, { autoAlpha: 0 }, at + 0.5)
      .fromTo(
        box,
        { scale: 1.16 },
        { scale: 1, duration: 0.4, ease: "back.out(3)", immediateRender: false },
        at + 0.48,
      );
  });
  tl.set(rows, { x: 0, y: 0, scale: 1, rotation: 0 }, AT[1]);

  // 2. Switches go on.
  $$(".gl-switch").forEach((sw, i) => {
    const at = AT[1] + 0.15 + i * 0.12;
    const on = AT[1] + 0.8 + i * 0.42;
    tl.fromTo(sw, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: "back.out(1.6)" }, at)
      .fromTo($("i", sw), { backgroundColor: "#c9c3dd" }, { backgroundColor: "#04805a", duration: 0.2 }, on)
      .fromTo($("i b", sw), { x: 0 }, { x: 22, duration: 0.25, ease: "back.out(2)" }, on);
  });

  // 3. Open for business.
  tl.fromTo(
    $(".gl-live"),
    { scale: 0, rotation: -12 },
    { scale: 1, rotation: 0, duration: 0.9, ease: "elastic.out(1,.5)" },
    AT[2] + 0.4,
  ).fromTo(
    $$(".gl-bit"),
    { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 },
    {
      x: (i) => Math.cos(i * 0.7) * (110 + (i % 4) * 34),
      y: (i) => Math.sin(i * 0.7) * (80 + (i % 3) * 30) + 40,
      rotation: (i) => i * 70,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
    },
    AT[2] + 0.55,
  );
  tl.to({}, { duration: 0.2 }, END);
  loop($(".gl-stage"), tl);
}

export default function GoLive() {
  const ref = useScene(build);

  return (
    <div className="gl" ref={ref}>
      <div className="gl-stage">
        <ol className="gl-steps">
          {STEPS.map((step) => (
            <li key={step.number}>{step.title}</li>
          ))}
        </ol>
        <div className="gl-clock" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" stroke="rgba(255,255,255,.2)" />
            <circle className="gl-ring" cx="60" cy="60" r="54" stroke="#ffd640" strokeDasharray={RING} />
          </svg>
          <span>
            <b className="gl-min">20</b>
            minutes
          </span>
        </div>
        <div className="gl-acts" aria-hidden="true">
          <div className="gl-act gl-import">
            <div className="gl-sheet">
              {ROWS.map((row) => (
                <span className="gl-row" key={row}>
                  {row}
                </span>
              ))}
            </div>
            <div className="gl-box">
              <Logo markOnly />
            </div>
            <p className="gl-help">Our team imports it with you</p>
          </div>
          <div className="gl-act gl-config">
            {SWITCHES.map((name) => (
              <span className="gl-switch" key={name}>
                {name}
                <i>
                  <b />
                </i>
              </span>
            ))}
          </div>
          <div className="gl-act gl-done">
            {Array.from({ length: 18 }, (_, i) => (
              <i className="gl-bit" key={i} />
            ))}
            <div className="gl-live">
              <Check size={34} />
              <strong>You are live</strong>
              First sale: Rs 680
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
