"use client";

import gsap from "gsap";
import { count, useScene } from "./LiveScene";
import { ITEMS, ItemRow, Photo, TOTAL, money } from "./samples";
import SplitText from "./SplitText";

const STOCK = [
  { id: "burger", from: 36, to: 35, bar: [0.8, 0.7] },
  { id: "pizza", from: 14, to: 13, bar: [0.55, 0.42] },
  { id: "chips", from: 240, to: 239, bar: [0.9, 0.8] },
];
const LEDGER = [
  ["Cash in", "+4,490"],
  ["Sales", "+4,490"],
  ["Stock value", "-3,120"],
];
const DAYS = [40, 55, 48, 70, 62, 78, 88];
const SALES = 148200;

/* Beams from the bill to each card: across on wide screens, down on phones. */
const WIDE = [
  "M450 200C390 200 390 118 318 118",
  "M790 200C850 200 850 118 922 118",
  "M450 310C390 310 390 382 318 382",
  "M790 310C850 310 850 382 922 382",
];
const TALL = ["M175 0C175 28 87 16 87 44", "M175 0C175 28 263 16 263 44"];

function Beams({ className, viewBox, paths, width }) {
  return (
    <svg className={className} viewBox={viewBox} preserveAspectRatio="none" fill="none" aria-hidden="true">
      {paths.map((d) => (
        <g key={d}>
          <path d={d} stroke="#d3c5fa" strokeWidth={width} />
          <path
            className="tap-beam"
            d={d}
            stroke="#ef2fb8"
            strokeWidth={width * 2.2}
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="26 200"
          />
        </g>
      ))}
    </svg>
  );
}

function build({ $, $$, loop }) {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
  const stage = $(".tap-stage");
  const bill = $(".tap-bill");
  const rows = $$(".ls-item", bill);
  const pay = $(".ls-pay", bill);
  const label = $("span", pay);
  const total = $(".tap-total");
  const scan = $(".tap-scan");
  const beams = $$(".tap-beam");
  const cards = $$(".tap-card");
  const tags = $$(".tap-card .ls-tag");
  const bubbles = $$(".tap-bubble");
  const waits = $$(".tap-wait");

  tl.set(label, { textContent: "Pay now" }, 0)
    .set(beams, { opacity: 0 }, 0)
    .set(scan, { opacity: 0 }, 0);

  // Scan the items.
  let sum = 0;
  rows.forEach((row, i) => {
    const at = 0.25 + i * 0.55;
    const top = row.offsetTop;
    tl.fromTo(
      scan,
      { y: top, opacity: 1 },
      { y: top + row.offsetHeight, opacity: 1, duration: 0.4, ease: "none", immediateRender: false },
      at,
    ).fromTo(
      row,
      { autoAlpha: 0, x: -40, scale: 0.9 },
      { autoAlpha: 1, x: 0, scale: 1, duration: 0.4, ease: "back.out(2)" },
      at + 0.12,
    );
    count(tl, total, sum, sum + ITEMS[i].price, 0.35, at + 0.15);
    sum += ITEMS[i].price;
  });

  // The tap.
  tl.set(scan, { opacity: 0 }, 3)
    .to(pay, { scale: 0.92, duration: 0.13 }, 3.35)
    .to(pay, { scale: 1, duration: 0.5, ease: "elastic.out(1.1,.4)" }, 3.48)
    .fromTo(pay, { backgroundColor: "#6a2ff0" }, { backgroundColor: "#04805a", duration: 0.15 }, 3.45)
    .set(label, { textContent: "Paid" }, 3.48)
    .fromTo(
      $(".tap-ring"),
      { opacity: 0.9, scale: 1 },
      { opacity: 0, scale: 1.4, duration: 1, immediateRender: false },
      3.5,
    )
    .set(beams, { opacity: 1 }, 3.75)
    .fromTo(
      beams,
      { strokeDashoffset: 25 },
      { strokeDashoffset: -101, duration: 0.8, ease: "power2.in" },
      3.75,
    )
    .set(beams, { opacity: 0 }, 4.56);

  // Everything else answers at once.
  tl.fromTo(
    cards,
    { scale: 1, borderColor: "#e4dcfb" },
    { scale: 1.05, borderColor: "#6a2ff0", duration: 0.22, stagger: 0.05 },
    4.4,
  )
    .to(cards, { scale: 1, duration: 0.6, ease: "elastic.out(1,.45)", stagger: 0.05 }, 4.62)
    .fromTo(tags, { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(3)", stagger: 0.05 }, 4.55)
    .fromTo(waits, { opacity: 1 }, { opacity: 0, duration: 0.15 }, 4.4);

  $$(".tap-level").forEach((row, i) => {
    const { from, to, bar } = STOCK[i];
    tl.fromTo($("i", row), { scaleX: bar[0] }, { scaleX: bar[1], duration: 0.6 }, 4.5);
    count(tl, $("b", row), from, to, 0.4, 4.5);
  });
  const today = $(".tap-today");
  count(tl, today, SALES, SALES + TOTAL, 0.9, 4.5);
  tl.fromTo(
    $$(".tap-bars i").pop(),
    { scaleY: 0.5 },
    { scaleY: 1, duration: 0.8, ease: "back.out(2)" },
    4.5,
  )
    .fromTo(
      $$(".tap-entry"),
      { x: -60, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, stagger: 0.13, duration: 0.4 },
      4.5,
    )
    .fromTo(
      bubbles,
      { scale: 0, transformOrigin: (i) => (i ? "100% 100%" : "0 0") },
      { scale: 1, duration: 0.5, stagger: 0.8, ease: "back.out(2)" },
      4.6,
    );

  // Clear the counter for the next customer.
  tl.to(rows, { y: -30, autoAlpha: 0, stagger: 0.05, duration: 0.3 }, 8.4)
    .to(cards, { borderColor: "#e4dcfb", duration: 0.3 }, 8.4)
    .to([...tags, ...bubbles], { scale: 0, duration: 0.3 }, 8.5);

  loop(stage, tl);
}

export default function OneTap() {
  const ref = useScene(build);

  return (
    <section className="tap section" id="one-tap" ref={ref}>
      <div className="container">
        <div className="tap-head">
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            Connected
          </span>
          <SplitText text="One tap. Everything moves." className="section-title" />
          <p className="section-copy" data-reveal>
            Take one payment, and your stock, sales, accounts and customer are
            all up to date before the drawer closes.
          </p>
        </div>

        <div className="tap-stage" aria-hidden="true">
          <Beams className="tap-wide" viewBox="0 0 1240 500" paths={WIDE} width={3} />

          <div className="tap-mid">
            <div className="tap-ring" />
            <div className="tap-bill">
              <div className="ls-row ls-split tap-bill-head">
                <b>Bill 1042</b>
                <span>Point of sale</span>
              </div>
              {ITEMS.map((item) => (
                <ItemRow item={item} key={item.id} />
              ))}
              <div className="tap-scan" />
              <div className="ls-row ls-split tap-sum">
                <span>Total</span>
                <strong>
                  Rs <span className="tap-total">{money(TOTAL)}</span>
                </strong>
              </div>
              <div className="ls-pay">
                <span>Paid</span>
              </div>
            </div>
          </div>

          <Beams className="tap-tall" viewBox="0 0 350 44" paths={TALL} width={2.5} />

          <div className="tap-card tap-c1">
            <div className="ls-row ls-split">
              <small>Stock</small>
              <span className="ls-tag">5 items out</span>
            </div>
            {STOCK.map((s) => (
              <div className="ls-row tap-level" key={s.id}>
                <Photo id={s.id} />
                <div className="ls-bar">
                  <i style={{ transform: `scaleX(${s.bar[1]})` }} />
                </div>
                <b>{s.to}</b>
              </div>
            ))}
          </div>

          <div className="tap-card tap-c2">
            <div className="ls-row ls-split">
              <small>Today&apos;s sales</small>
              <span className="ls-tag">Live</span>
            </div>
            <strong>
              Rs <span className="tap-today">{money(SALES + TOTAL)}</span>
            </strong>
            <div className="tap-bars">
              {DAYS.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          <div className="tap-card tap-c3">
            <div className="ls-row ls-split">
              <small>Accounts</small>
              <span className="ls-tag">Balanced</span>
            </div>
            <span className="tap-wait">Waiting for the payment</span>
            {LEDGER.map(([name, amount]) => (
              <div className="ls-row ls-split tap-entry" key={name}>
                {name}
                <span className={amount.startsWith("-") ? "is-out" : undefined}>{amount}</span>
              </div>
            ))}
          </div>

          <div className="tap-card tap-c4">
            <div className="ls-row ls-split">
              <small>Customer</small>
              <span className="ls-tag">Receipt sent</span>
            </div>
            <span className="tap-wait">Waiting for the payment</span>
            <div className="tap-bubble">Thank you! Your bill is Rs {money(TOTAL)}</div>
            <div className="tap-bubble">See you again!</div>
          </div>
        </div>
      </div>
    </section>
  );
}
