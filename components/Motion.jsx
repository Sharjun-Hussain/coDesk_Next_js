"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const formatNumber = (value, decimals) =>
  Number(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const ctx = gsap.context(() => {
      if (!reduce) {
        /* Scroll reveals -------------------------------------------------- */
        gsap.utils.toArray("[data-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 34, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll(".reveal-item");
          if (!items.length) return;
          gsap.fromTo(
            items,
            { y: 44, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.09,
              ease: "power3.out",
              scrollTrigger: { trigger: group, start: "top 86%", once: true },
            },
          );
        });

        /* Split headings -------------------------------------------------- */
        gsap.utils.toArray("[data-split]").forEach((el) => {
          const inners = el.querySelectorAll(".split-inner");
          if (!inners.length) return;
          gsap.fromTo(
            inners,
            { yPercent: 118, rotate: 2.5 },
            {
              yPercent: 0,
              rotate: 0,
              duration: 1.15,
              stagger: 0.032,
              ease: "power4.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        /* Counters -------------------------------------------------------- */
        gsap.utils.toArray("[data-count]").forEach((el) => {
          const target = Number.parseFloat(el.dataset.count || "0");
          const decimals = Number.parseInt(el.dataset.decimals || "0", 10);
          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 2.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
              onEnter: () => {
                el.textContent = formatNumber(0, decimals);
              },
            },
            onUpdate: () => {
              el.textContent = formatNumber(state.value, decimals);
            },
          });
        });

        /* Gentle parallax -------------------------------------------------- */
        gsap.utils.toArray("[data-parallax]").forEach((el) => {
          const distance = Number.parseFloat(el.dataset.parallax || "60");
          gsap.fromTo(
            el,
            { y: distance * -0.5 },
            {
              y: distance * 0.5,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        });
      }

      /* Spotlight cards ---------------------------------------------------- */
      if (finePointer && !reduce) {
        document.querySelectorAll("[data-spotlight]").forEach((el) => {
          const onMove = (event) => {
            const rect = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
            el.style.setProperty("--my", `${event.clientY - rect.top}px`);
          };
          el.addEventListener("pointermove", onMove);
        });
      }

      /* Tilt ---------------------------------------------------------------- */
      if (finePointer && !reduce) {
        document.querySelectorAll("[data-tilt]").forEach((el) => {
          const rotateX = gsap.quickTo(el, "rotationX", {
            duration: 0.7,
            ease: "power3.out",
          });
          const rotateY = gsap.quickTo(el, "rotationY", {
            duration: 0.7,
            ease: "power3.out",
          });

          const onMove = (event) => {
            const rect = el.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width - 0.5;
            const py = (event.clientY - rect.top) / rect.height - 0.5;
            rotateX(-py * 5);
            rotateY(px * 7);
          };
          const onLeave = () => {
            rotateX(0);
            rotateY(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
        });
      }

      /* Magnetic buttons ---------------------------------------------------- */
      if (finePointer && !reduce) {
        document.querySelectorAll("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

          const onMove = (event) => {
            const rect = el.getBoundingClientRect();
            xTo((event.clientX - rect.left - rect.width / 2) * 0.16);
            yTo((event.clientY - rect.top - rect.height / 2) * 0.22);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    const refreshTimer = window.setTimeout(refresh, 900);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
