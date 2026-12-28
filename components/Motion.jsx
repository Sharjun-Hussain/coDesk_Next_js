"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Entrance motion for content below the fold. Nothing on screen is hidden. */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const belowFold = (el) =>
      el.getBoundingClientRect().top > window.innerHeight;

    const fadeUp = (targets, trigger, stagger = 0) =>
      gsap.from(targets, {
        y: 16,
        autoAlpha: 0,
        duration: 0.6,
        stagger,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger, start: "top 92%", once: true },
      });

    const ctx = gsap.context(() => {
      gsap.utils
        .toArray("[data-reveal]")
        .filter(belowFold)
        .forEach((el) => {
          const lines = el.querySelectorAll(".title-line");
          if (!lines.length) {
            fadeUp(el, el);
            return;
          }
          // Headings rise line by line.
          gsap.from(lines, {
            y: 34,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

      gsap.utils
        .toArray("[data-reveal-group]")
        .filter(belowFold)
        .forEach((group) => {
          const items = group.querySelectorAll(".reveal-item");
          if (items.length) fadeUp(items, group, 0.06);
        });

      // Large visuals move a little slower than the page.
      gsap.utils.toArray("[data-drift]").forEach((el) => {
        gsap.fromTo(
          el.querySelector("img").parentElement,
          { y: 60, rotationY: -16 },
          {
            y: -60,
            rotationY: 10,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
