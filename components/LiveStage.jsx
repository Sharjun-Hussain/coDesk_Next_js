"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Plays a picture made of CSS movements, then starts it again. The children
 * are the finished picture: without JavaScript or with reduced motion that is
 * what shows. `eager` plays at once, for the top of a page.
 */
export default function LiveStage({ seconds = 7, eager = false, className = "", children }) {
  const ref = useRef(null);
  const [near, setNear] = useState(eager);
  const [visible, setVisible] = useState(eager);
  const [run, setRun] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const close = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: "60% 0px" },
    );
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.3,
    });
    close.observe(ref.current);
    seen.observe(ref.current);
    return () => {
      close.disconnect();
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const out = setTimeout(() => setLeaving(true), seconds * 1000 - 300);
    const again = setTimeout(() => {
      setLeaving(false);
      setRun((n) => n + 1);
    }, seconds * 1000);
    return () => {
      clearTimeout(out);
      clearTimeout(again);
      setLeaving(false);
    };
  }, [visible, run, seconds]);

  return (
    <div
      ref={ref}
      className={`ms${near ? " is-live" : ""}${visible ? "" : " is-paused"}${leaving ? " is-leaving" : ""} ${className}`}
      aria-hidden="true"
    >
      <div className="ms-canvas" key={run}>
        {children}
      </div>
    </div>
  );
}
