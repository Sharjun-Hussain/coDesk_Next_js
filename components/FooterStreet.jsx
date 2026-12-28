"use client";

import { useEffect, useRef } from "react";

const LETTERS = [
  ["C", "#8a5bff"],
  ["o", "#ffd640"],
  ["D", "#ff5fa8"],
  ["e", "#1ec98b"],
  ["s", "#5aa2ff"],
  ["k", "#ff8a3d"],
];

/* The traffic starts 18% of the street before it, 13% wide, and needs 7.2s to
   reach the far end. Same numbers as fs-drive in styles/footer.css. */
const START = 18;
const VEHICLE = 13;
const DRIVE = 7.2;

function Wheel({ x }) {
  return (
    <g className="fs-wheel" style={{ transformOrigin: `${x}px 68px` }}>
      <circle cx={x} cy="68" r="12" fill="#0b0620" />
      <circle cx={x} cy="68" r="5.5" fill="#d8d2ec" />
      <path d={`M${x} 58v20M${x - 10} 68h20`} stroke="#4a4270" strokeWidth="2" />
    </g>
  );
}

const Beam = ({ x, y }) => (
  <path d={`M${x} ${y}l54 -9v34l-54 -15z`} fill="#fff3b0" opacity=".28" />
);

function Van() {
  return (
    <svg viewBox="0 0 160 80">
      <Beam x={150} y={46} />
      <path d="M6 14a8 8 0 0 1 8-8h84v62H6z" fill="#fff" />
      <path d="M98 20h24c5 0 9 2 12 6l12 15c3 3 4 6 4 10v17H98z" fill="#6a2ff0" />
      <path d="M106 27h16c3 0 5 1 7 3l9 12h-32z" fill="#cfe6ff" />
      <rect x="143" y="46" width="7" height="9" rx="3" fill="#ffd640" />
      <image href="/codesk-logo.webp" x="26" y="18" width="50" height="32" />
      <Wheel x={34} />
      <Wheel x={120} />
    </svg>
  );
}

function TukTuk() {
  return (
    <svg viewBox="0 0 160 80">
      <Beam x={122} y={50} />
      <path d="M22 40h26v26H28c-4 0-6-2-6-6z" fill="#ff4b3e" />
      <path d="M94 34l10 0c10 4 17 13 19 24l-9 4H92z" fill="#ff4b3e" />
      <path d="M40 60h60v8H40z" fill="#ff4b3e" />
      <path d="M86 12l18 24" stroke="#cfe6ff" strokeWidth="5" strokeLinecap="round" />
      <path d="M48 14v28" stroke="#fff" strokeWidth="3" />
      <circle cx="74" cy="28" r="7.5" fill="#c98a5b" />
      <path d="M62 60V48c0-7 5-11 12-11s12 4 12 11v12z" fill="#1ec98b" />
      <path d="M80 46l16-4" stroke="#c98a5b" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 40c0-20 6-32 22-32h42c5 0 8 2 10 6v4H46c-4 0-6 3-6 8v14z" fill="#fff" />
      <rect x="115" y="47" width="8" height="8" rx="4" fill="#ffd640" />
      <Wheel x={38} />
      <Wheel x={112} />
    </svg>
  );
}

/** The CoDesk name standing on a street. Each letter hops over the traffic. */
export default function FooterStreet() {
  const ref = useRef(null);

  useEffect(() => {
    const street = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const place = () => {
      const width = street.clientWidth;
      for (const letter of street.querySelectorAll(".fs-letter")) {
        const middle = ((letter.offsetLeft + letter.offsetWidth / 2) / width) * 100;
        const meet = ((middle + START - VEHICLE / 2) / (100 + START)) * DRIVE;
        letter.style.setProperty("--meet", `${meet.toFixed(2)}s`);
      }
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(street);
    street.classList.add("is-ready");

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.25) street.classList.add("is-in");
        street.classList.toggle("is-paused", !entry.isIntersecting);
      },
      { threshold: [0, 0.25] },
    );
    seen.observe(street);
    return () => {
      size.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div className="fs" ref={ref} aria-hidden="true">
      <div className="fs-word">
        {LETTERS.map(([letter, color], i) => (
          <span className="fs-letter" key={letter} style={{ color, "--i": i }}>
            <i>
              <b>{letter}</b>
            </i>
          </span>
        ))}
      </div>
      <div className="fs-vehicle">
        <Van />
      </div>
      <div className="fs-vehicle is-second">
        <TukTuk />
      </div>
      <div className="fs-road" />
    </div>
  );
}
