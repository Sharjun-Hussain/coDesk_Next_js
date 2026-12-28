"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The dashboard flattens on scroll through a CSS scroll timeline (hero.css).
 * This adds the pointer drift, and the same scroll effect for browsers that
 * have no scroll timelines yet.
 */
export default function HeroMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 769px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
      () => {
        const hero = document.querySelector(".hero");
        const stage = hero.querySelector(".hero-stage");
        const onMove = (event) => {
          gsap.to(stage, {
            "--mx": (event.clientX / window.innerWidth - 0.5) * 2,
            "--my": (event.clientY / window.innerHeight - 0.5) * 2,
            duration: 1.1,
            ease: "power3.out",
            overwrite: true,
          });
        };
        hero.addEventListener("pointermove", onMove, { passive: true });
        return () => hero.removeEventListener("pointermove", onMove);
      },
    );

    if (!CSS.supports("animation-timeline: scroll()")) {
      gsap.registerPlugin(ScrollTrigger);
      mm.add(
        "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap
            .timeline({
              defaults: { ease: "none", duration: 1 },
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: () => `+=${window.innerHeight * 0.75}`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .to(".hero-screen", { rotationX: 0, scale: 1 }, 0)
            .to(".hero-pay", { y: -70 }, 0)
            .to(".hero-phone", { y: -130 }, 0);
        },
      );
    }

    return () => mm.revert();
  }, []);

  return null;
}
