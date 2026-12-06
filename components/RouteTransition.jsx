"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

export default function RouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const prevPathRef = useRef(pathname);
  const navigatingRef = useRef(false);
  const accentLayerRef = useRef(null);
  const darkLayerRef = useRef(null);
  const [active, setActive] = useState(false);

  const playExit = () => {
    const accent = accentLayerRef.current;
    const dark = darkLayerRef.current;
    if (!accent || !dark) {
      setActive(false);
      navigatingRef.current = false;
      return;
    }

    gsap.killTweensOf([accent, dark]);
    gsap
      .timeline({
        onComplete: () => {
          setActive(false);
          navigatingRef.current = false;
        },
      })
      .to(dark, {
        yPercent: -100,
        duration: 0.38,
        ease: "power4.inOut",
      })
      .to(
        accent,
        {
          yPercent: -100,
          duration: 0.38,
          ease: "power4.inOut",
        },
        "-=0.32",
      );
  };

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (navigatingRef.current) {
      const frame = requestAnimationFrame(playExit);
      return () => cancelAnimationFrame(frame);
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = e.target.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || !rawHref.startsWith("/") || rawHref.startsWith("//")) {
        return;
      }

      const url = new URL(rawHref, window.location.origin);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathname && url.hash) return;
      if (url.pathname === pathname && !url.hash) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduce) return;

      e.preventDefault();
      if (navigatingRef.current) return;
      navigatingRef.current = true;
      setActive(true);

      requestAnimationFrame(() => {
        const accent = accentLayerRef.current;
        const dark = darkLayerRef.current;
        if (!accent || !dark) {
          router.push(`${url.pathname}${url.search}${url.hash}`);
          return;
        }

        gsap.killTweensOf([accent, dark]);
        gsap
          .timeline({
            onComplete: () => {
              router.push(`${url.pathname}${url.search}${url.hash}`);
            },
          })
          .set([accent, dark], { yPercent: 100, autoAlpha: 1 })
          .to(accent, {
            yPercent: 0,
            duration: 0.28,
            ease: "power3.inOut",
          })
          .to(
            dark,
            {
              yPercent: 0,
              duration: 0.28,
              ease: "power3.inOut",
            },
            0.06,
          );
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, router]);

  if (!active) return null;

  return (
    <div className="route-transition" aria-hidden="true">
      <div className="route-transition-layer is-accent" ref={accentLayerRef} />
      <div className="route-transition-layer is-dark" ref={darkLayerRef} />
    </div>
  );
}
