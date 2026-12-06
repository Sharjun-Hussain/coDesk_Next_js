"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import Logo from "./Logo";
import { ArrowUpRight } from "./Icons";
import { NAV, SITE } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (href) =>
    href.startsWith("#") && !isHome ? `/${href}` : href;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const [hoveredHref, setHoveredHref] = useState("");
  const navRef = useRef(null);
  const gliderRef = useRef(null);
  const linkRefs = useRef({});

  const targetHref = hoveredHref || activeHref;

  useEffect(() => {
    setHoveredHref("");
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncGlider = () => {
      const nav = navRef.current;
      const glider = gliderRef.current;
      if (!nav || !glider) return;

      gsap.killTweensOf(glider);

      const targetEl = targetHref ? linkRefs.current[targetHref] : null;
      if (!targetEl) {
        gsap.to(glider, {
          autoAlpha: 0,
          duration: 0.22,
          ease: "power2.out",
          overwrite: true,
        });
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const linkRect = targetEl.getBoundingClientRect();
      gsap.to(glider, {
        x: linkRect.left - navRect.left,
        width: linkRect.width,
        autoAlpha: 1,
        duration: 0.36,
        ease: "power3.out",
        overwrite: true,
      });
    };

    syncGlider();
    window.addEventListener("resize", syncGlider);
    return () => window.removeEventListener("resize", syncGlider);
  }, [targetHref, pathname]);

  useEffect(() => {
    const routeDefaultHref =
      pathname === "/pricing" ? "#pricing" : pathname === "/faq" ? "#faq" : "";

    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 160) {
        setActiveHref(routeDefaultHref);
        return;
      }

      const probeY = window.innerHeight * 0.32;
      let current = routeDefaultHref;
      for (const item of NAV) {
        const id = item.href.replace(/^#/, "");
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > 80) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    const onWindowBlur = () => setHoveredHref("");

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onWindowBlur);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    document.documentElement.classList.add("menu-open");
    window.dispatchEvent(new CustomEvent("codesk:lock", { detail: true }));

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      document.documentElement.classList.remove("menu-open");
      window.dispatchEvent(new CustomEvent("codesk:lock", { detail: false }));
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}
        onMouseLeave={() => setHoveredHref("")}
        onPointerLeave={() => setHoveredHref("")}
      >
        <div className="container header-inner">
          <div className="header-brand">
            <a
              href={isHome ? "#top" : "/"}
              className="brand-link"
              aria-label="CoDesk — back to top"
              onClick={() => setOpen(false)}
            >
              <Logo />
            </a>
          </div>

          <nav
            className="desktop-nav"
            aria-label="Primary navigation"
            ref={navRef}
            onMouseLeave={() => setHoveredHref("")}
            onPointerLeave={() => setHoveredHref("")}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setHoveredHref("");
              }
            }}
          >
            <span className="nav-glider" ref={gliderRef} aria-hidden="true" />
            {NAV.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  ref={(el) => {
                    if (el) linkRefs.current[item.href] = el;
                  }}
                  href={resolveHref(item.href)}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onPointerEnter={() => setHoveredHref(item.href)}
                  onFocus={() => setHoveredHref(item.href)}
                  onClick={() => setHoveredHref("")}
                >
                  <span className="nav-link-flip">
                    <span className="nav-link-track">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <a
              className="header-signin"
              href={SITE.appUrl}
              rel="noopener noreferrer"
            >
              Sign in
            </a>
            <button
              type="button"
              className="btn btn-sm header-cta"
              data-demo="demo"
              data-magnetic
              onClick={() => setOpen(false)}
            >
              <span className="header-cta-full">Book a demo</span>
              <span className="header-cta-short">Demo</span>
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className={`menu-toggle${open ? " is-open" : ""}`}
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="menu-toggle-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`nav-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="nav-drawer-bg" aria-hidden="true" />
        <div className="nav-drawer-inner container">
          <div className="nav-drawer-body">
            <div className="nav-drawer-top">
              <span className="nav-drawer-label">Navigation</span>
            </div>

            <nav className="nav-drawer-links" aria-label="Mobile navigation">
              {NAV.map((item, index) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={resolveHref(item.href)}
                    className={`nav-drawer-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    style={{ transitionDelay: open ? `${0.14 + index * 0.05}s` : "0s" }}
                    onClick={() => setOpen(false)}
                  >
                    <span className="nav-drawer-index">0{index + 1}</span>
                    <span className="nav-drawer-text">{item.label}</span>
                    <ArrowUpRight size={20} />
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="nav-drawer-foot">
            <div className="nav-drawer-actions">
              <button
                type="button"
                className="btn btn-acid btn-lg btn-block"
                data-demo="demo"
                onClick={() => setOpen(false)}
              >
                Book a 20-minute demo
                <ArrowUpRight size={18} />
              </button>
              <a
                className="btn btn-ghost btn-lg btn-block"
                href={SITE.appUrl}
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Sign in to CoDesk
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="nav-drawer-contact">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
