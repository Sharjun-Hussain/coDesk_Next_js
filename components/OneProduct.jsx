"use client";

import gsap from "gsap";
import { count, useScene } from "./LiveScene";
import { money } from "./samples";
import SplitText from "./SplitText";

const PACKS = [
  { id: "s", size: "400 g", price: 1150, code: "4790011002417" },
  { id: "m", size: "1 kg", price: 2780, code: "4790011002424" },
  { id: "l", size: "Carton of 12", price: 12960, code: "4790011002431" },
];

/* The same 400 g pack, bought twice at different costs. */
const PRICES = [
  ["Retail", 1150, 1190],
  ["Wholesale", 1080, 1110],
  ["MRP", 1200, 1250],
];

const BATCHES = [
  { name: "MP-07", expiry: "12 Jan", qty: 6 },
  { name: "MP-09", expiry: "30 Mar", qty: 9 },
  { name: "MP-11", expiry: "18 Aug", qty: 12 },
];

const STEPS = [
  {
    title: "Every pack has its own barcode",
    body: "Small, large or a full carton. Scan any one and CoDesk knows the product, the size and the price.",
  },
  {
    title: "Every batch has its own prices",
    body: "Retail, wholesale and MRP. Old stock keeps the old price, new stock gets the new one.",
  },
  {
    title: "The earliest expiry sells first",
    body: "Each batch has its own count and expiry date, so nothing gets forgotten at the back of the shelf.",
  },
];

/* When each step starts, and how long the loop is, in seconds. */
const AT = [0, 5.4, 11];
const END = 17.4;

/** Bars drawn from the digits, so every pack gets a different pattern. */
function Barcode({ code }) {
  let x = 0;
  const bars = [...code].flatMap((digit) => {
    const n = Number(digit);
    return [1 + (n % 3), 1 + ((n + 1) % 2), 1 + (n % 2), 1 + ((n >> 1) % 2)].map((w, i) => {
      const bar = i % 2 === 0 ? `M${x} 0h${w}v30h-${w}z` : "";
      x += w;
      return bar;
    });
  });
  return (
    <span className="op-code">
      <svg viewBox={`0 0 ${x} 30`} preserveAspectRatio="none">
        <path d={bars.join("")} fill="currentColor" />
      </svg>
      {code}
    </span>
  );
}

function Pack({ size, id }) {
  return (
    <span className={`op-pack op-pack-${id}`}>
      <span className="op-top" />
      <span className="op-side" />
      <span className="op-front">
        <b>
          Milk
          <br />
          Powder
        </b>
        <i />
        <small>{size}</small>
      </span>
    </span>
  );
}

function build({ $, $$, loop }) {
  const tl = gsap.timeline({ repeat: -1 });
  const acts = $$(".op-act");
  const steps = $$(".op-step");

  steps.forEach((step, i) => {
    const until = AT[i + 1] ?? END;
    tl.fromTo(
      step,
      { opacity: 0.76 },
      { opacity: 1, duration: 0.3, immediateRender: false },
      AT[i],
    )
      .fromTo(
        $(".op-time i", step),
        { scaleX: 0 },
        { scaleX: 1, duration: until - AT[i] - 0.1, ease: "none" },
        AT[i],
      )
      .to(step, { opacity: 0.76, duration: 0.3 }, until - 0.1)
      .set($(".op-time i", step), { scaleX: 0 }, until - 0.05);
  });
  gsap.set(steps, { opacity: 0.76 });
  gsap.set(acts, { autoAlpha: 0 });

  // 1. Three packs, three barcodes, one product.
  {
    const act = acts[0];
    const items = $$(".op-item", act);
    const beam = $(".op-beam", act);
    const screen = $(".op-screen", act);
    const size = $(".op-size", act);
    const price = $(".op-price", act);
    tl.set(act, { autoAlpha: 1 }, 0)
      .set(size, { textContent: "Ready to scan" }, 0)
      .set(price, { textContent: "" }, 0)
      .set(beam, { opacity: 0 }, 0)
      .fromTo(
        $$(".op-pack", act),
        { y: -420, rotation: (i) => [-16, 10, -7][i] },
        { y: 0, rotation: 0, duration: 0.8, stagger: 0.12, ease: "bounce.out" },
        0,
      )
      .fromTo(
        $$(".op-code", act),
        { scale: 2.2, rotation: -20, autoAlpha: 0 },
        { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.35, stagger: 0.12, ease: "power3.in" },
        0.75,
      )
      .fromTo(screen, { y: -120 }, { y: 0, duration: 0.6, ease: "back.out(1.4)" }, 0.5);

    items.forEach((item, i) => {
      const at = 1.6 + i * 1.05;
      const code = $(".op-code", item);
      const left = item.offsetLeft + code.offsetLeft;
      const top = item.offsetTop + code.offsetTop;
      tl.set(beam, { x: left - 8, width: code.offsetWidth + 16 }, at)
        .fromTo(
          beam,
          { y: top - 4, opacity: 1 },
          {
            y: top + code.offsetHeight,
            opacity: 1,
            duration: 0.22,
            repeat: 1,
            yoyo: true,
            ease: "none",
            immediateRender: false,
          },
          at,
        )
        .set(beam, { opacity: 0 }, at + 0.45)
        .set(size, { textContent: PACKS[i].size }, at + 0.42)
        .set(price, { textContent: `Rs ${money(PACKS[i].price)}` }, at + 0.42)
        .fromTo(
          screen,
          { scale: 1.09 },
          { scale: 1, duration: 0.45, ease: "back.out(3)", immediateRender: false },
          at + 0.42,
        )
        .to($(".op-pack", item), { y: -22, duration: 0.16, yoyo: true, repeat: 1 }, at + 0.42);
    });

    // The small pack stays for the next step.
    tl.to($$(".op-code", act), { autoAlpha: 0, duration: 0.2 }, AT[1] - 0.45)
      .to(items.slice(1), { x: 700, rotation: 24, duration: 0.5, stagger: 0.06, ease: "power2.in" }, AT[1] - 0.45)
      .to(screen, { y: -120, duration: 0.35, ease: "power2.in" }, AT[1] - 0.45)
      .set(act, { autoAlpha: 0 }, AT[1] + 0.1)
      .set(items, { x: 0, rotation: 0 }, AT[1] + 0.2);
  }

  // 2. The price tags change with the batch.
  {
    const act = acts[1];
    const at = AT[1];
    const pack = $(".op-pack", act);
    const small = $(".op-pack", acts[0]);
    const spot = (el) => {
      let x = el.offsetWidth / 2;
      let y = el.offsetHeight / 2;
      for (let n = el; n && !n.classList.contains("op-act"); n = n.offsetParent) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      return { x, y };
    };
    const from = spot(small);
    const to = spot(pack);
    const tags = $$(".op-tag", act);
    const batch = $(".op-batch-name", act);
    tl.set(act, { autoAlpha: 1 }, at + 0.1)
      .set(batch, { textContent: "Batch MP-07" }, at)
      .fromTo(
        pack,
        { x: from.x - to.x, y: from.y - to.y, scale: small.offsetWidth / pack.offsetWidth, rotation: 0 },
        { x: 0, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.4)" },
        at + 0.1,
      )
      .fromTo(
        $(".op-batch", act),
        { scale: 0 },
        { scale: 1, duration: 0.4, ease: "back.out(2)" },
        at + 0.6,
      )
      .fromTo(
        tags,
        { x: 420, rotation: 40 },
        { x: 0, rotation: 0, duration: 1.3, stagger: 0.14, ease: "elastic.out(1,.45)" },
        at + 0.5,
      )
      .to(pack, { scaleX: 0, duration: 0.18, ease: "power1.in" }, at + 2.7)
      .to(pack, { scaleX: 1, duration: 0.4, ease: "back.out(2)" }, at + 2.88)
      .set(batch, { textContent: "Batch MP-09" }, at + 2.88)
      .fromTo(
        tags,
        { rotation: 0 },
        { rotation: 13, duration: 0.14, stagger: 0.1, immediateRender: false },
        at + 2.9,
      )
      .to(tags, { rotation: 0, duration: 1.2, stagger: 0.1, ease: "elastic.out(1.2,.3)" }, at + 3.1);
    tags.forEach((tag, i) => {
      count(tl, $("span", tag), PRICES[i][1], PRICES[i][2], 0.5, at + 2.95 + i * 0.1);
    });
    tl.to(tags, { y: 520, rotation: 30, duration: 0.45, stagger: 0.05, ease: "power2.in" }, AT[2] - 0.5)
      .to(pack, { scale: 0.3, autoAlpha: 0, duration: 0.35 }, AT[2] - 0.35)
      .to($(".op-batch", act), { scale: 0, duration: 0.2 }, AT[2] - 0.4)
      .set(act, { autoAlpha: 0 }, AT[2])
      .set(tags, { y: 0 }, AT[2] + 0.1)
      .set(pack, { autoAlpha: 1 }, AT[2] + 0.1);
  }

  // 3. Packs leave from the batch that expires first.
  {
    const act = acts[2];
    const at = AT[2];
    const cols = $$(".op-col", act);
    const flag = $(".op-first", act);
    const bill = $(".op-sold", act);
    tl.set(act, { autoAlpha: 1 }, at)
      .fromTo(
        cols,
        { y: 520 },
        { y: 0, duration: 0.7, stagger: 0.1, ease: "back.out(1.2)" },
        at,
      )
      .fromTo(
        $$(".op-unit", act),
        { scale: 0 },
        { scale: 1, duration: 0.3, stagger: 0.02, ease: "back.out(2)" },
        at + 0.4,
      )
      .fromTo(bill, { y: -110 }, { y: 0, duration: 0.5, ease: "back.out(1.4)" }, at + 0.7)
      .fromTo(
        flag,
        { x: 0, y: 0, scale: 0 },
        { scale: 1, duration: 0.45, ease: "back.out(2.5)" },
        at + 1.3,
      );

    // All of the first batch, then the second one takes over.
    let when = at + 1.9;
    let sold = 0;
    [6, 3].forEach((n, c) => {
      const units = $$(".op-unit", cols[c]).reverse().slice(0, n);
      const left = $(".op-left", cols[c]);
      tl.set(left, { textContent: String(BATCHES[c].qty) }, 0);
      units.forEach((unit, i) => {
        sold += 1;
        tl.to(
          unit,
          { y: -170, scale: 0.3, autoAlpha: 0, duration: 0.42, ease: "power2.in" },
          when,
        )
          .set(left, { textContent: String(BATCHES[c].qty - i - 1) }, when + 0.1)
          .set($("b", bill), { textContent: String(sold) }, when + 0.36);
        when += 0.28;
      });
      if (c === 0) {
        tl.to($(".op-label", cols[0]), { opacity: 0.6, duration: 0.3 }, when + 0.1).to(
          flag,
          {
            x: cols[1].offsetLeft - cols[0].offsetLeft,
            y: cols[1].offsetTop - cols[0].offsetTop,
            duration: 0.5,
            ease: "power2.inOut",
          },
          when + 0.1,
        );
        when += 0.75;
      }
    });
    tl.set($("b", bill), { textContent: "0" }, at)
      .to(flag, { scale: 0, duration: 0.2 }, END - 0.6)
      .to(bill, { y: -110, duration: 0.3 }, END - 0.55)
      .to(cols, { y: 520, duration: 0.4, stagger: 0.06, ease: "power2.in" }, END - 0.55)
      .set(act, { autoAlpha: 0 }, END - 0.02)
      .set($(".op-label", cols[0]), { opacity: 1 }, END - 0.02)
      .set($$(".op-unit", act), { y: 0, autoAlpha: 1 }, END - 0.01);
  }

  loop($(".op-stage"), tl);
}

export default function OneProduct() {
  const ref = useScene(build);

  return (
    <section className="product1 section" id="one-product" ref={ref}>
      <div className="container op-grid">
        <div>
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            Products
          </span>
          <SplitText
            text={"One product.\nMany barcodes, prices and batches."}
            className="section-title"
          />
          <ol className="op-steps">
            {STEPS.map((step) => (
              <li className="op-step" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className="op-time" aria-hidden="true">
                  <i />
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="op-stage" aria-hidden="true">
          <div className="op-act op-scan">
            <div className="op-screen">
              <span>
                Milk Powder
                <small className="op-size">{PACKS[0].size}</small>
              </span>
              <b className="op-price">Rs {money(PACKS[0].price)}</b>
            </div>
            {PACKS.map((pack) => (
              <div className="op-item" key={pack.id}>
                <Pack {...pack} />
                <Barcode code={pack.code} />
              </div>
            ))}
            <div className="op-beam" />
          </div>

          <div className="op-act op-prices">
            <div className="op-one">
              <Pack {...PACKS[0]} />
              <span className="op-batch">
                <span className="op-batch-name">Batch MP-09</span>
              </span>
            </div>
            <div className="op-tags">
              {PRICES.map(([name, , now]) => (
                <div className="op-tag" key={name}>
                  <small>{name}</small>
                  <b>
                    Rs <span>{money(now)}</span>
                  </b>
                </div>
              ))}
            </div>
          </div>

          <div className="op-act op-batches">
            <div className="op-sold">
              <span>Sold today</span> <b>0</b>
            </div>
            {BATCHES.map((batch, i) => (
              <div className="op-col" key={batch.name}>
                {i === 0 && <span className="op-first">Sells first</span>}
                <div className="op-units">
                  {Array.from({ length: batch.qty }, (_, n) => (
                    <i className="op-unit" key={n} />
                  ))}
                </div>
                <div className="op-label">
                  <b>
                    <span className="op-left">{batch.qty}</span> left
                  </b>
                  <span>{batch.name}</span>
                  <span>Until {batch.expiry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
