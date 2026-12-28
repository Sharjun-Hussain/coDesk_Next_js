"use client";

import { useEffect, useRef, useState } from "react";
import { money } from "./samples";

/** A price that counts to its new number whenever `value` changes. */
export default function CountTo({ value }) {
  const ref = useRef(null);
  const shown = useRef(value);
  // React writes the first price; after that the numbers are written here.
  const [first] = useState(value);

  useEffect(() => {
    const from = shown.current;
    if (from === value) return undefined;
    const write = (n) => {
      shown.current = n;
      ref.current.textContent = `Rs ${money(n)}`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      write(value);
      return undefined;
    }

    let frame;
    let start;
    const step = (now) => {
      start ??= now;
      const t = Math.min((now - start) / 700, 1);
      write(t === 1 ? value : from + (value - from) * (1 - (1 - t) ** 4));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <strong ref={ref} className="count-to">
      {`Rs ${money(first)}`}
    </strong>
  );
}
