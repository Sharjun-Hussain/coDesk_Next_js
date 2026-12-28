"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENTS } from "@/data/site";

/* [sign, text] */
const COLORS = [
  ["#6a2ff0", "#fff"],
  ["#ffd640", "#150e33"],
  ["#04805a", "#fff"],
  ["#d6246e", "#fff"],
  ["#150e33", "#fff"],
  ["#0a62c4", "#fff"],
];

/** Our clients' shop signs, hanging from a rail that rolls by. */
export default function LogoMarquee() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);

  return (
    <section
      className={`proof${visible ? "" : " is-paused"}`}
      ref={ref}
      aria-labelledby="proof-title"
    >
      <h2 id="proof-title">These businesses run on CoDesk.</h2>

      <ul className="sr-only">
        {CLIENTS.map((client) => (
          <li key={client}>{client}</li>
        ))}
      </ul>

      {/* Two equal halves, each wider than any screen: the loop has no gap. */}
      <div className="signs" aria-hidden="true">
        <div className="signs-track">
          {[...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, i) => {
            const [color, text] = COLORS[i % CLIENTS.length % COLORS.length];
            return (
              <span
                className="sign"
                key={i}
                style={{ "--sign": color, color: text, "--sway": `${-(i % CLIENTS.length) * 0.7}s` }}
              >
                <svg viewBox="0 0 120 48" fill="none" stroke="#150e33" strokeWidth="3" strokeLinejoin="round">
                  <path d="M6 48 60 4l54 44" />
                  <circle cx="60" cy="4" r="6" fill="#ffd640" />
                </svg>
                <b>{client}</b>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
