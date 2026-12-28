"use client";

import gsap from "gsap";
import { count, useScene } from "./LiveScene";
import { money } from "./samples";
import SplitText from "./SplitText";

/* Longitude and latitude to map units. */
const SCALE = 150;
const at = (lon, lat) => [
  Math.round((lon - 79.6) * SCALE * 0.99 * 10) / 10,
  Math.round((9.95 - lat) * SCALE * 10) / 10,
];

/* The coast of Sri Lanka, clockwise from Point Pedro. */
const COAST = [
  [80.25, 9.83], [80.42, 9.68], [80.62, 9.48], [80.82, 9.27], [80.95, 9.0], [81.19, 8.71],
  [81.24, 8.55], [81.4, 8.3], [81.55, 7.95], [81.7, 7.73], [81.84, 7.4], [81.88, 7.1],
  [81.82, 6.75], [81.6, 6.45], [81.33, 6.2], [81.12, 6.11], [80.8, 6.01], [80.59, 5.92],
  [80.43, 5.95], [80.22, 6.02], [80.08, 6.18], [79.99, 6.45], [79.93, 6.7], [79.84, 6.95],
  [79.82, 7.25], [79.79, 7.6], [79.81, 7.95], [79.72, 8.15], [79.76, 8.45], [79.92, 8.62],
  [79.92, 8.9], [80.05, 9.1], [80.12, 9.35], [80.04, 9.52], [79.88, 9.68], [79.95, 9.8],
].map(([lon, lat]) => at(lon, lat));

const inside = (x, y) => {
  let hit = false;
  for (let i = 0, j = COAST.length - 1; i < COAST.length; j = i, i += 1) {
    const [xi, yi] = COAST[i];
    const [xj, yj] = COAST[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};

/* The island as a grid of dots, in one path. */
const DOTS = (() => {
  const step = 12.5;
  let d = "";
  for (let row = 0; row * step < 620; row += 1) {
    for (let x = row % 2 ? step / 2 : 0; x < 350; x += step) {
      if (inside(x, row * step)) d += `M${x} ${row * step}h.01`;
    }
  }
  return d;
})();

/* Sample shops. `sale` is the bill that comes in while you watch. */
const SHOPS = [
  { id: "colombo", name: "Colombo", at: at(79.93, 6.93), today: 84200, sale: 4490 },
  { id: "kandy", name: "Kandy", at: at(80.64, 7.29), today: 46500, sale: 2980 },
  { id: "galle", name: "Galle", at: at(80.26, 6.12), today: 38900, sale: 1250 },
  { id: "jaffna", name: "Jaffna", at: at(80.08, 9.64), today: 31400, sale: 3400 },
  { id: "batticaloa", name: "Batticaloa", at: at(81.62, 7.72), today: 22700, sale: 860 },
];
const BEFORE = SHOPS.reduce((sum, shop) => sum + shop.today, 0);
const AFTER = SHOPS.reduce((sum, shop) => sum + shop.today + shop.sale, 0);
const BIGGEST = 92000;

const [CX, CY] = SHOPS[0].at;
const [JX, JY] = SHOPS[3].at;
const ROAD = `M${CX} ${CY}C${CX + 10} ${CY - 130} ${JX + 85} ${JY + 190} ${JX} ${JY}`;

const SEND = 40;
const STOCK = { colombo: 120, jaffna: 4 };

function build({ $, $$, loop }) {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
  const total = $(".br-total span");
  const pins = $$(".br-pin");
  const rows = $$(".br-row");

  tl.fromTo(
    pins,
    { y: -90, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.09, ease: "bounce.out" },
    0,
  );

  // Bills come in from every shop, and the total keeps up.
  let sum = BEFORE;
  [0, 2, 1, 4, 3].forEach((shop, i) => {
    const when = 0.9 + i * 0.62;
    const { today, sale } = SHOPS[shop];
    const row = rows[shop];
    tl.fromTo(
      $(".br-wave", pins[shop]),
      { scale: 0.4, opacity: 1, transformOrigin: "50% 50%" },
      { scale: 4.4, opacity: 0, duration: 1, ease: "power2.out", immediateRender: false },
      when,
    )
      .fromTo(
        $(".br-bill", pins[shop]),
        { y: 8, scale: 0.4, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)" },
        when,
      )
      .to($(".br-bill", pins[shop]), { y: -26, autoAlpha: 0, duration: 0.4 }, when + 0.95)
      .fromTo(
        row,
        { backgroundColor: "rgba(255,46,196,.34)" },
        { backgroundColor: "rgba(255,46,196,0)", duration: 0.9, immediateRender: false },
        when + 0.15,
      )
      .fromTo(
        $("i", row),
        { scaleX: today / BIGGEST },
        { scaleX: (today + sale) / BIGGEST, duration: 0.5 },
        when + 0.15,
      );
    count(tl, $("b", row), today, today + sale, 0.45, when + 0.15);
    count(tl, total, sum, sum + sale, 0.45, when + 0.15);
    sum += sale;
  });

  // Jaffna is nearly out of rice; Colombo has plenty.
  const need = $(".br-need");
  const have = $(".br-have");
  const state = $(".br-state");
  const truck = $(".br-truck");
  const road = $(".br-road");
  const done = $(".br-done");
  const length = road.getTotalLength();
  const trip = { p: 0 };
  const drive = () => {
    const p = road.getPointAtLength(length * trip.p);
    truck.setAttribute("transform", `translate(${p.x} ${p.y})`);
  };
  tl.set(state, { textContent: "Low stock" }, 0)
    .fromTo(
      need,
      { scale: 0, backgroundColor: "#ffd9df" },
      { scale: 1, duration: 0.5, ease: "back.out(1.8)" },
      4.5,
    )
    .to(need, { x: 7, duration: 0.06, repeat: 7, yoyo: true }, 5)
    .fromTo(have, { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(1.8)" }, 5.5)
    .fromTo(road, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 6)
    .fromTo(truck, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 6.2)
    .fromTo(
      trip,
      { p: 0 },
      { p: 1, duration: 2.3, ease: "power2.inOut", onUpdate: drive },
      6.4,
    )
    .set(done, { strokeDasharray: length }, 0)
    .fromTo(
      done,
      { strokeDashoffset: length, opacity: 1 },
      { strokeDashoffset: 0, duration: 2.3, ease: "power2.inOut" },
      6.4,
    )
    .to(truck, { opacity: 0, duration: 0.2 }, 8.7)
    .set(state, { textContent: "Restocked" }, 8.75)
    .to(need, { backgroundColor: "#d3f8e8", duration: 0.25 }, 8.75)
    .fromTo(
      need,
      { scale: 1.12 },
      { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)", immediateRender: false },
      8.75,
    )
    .to([need, have], { scale: 0, duration: 0.3, ease: "power2.in" }, 11)
    .to([road, done], { opacity: 0, duration: 0.3 }, 11)
    .to(pins, { autoAlpha: 0, duration: 0.3 }, 11.1);
  count(tl, $("b", have), STOCK.colombo, STOCK.colombo - SEND, 0.7, 6.4);
  count(tl, $("b", need), STOCK.jaffna, STOCK.jaffna + SEND, 0.7, 8.75);

  loop($(".br-map"), tl);
}

export default function Branches() {
  const ref = useScene(build);

  return (
    <section className="branches section" id="branches" ref={ref}>
      <div className="container br-grid">
        <div>
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            Branches
          </span>
          <SplitText text={"Every branch.\nOne screen."} className="section-title" />
          <p className="section-copy" data-reveal>
            See what each shop is selling, wherever you are. When one runs low,
            send stock from another and both counts change together.
          </p>

          <div className="br-board" aria-hidden="true">
            <div className="br-total">
              All branches today
              <strong>
                Rs <span>{money(AFTER)}</span>
              </strong>
            </div>
            {SHOPS.map((shop) => (
              <div className="br-row" key={shop.id}>
                {shop.name}
                <span className="ls-bar">
                  <i style={{ transform: `scaleX(${(shop.today + shop.sale) / BIGGEST})` }} />
                </span>
                <b>{money(shop.today + shop.sale)}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="br-map" aria-hidden="true">
          <div className="br-island">
            <svg viewBox="0 0 350 620">
              <path className="br-dots" d={DOTS} />
              <path className="br-road" d={ROAD} />
              <path className="br-done" d={ROAD} />
              <g className="br-truck" transform={`translate(${JX} ${JY})`}>
                <circle r="17" fill="#fff" />
                <path
                  d="M-10-6H2V5H-10ZM3-3H7L10 1V5H3Z"
                  fill="#6a2ff0"
                  stroke="#6a2ff0"
                  strokeLinejoin="round"
                />
                <circle cx="-6" cy="6" r="2.6" fill="#150e33" />
                <circle cx="5.5" cy="6" r="2.6" fill="#150e33" />
              </g>
            </svg>
            {SHOPS.map((shop) => (
              <div
                className={`br-pin br-pin-${shop.id}`}
                key={shop.id}
                style={{ left: `${(shop.at[0] / 350) * 100}%`, top: `${(shop.at[1] / 620) * 100}%` }}
              >
                <i className="br-wave" />
                <i className="br-dot" />
                <span className="br-name">{shop.name}</span>
                <span className="br-bill">+ Rs {money(shop.sale)}</span>
              </div>
            ))}
            <div className="br-stock br-need">
              <span className="br-state">Restocked</span>
              Samba Rice
              <b>{STOCK.jaffna + SEND}</b>
            </div>
            <div className="br-stock br-have">
              <span>Sending {SEND}</span>
              Samba Rice
              <b>{STOCK.colombo - SEND}</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
