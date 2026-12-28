"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PARTNERS } from "@/data/site";
import { ArrowRight, ArrowUpRight } from "./Icons";
import Logo from "./Logo";

const COUNT = PARTNERS.length + 1; // the last side invites the next partner
const SECONDS = 3.4;

/** "CoDesk +" and one big tile that turns from partner to partner. The section
    keeps its size however many partners there are. */
export default function Partners() {
  const ref = useRef(null);
  const [{ now, before }, setTurn] = useState({ now: 0, before: -1 });
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);

  const turnTo = (next) =>
    setTurn((turn) => (turn.now === next ? turn : { now: next, before: turn.now }));

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.4,
    });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setTimeout(() => turnTo((now + 1) % COUNT), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [visible, held, now]);

  const side = (index) => ({
    className: `plus-side${index === now ? " is-on" : ""}${index === before ? " is-off" : ""}${
      before < 0 ? " is-first" : ""
    }`,
    inert: index !== now,
  });

  return (
    <section className="partners section" id="partners" aria-labelledby="partners-title">
      <div className="container">
        <h2 className="section-title" id="partners-title">
          Our partners.
        </h2>

        <div
          className="plus"
          ref={ref}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <Logo />
          <span className="plus-sign" aria-hidden="true" />

          <div className="plus-tile">
            {PARTNERS.map(({ name, url, logo, body, color, ink }, index) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ background: color, color: ink }}
                {...side(index)}
              >
                <img src={logo} alt={name} width={420} height={120} loading="lazy" />
                <span>
                  {body}
                  <ArrowUpRight size={18} />
                </span>
              </a>
            ))}
            <Link href="/partners#apply" {...side(COUNT - 1)}>
              <b>You?</b>
              <span>
                Become a partner
                <ArrowRight size={18} />
              </span>
            </Link>
          </div>
        </div>

        <div className="plus-dots">
          {[...PARTNERS.map(({ name }) => name), "Become a partner"].map((name, index) => (
            <button
              key={name}
              type="button"
              aria-label={`Show: ${name}`}
              aria-current={index === now}
              onClick={() => turnTo(index)}
            >
              <i />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
