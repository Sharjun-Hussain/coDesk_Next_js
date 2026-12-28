"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Where to scroll for `el`, ignoring sticky offsets and running animations. */
function restingTop(el) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const { position } = el.style;
  el.style.position = "relative";
  let top = 0;
  for (let node = el; node; node = node.offsetParent) top += node.offsetTop;
  el.style.position = position;
  return Math.max(0, top - margin);
}

/** Makes plain internal <a> links change page, or section, without a reload. */
export default function ClientLinks() {
  const router = useRouter();

  useEffect(() => {
    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = event.target.closest?.("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return;
      }
      const href = anchor.getAttribute("href");
      if (!href || !/^(#.|\/(?!\/))/.test(href)) return;

      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) {
        const target = url.hash && document.getElementById(url.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        // Going through pushState keeps Next.js aware of the entry. A native
        // "#" jump does not, and Back from another page would then show the
        // wrong content.
        if (url.hash !== window.location.hash) {
          window.history.pushState(null, "", url.hash);
        }
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: restingTop(target), behavior: reduce ? "instant" : "smooth" });
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        return;
      }

      event.preventDefault();
      router.push(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  return null;
}
