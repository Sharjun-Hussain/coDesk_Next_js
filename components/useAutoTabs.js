"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Steps through `count` tabs while `ref` is on screen, until the visitor picks
 * one. Stays still with reduced motion.
 */
export function useAutoTabs(count, ms) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (picked || !visible) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % count), ms);
    return () => clearTimeout(timer);
  }, [active, picked, visible, count, ms]);

  const pick = (index) => {
    setPicked(true);
    setActive(index);
  };

  /* Arrow keys move between tabs, as in any tab list. */
  const onKeyDown = (event) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (active + move + count) % count;
    pick(next);
    event.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  return { ref, active, pick, onKeyDown, auto: !picked && visible, visible };
}
