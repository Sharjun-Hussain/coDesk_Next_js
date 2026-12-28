"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Sample products used by the animated sections. They add up to Rs 4,490. */
export const ITEMS = [
  { id: "burger", name: "Chicken Burger", price: 950 },
  { id: "rice", name: "Samba Rice 1kg", price: 290 },
  { id: "choc", name: "Milk Chocolate", price: 680 },
  { id: "pizza", name: "Margherita Pizza", price: 2450 },
  { id: "chips", name: "Potato Chips", price: 120 },
];
export const TOTAL = ITEMS.reduce((sum, item) => sum + item.price, 0);

export const money = (n) => Math.round(n).toLocaleString("en-US");

/** Adds a counting number to a timeline. */
export function count(tl, el, from, to, duration, at) {
  const state = { v: from };
  if (at > 0 && !tl.data?.has(el)) {
    // Show the first number from the start of every loop.
    tl.data = (tl.data ?? new Set()).add(el);
    tl.set(el, { textContent: money(from) }, 0);
  }
  tl.fromTo(
    state,
    { v: from },
    {
      v: to,
      duration,
      ease: "power1.out",
      immediateRender: false,
      onUpdate() {
        el.textContent = money(state.v);
      },
    },
    at,
  );
}

/**
 * Runs looping timelines inside a section. The markup is the finished picture,
 * so it stands on its own without JavaScript and with reduced motion.
 *
 * `build({ root, $, $$, loop })` makes the timelines; `loop(el, tl)` plays one
 * only while `el` is on screen. Everything is built shortly before the section
 * arrives, and again when its width changes.
 */
export function useScene(build) {
  const ref = useRef(null);
  const buildRef = useRef(build);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const $ = (selector, from = root) => from.querySelector(selector);
    const $$ = (selector, from = root) => [...from.querySelectorAll(selector)];
    let ctx;
    let watchers = [];
    let width = 0;
    let timer;

    const stop = () => {
      watchers.forEach((w) => w.disconnect());
      watchers = [];
      ctx?.revert();
      ctx = undefined;
      root.classList.remove("is-live");
    };

    const start = () => {
      stop();
      width = root.clientWidth;
      root.classList.add("is-live");
      const loop = (el, tl) => {
        tl.pause(0);
        const io = new IntersectionObserver(
          ([entry]) => (entry.isIntersecting ? tl.play() : tl.pause()),
          { threshold: 0.2 },
        );
        io.observe(el);
        watchers.push(io);
      };
      const watch = (io) => watchers.push(io);
      ctx = gsap.context(() => buildRef.current({ root, $, $$, loop, watch }), root);
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        start();
      },
      { rootMargin: "80% 0px" },
    );
    near.observe(root);

    const resize = new ResizeObserver(() => {
      if (!ctx || root.clientWidth === width) return;
      clearTimeout(timer);
      timer = setTimeout(start, 200);
    });
    resize.observe(root);

    return () => {
      clearTimeout(timer);
      near.disconnect();
      resize.disconnect();
      stop();
    };
  }, []);

  return ref;
}

export function ItemRow({ item }) {
  return (
    <div className="ls-row ls-item">
      <Photo id={item.id} />
      <span>{item.name}</span>
      <b>{money(item.price)}</b>
    </div>
  );
}

export function Photo({ id }) {
  return (
    <img
      className="ls-photo"
      src={`/app/items/${id}.webp`}
      alt=""
      width={104}
      height={104}
      loading="lazy"
      decoding="async"
    />
  );
}
