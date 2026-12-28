"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Smooth wheel scrolling for mouse users. Touch keeps native scrolling. */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!allowed) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    let lenis;
    let observer;
    let cancelled = false;
    const tick = (time) => lenis.raf(time * 1000);

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        lerp: 0.11,
        prevent: (node) => Boolean(node.closest?.("[role='dialog'], dialog")),
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      const sync = () => {
        const locked =
          root.classList.contains("modal-open") || root.classList.contains("menu-open");
        if (locked) lenis.stop();
        else lenis.start();
      };
      observer = new MutationObserver(sync);
      observer.observe(root, { attributes: true, attributeFilter: ["class"] });
      sync();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
