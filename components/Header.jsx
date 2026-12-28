"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import Logo from "./Logo";
import { ShopArt } from "./ShopArt";
import { ArrowRight, ArrowUpRight, Chart, ChevronDown, IdCard, Receipt, Users } from "./Icons";
import { CORE_MENU, INDUSTRIES, NAV, SITE } from "@/data/site";

const MenuScene = dynamic(() => import("./MenuScene"), { ssr: false });

const ICONS = { sales: Receipt, accounting: Chart, crm: Users, hrm: IdCard };

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (href) => (href.startsWith("#") && !isHome ? `/${href}` : href);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // the phone menu
  const [menu, setMenu] = useState(""); // the open picture menu
  const [suite, setSuite] = useState(CORE_MENU[0]);
  const [activeHref, setActiveHref] = useState("");
  const [hoveredHref, setHoveredHref] = useState("");
  const navRef = useRef(null);
  const gliderRef = useRef(null);
  const megaRef = useRef(null);
  const closing = useRef(0);
  const pointer = useRef("mouse");

  const openItem = NAV.find((item) => item.menu && item.menu === menu);
  const targetHref = hoveredHref || openItem?.href || activeHref;

  const showMenu = (id) => {
    clearTimeout(closing.current);
    setMenu(id);
  };
  // A short wait, so the pointer can cross the gap to the panel.
  const hideMenuSoon = () => {
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setMenu(""), 160);
  };
  const closeAll = () => {
    clearTimeout(closing.current);
    setMenu("");
    setHoveredHref("");
    setOpen(false);
  };
  const pickIndustry = (id) => {
    sessionStorage.setItem("industry", id);
    window.dispatchEvent(new Event("pick-industry"));
    closeAll();
  };

  useEffect(() => {
    closeAll();
    return () => clearTimeout(closing.current);
  }, [pathname]);

  // The soft pill that follows the pointer from link to link.
  useEffect(() => {
    const sync = () => {
      const glider = gliderRef.current;
      const link = navRef.current?.querySelector(`[data-nav="${targetHref}"]`);
      if (!glider) return;
      if (!link) {
        gsap.to(glider, { autoAlpha: 0, duration: 0.2, overwrite: true });
        return;
      }
      const box = { x: link.offsetLeft, width: link.offsetWidth };
      if (Number(gsap.getProperty(glider, "opacity")) < 0.05) gsap.set(glider, box);
      gsap.to(glider, { ...box, autoAlpha: 1, duration: 0.4, ease: "power3.out", overwrite: true });
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [targetHref, pathname]);

  // The panel grows or shrinks to the menu inside it.
  useEffect(() => {
    if (!menu) return undefined;
    const mega = megaRef.current;
    const fit = () => {
      mega.style.height = `${mega.querySelector(".mega-panel.is-open").offsetHeight}px`;
    };
    fit();
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      const inside = mega.contains(document.activeElement);
      closeAll();
      if (inside) navRef.current.querySelector(`[aria-controls="mega-${menu}"]`)?.focus();
    };
    const onDown = (event) => {
      if (!event.target.closest(".header-inner")) closeAll();
    };
    window.addEventListener("resize", fit);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  useEffect(() => {
    const routeDefaultHref =
      pathname === "/pricing"
        ? "#pricing"
        : pathname === "/faq"
          ? "#faq"
          : pathname.startsWith("/core/")
            ? "#modules"
            : "";

    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 160) {
        setActiveHref(routeDefaultHref);
        return;
      }

      const probeY = window.innerHeight * 0.32;
      let current = routeDefaultHref;
      for (const item of NAV) {
        for (const id of [item.href.slice(1), ...(item.also ?? [])]) {
          const rect = document.getElementById(id)?.getBoundingClientRect();
          if (rect && rect.top <= probeY && rect.bottom > 80) current = item.href;
        }
      }
      setActiveHref(current);
    };

    const onWindowBlur = () => setHoveredHref("");

    onScroll();
    // The pre-paint script's class has done its job once React knows the state.
    const settle = setTimeout(
      () => document.documentElement.classList.remove("at-scroll"),
      400,
    );
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onWindowBlur);
    return () => {
      clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    document.documentElement.classList.add("menu-open");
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
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}${menu ? " has-mega" : ""}`}
      >
        <div className="mega-dim" aria-hidden="true" />
        <div
          className="container header-inner"
          onPointerLeave={(event) => {
            setHoveredHref("");
            if (event.pointerType === "mouse") hideMenuSoon();
          }}
          onBlur={(event) => {
            // Tabbing out of the header closes the panel.
            const next = event.relatedTarget;
            if (menu && next && !event.currentTarget.contains(next)) closeAll();
          }}
        >
          <a
            href={isHome ? "#top" : "/"}
            className="brand-link"
            aria-label={isHome ? "CoDesk, back to top" : "CoDesk home"}
            onClick={closeAll}
          >
            <Logo />
          </a>

          <nav
            className="desktop-nav"
            aria-label="Primary navigation"
            ref={navRef}
            onPointerLeave={() => setHoveredHref("")}
          >
            <span className="nav-glider" ref={gliderRef} aria-hidden="true" />
            {NAV.map((item) => {
              const isActive = activeHref === item.href;
              const shared = {
                "data-nav": item.href,
                className: `nav-link${isActive ? " is-active" : ""}`,
              };
              if (!item.menu) {
                return (
                  <a
                    key={item.href}
                    {...shared}
                    href={resolveHref(item.href)}
                    aria-current={isActive ? "location" : undefined}
                    onPointerEnter={() => {
                      setHoveredHref(item.href);
                      hideMenuSoon();
                    }}
                    onClick={closeAll}
                  >
                    {item.label}
                  </a>
                );
              }
              const isOpen = menu === item.menu;
              return (
                <button
                  key={item.href}
                  {...shared}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mega-${item.menu}`}
                  onPointerDown={(event) => {
                    pointer.current = event.pointerType;
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse") return;
                    setHoveredHref(item.href);
                    showMenu(item.menu);
                  }}
                  onClick={(event) => {
                    // Hover has already opened it for a mouse; others toggle.
                    const byMouse = event.detail > 0 && pointer.current === "mouse";
                    if (isOpen && !byMouse) setMenu("");
                    else showMenu(item.menu);
                  }}
                >
                  {item.label}
                  <ChevronDown size={14} />
                </button>
              );
            })}
          </nav>

          <div className="header-actions">
            <a className="header-signin" href={SITE.appUrl} rel="noopener noreferrer">
              Sign in
            </a>
            <button type="button" className="header-cta" data-demo="demo" onClick={closeAll}>
              <span className="header-cta-full">Book a demo</span>
              <span className="header-cta-short">Demo</span>
              <i aria-hidden="true">
                <ArrowUpRight size={15} />
              </i>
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

          <div
            className={`mega${menu ? " is-open" : ""}`}
            ref={megaRef}
            onPointerEnter={() => clearTimeout(closing.current)}
          >
            <div className="mega-clip">
              <div
                className={`mega-panel mega-product${menu === "product" ? " is-open" : ""}`}
                id="mega-product"
              >
                <div className="mega-list">
                  {CORE_MENU.map((item) => {
                    const Icon = ICONS[item.id];
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        className={suite.id === item.id ? "is-on" : ""}
                        style={{ "--c": item.color }}
                        onPointerEnter={() => setSuite(item)}
                        onFocus={() => setSuite(item)}
                        onClick={closeAll}
                      >
                        <i aria-hidden="true">
                          <Icon size={22} />
                        </i>
                        <span>
                          <strong>{item.label}</strong>
                          {item.blurb}
                        </span>
                        <ArrowRight size={18} />
                      </a>
                    );
                  })}
                </div>
                <div className="mega-stage" style={{ "--c": suite.color }} aria-hidden="true">
                  {menu === "product" && <MenuScene id={suite.id} />}
                </div>
                <div className="mega-foot">
                  <a href={resolveHref("#platform")} onClick={closeAll}>
                    See the whole platform <ArrowRight size={16} />
                  </a>
                  <a href={resolveHref("#modules")} onClick={closeAll}>
                    All 8 suites <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div
                className={`mega-panel mega-industries${menu === "industries" ? " is-open" : ""}`}
                id="mega-industries"
              >
                {INDUSTRIES.map((item) => (
                  <a
                    key={item.id}
                    className="mega-shop"
                    href={resolveHref("#industries")}
                    onClick={() => pickIndustry(item.id)}
                  >
                    <ShopArt id={item.id} />
                    <span>{item.short}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`nav-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="nav-drawer-inner container" aria-label="Mobile navigation">
          <div className="nav-drawer-tiles">
            {CORE_MENU.map((item) => {
              const Icon = ICONS[item.id];
              return (
                <a key={item.id} href={item.href} style={{ "--c": item.color }} onClick={closeAll}>
                  <Icon size={26} />
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="nav-drawer-shops">
            {INDUSTRIES.map((item) => (
              <a
                key={item.id}
                className="mega-shop"
                href={resolveHref("#industries")}
                onClick={() => pickIndustry(item.id)}
              >
                <ShopArt id={item.id} />
                <span>{item.short}</span>
              </a>
            ))}
          </div>

          <div className="nav-drawer-links">
            <a href={resolveHref("#platform")} onClick={closeAll}>
              Platform
              <ArrowRight size={18} />
            </a>
            {NAV.filter((item) => !item.menu).map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                aria-current={activeHref === item.href ? "location" : undefined}
                onClick={closeAll}
              >
                {item.label}
                <ArrowRight size={18} />
              </a>
            ))}
            <a href={SITE.appUrl} rel="noopener noreferrer" onClick={closeAll}>
              Sign in
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="nav-drawer-foot">
            <button type="button" className="btn btn-acid btn-lg btn-block" data-demo="demo" onClick={closeAll}>
              Book a 20-minute demo
              <ArrowUpRight size={18} />
            </button>
            <a href={`tel:${SITE.phone}`}>Call {SITE.phoneDisplay}</a>
          </div>
        </nav>
      </div>
    </>
  );
}
