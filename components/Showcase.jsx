"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCENES } from "@/data/site";
import { ArrowUpRight, Check } from "./Icons";
import AppShot from "./AppShot";
import SplitText from "./SplitText";

/* Must match the pinned layout query in styles/showcase.css. */
const PINNED =
  "(min-width: 1024px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)";

/* Column and row of each screen on the wall. The last one is the dashboard,
   which fills the wall but is not a stop. The camera visits the rest in order. */
const SPOTS = [
  [0, 0],
  [1, 0],
  [2, 0],
  [2, 1],
  [1, 1],
  [0, 1],
];
const STOPS = SCENES.length;

/* Scroll time, in units: the wall, then a move and a pause for every screen,
   then back out to the wall. */
const REST = 0.2;
const MOVE = 1;
const PAUSE = 0.7;
const TOTAL = REST + STOPS * (MOVE + PAUSE) + MOVE + REST;
const HEADER = 84;

const clamp = (v) => Math.min(1, Math.max(0, v));
const mix = (a, b, k) => a + (b - a) * k;
const smooth = (k) => k * k * k * (k * (k * 6 - 15) + 10);

export default function Showcase() {
  const trackRef = useRef(null);
  const pinRef = useRef(null);
  const triggerRef = useRef(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const pin = pinRef.current;
    const mm = gsap.matchMedia();

    mm.add(PINNED, () => {
      const tiles = [...pin.querySelectorAll(".wall-tile")];
      const copies = [...pin.querySelectorAll(".scene-copy")];
      const head = pin.querySelector(".show-head");
      const shade = pin.querySelector(".show-shade");
      const state = { t: 0 };
      let view;

      const measure = () => {
        const vw = pin.clientWidth;
        const vh = pin.clientHeight;
        const w = Math.round(Math.min(vw * 0.64, (vh - HEADER - 74) / 0.6));
        pin.style.setProperty("--w", `${w}px`);
        const h = tiles[0].offsetHeight;
        const gap = w * 0.07;
        const wall = [3 * w + 2 * gap, 2 * h + gap];
        const at = SPOTS.map(([c, r]) => [c * (w + gap) + w / 2, r * (h + gap) + h / 2]);
        const middle = [wall[0] / 2, wall[1] / 2];
        const open = (vw * 0.8) / wall[0];
        const room = vh - HEADER;
        const whole = Math.min((vw * 0.86) / wall[0], (room - 70) / wall[1]);
        const top = head.offsetTop + head.offsetHeight + 26;
        view = {
          vw,
          vh,
          w,
          h,
          at,
          cams: [
            { c: middle, s: open, x: vw / 2, y: top + (wall[1] * open) / 2, r: 20 },
            ...at.slice(0, STOPS).map((c) => ({
              c,
              s: 1,
              x: vw - 32 - w / 2,
              y: HEADER + room / 2,
              r: 0,
            })),
            { c: middle, s: whole, x: vw / 2, y: HEADER + room / 2, r: 0 },
          ],
        };
      };

      const render = () => {
        const { vw, vh, w, h, at, cams } = view;
        // Which move are we in, and how far through it?
        const past = Math.max(0, state.t - REST);
        const leg = Math.min(STOPS, Math.floor(past / (MOVE + PAUSE)));
        const raw = clamp((past - leg * (MOVE + PAUSE)) / MOVE);
        const k = smooth(raw);
        const a = cams[leg];
        const b = cams[leg + 1];
        const across = leg > 0 && leg < STOPS;

        // Between two screens the camera steps back, then in again.
        const s = Math.exp(mix(Math.log(a.s), Math.log(b.s), k)) *
          (across ? 1 - 0.42 * Math.sin(Math.PI * k) : 1);
        // While zooming, aim so the target travels in a straight line.
        const aim = across ? k : (1 / s - 1 / a.s) / (1 / b.s - 1 / a.s);
        const cx = mix(a.c[0], b.c[0], aim);
        const cy = mix(a.c[1], b.c[1], aim);
        const x = mix(a.x, b.x, k);
        const y = mix(a.y, b.y, k);
        const r = mix(a.r, b.r, k);
        const camera = `translate(${vw / 2}px, ${vh / 2}px) perspective(1600px) translate(${x - vw / 2}px, ${y - vh / 2}px) rotateX(${r}deg) scale(${s})`;

        const near = across ? 1 - 0.85 * Math.sin(Math.PI * k) : leg === 0 ? k : 1 - k;
        tiles.forEach((tile, i) => {
          // The screen being left and the one being entered stay bright.
          let lit = 0;
          if (i === leg) lit = across ? clamp(2 * k) : 1;
          else if (i === leg - 1) lit = across ? clamp(2 - 2 * k) : 1;
          tile.style.transform = `${camera} translate(${at[i][0] - cx - w / 2}px, ${at[i][1] - cy - h / 2}px)`;
          tile.style.opacity = Math.max(lit, 1 - 0.8 * near).toFixed(3);
        });
        // Only once the screen has cleared the text side, or it would cross it.
        shade.style.opacity = clamp((near - 0.88) / 0.12).toFixed(3);

        const gone = leg === 0 ? clamp(raw / 0.4) : 1;
        head.style.opacity = 1 - gone;
        head.style.transform = `translateY(${-60 * gone}px)`;
        head.style.visibility = gone === 1 ? "hidden" : "visible";

        copies.forEach((copy, i) => {
          const arrive = i === leg ? clamp((raw - 0.62) / 0.33) : 0;
          const leave = i === leg - 1 ? 1 - clamp(raw / 0.26) : 0;
          const show = Math.max(arrive, leave);
          copy.style.opacity = show;
          copy.style.visibility = show > 0.02 ? "visible" : "hidden";
          copy.style.transform = `translateY(calc(-50% + ${arrive ? 28 * (1 - arrive) : -28 * (1 - leave)}px))`;
        });

        const now = raw > 0.5 ? leg : leg - 1;
        setActive(now < STOPS ? now : -1);
      };

      measure();
      const tween = gsap.to(state, {
        t: TOTAL,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });
      const relayout = () => {
        measure();
        render();
      };
      render();
      pin.classList.add("is-live");
      ScrollTrigger.addEventListener("refresh", relayout);
      triggerRef.current = tween.scrollTrigger;

      return () => {
        ScrollTrigger.removeEventListener("refresh", relayout);
        triggerRef.current = null;
        pin.classList.remove("is-live");
        [...tiles, ...copies, head, shade].forEach((el) => el.removeAttribute("style"));
        setActive(-1);
      };
    });

    return () => mm.revert();
  }, []);

  const goTo = (index) => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const time = REST + index * (MOVE + PAUSE) + MOVE + PAUSE / 2;
    window.scrollTo({
      top: trigger.start + ((trigger.end - trigger.start) * time) / TOTAL,
      behavior: "smooth",
    });
  };

  return (
    <section className="show" id="platform">
      <div className="show-track" ref={trackRef}>
        <div className="show-pin" ref={pinRef}>
          <div className="container show-head">
            <span className="eyebrow eyebrow-on-dark" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              Inside CoDesk
            </span>
            <SplitText
              text={"One system.\nEvery part of your day."}
              className="section-title"
            />
            <p className="section-copy" data-reveal>
              These are real CoDesk screens, shown with sample data. Bill a
              customer and your stock, ledger and reports move with it.
            </p>
          </div>

          <div className="show-stage">
            {SCENES.map((scene) => (
              <article className="scene" key={scene.id}>
                <div className="scene-copy">
                  <span className="scene-tag">{scene.tab}</span>
                  <h3>{scene.title}</h3>
                  <p>{scene.body}</p>
                  <ul>
                    {scene.points.map((point) => (
                      <li key={point}>
                        <Check size={15} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="scene-cta"
                    data-demo="demo"
                    data-plan={scene.tab}
                  >
                    See it with your products
                    <ArrowUpRight size={16} />
                  </button>
                </div>
                <div className="scene-shot wall-tile">
                  <AppShot
                    name={scene.id}
                    url={`CoDesk · ${scene.tab}`}
                    alt={scene.alt}
                    sizes="(max-width: 1023px) 92vw, 64vw"
                  />
                </div>
              </article>
            ))}
            <div className="wall-extra wall-tile" aria-hidden="true">
              <AppShot name="dashboard" url="CoDesk · Store dashboard" alt="" sizes="64vw" />
            </div>
            <div className="show-shade" aria-hidden="true" />
          </div>

          {/* A small map of the wall: shows where you are, and jumps there. */}
          <nav className="show-map" aria-label="CoDesk screens" data-on={active >= 0}>
            {SCENES.map((scene, index) => (
              <button
                key={scene.id}
                type="button"
                style={{ gridColumn: SPOTS[index][0] + 1, gridRow: SPOTS[index][1] + 1 }}
                className={index === active ? "is-active" : undefined}
                aria-current={index === active ? "step" : undefined}
                aria-label={scene.tab}
                title={scene.tab}
                onClick={() => goTo(index)}
              />
            ))}
            <i style={{ gridColumn: 1, gridRow: 2 }} />
          </nav>
        </div>
      </div>
    </section>
  );
}
