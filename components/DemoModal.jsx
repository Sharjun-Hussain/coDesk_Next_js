"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Check, Close } from "./Icons";
import Logo from "./Logo";
import { SITE } from "@/data/site";
import { whatsappLink } from "@/data/whatsapp";

const COPY = {
  trial: {
    kicker: "14-day free trial",
    title: "Start running\neverything.",
    copy: "Send us your details on WhatsApp and we will set up your workspace with you. No credit card required.",
    submit: "Request my trial on WhatsApp",
    message: "Hi CoDesk, I would like to start a 14-day free trial.",
  },
  demo: {
    kicker: "Live demo · 20 minutes",
    title: "See CoDesk on\nyour numbers.",
    copy: "Tell us how your operation runs. We will tailor a walkthrough to your locations, stock and workflows - no slides.",
    submit: "Book my demo on WhatsApp",
    message: "Hi CoDesk, I would like to book a live demo.",
  },
};

const BENEFITS = [
  "A real walkthrough, not a sales deck",
  "Your workflows, configured live",
  "Straight answers on migration",
  "Clear pricing before you commit",
];

const MODULE_OPTIONS = [
  "Sales & POS",
  "Accounting",
  "CRM",
  "HRM & Payroll",
  "CoDesk DMS",
];

export default function DemoModal() {
  const dialogRef = useRef(null);
  const gridRef = useRef(null);
  const formRef = useRef(null);
  const firstFieldRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("demo");
  const [plan, setPlan] = useState("");
  const [selectedModules, setSelectedModules] = useState(["Sales & POS"]);
  const [sentLink, setSentLink] = useState("");

  const toggleModule = (mod) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod],
    );
  };

  useEffect(() => {
    const onClick = (event) => {
      const trigger = event.target.closest?.("[data-demo]");
      if (!trigger) return;
      event.preventDefault();
      setMode(trigger.getAttribute("data-demo") === "trial" ? "trial" : "demo");
      setPlan(trigger.getAttribute("data-plan") || "");
      setSentLink("");
      setOpen(true);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open) {
      if (!dialog.open) dialog.showModal();
      if (gridRef.current) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduce) {
          gsap.fromTo(
            gridRef.current,
            { y: 14, scale: 0.985, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.36,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
          );
        }
      }
      document.documentElement.classList.add("modal-open");
      const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }

    if (dialog.open) dialog.close();
    document.documentElement.classList.remove("modal-open");
    return undefined;
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  const handleClose = () => {
    setOpen(false);
    document.documentElement.classList.remove("modal-open");
    formRef.current?.reset();
  };

  const copy = COPY[mode];

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("website")) return; // honeypot: only bots fill this in

    const link = whatsappLink(copy.message, [
      ["Name", data.get("name")],
      ["Company", data.get("company")],
      ["Phone", data.get("phone")],
      ["Email", data.get("email")],
      ["Branches", data.get("locations")],
      ["Modules", selectedModules.join(", ")],
      ["Plan", plan],
      ["Fix first", data.get("message")],
    ]);
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  };

  return (
    <dialog
      ref={dialogRef}
      className="demo-modal"
      aria-labelledby="demo-modal-title"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="demo-modal-grid" ref={gridRef}>
        <aside className="demo-aside">
          <div className="demo-aside-top">
            <Logo />
          </div>

          <div className="demo-aside-copy">
            <span className="demo-kicker">{copy.kicker}</span>
            <h2 id="demo-modal-title">
              {copy.title.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p>{copy.copy}</p>
          </div>

          <ul className="demo-benefits">
            {BENEFITS.map((benefit) => (
              <li key={benefit}>
                <span className="demo-benefit-icon">
                  <Check size={12} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          <div className="demo-aside-foot">
            <p>
              <strong>Built for Sri Lankan businesses</strong>
              <span>Retail · Distribution · SMEs</span>
            </p>
          </div>
        </aside>

        <div className="demo-form-wrap">
          <button
            type="button"
            className="demo-close"
            onClick={close}
            aria-label="Close dialog"
          >
            <Close size={20} />
          </button>

          {sentLink ? (
            <div className="demo-success" role="status">
              <span className="demo-success-icon">
                <Check size={26} />
              </span>
              <span className="demo-kicker">One last step</span>
              <h3>Press send in WhatsApp.</h3>
              <p>
                Your details are ready in a WhatsApp message to {SITE.phoneDisplay}.
                We only receive them after you press send.
              </p>
              <a
                className="btn btn-acid btn-block"
                href={sentLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp didn&apos;t open? Try again
                <ArrowUpRight size={17} />
              </a>
              <a className="demo-success-mail" href={`mailto:${SITE.salesEmail}`}>
                Prefer email? {SITE.salesEmail}
              </a>
            </div>
          ) : (
            <form ref={formRef} className="demo-form" onSubmit={handleSubmit}>
              <div className="demo-form-head">
                <span className="demo-form-label">Tell us about your operation</span>
                {plan && <span className="demo-plan">Plan · {plan}</span>}
              </div>

              <div className="demo-fields">
                <label className="demo-field">
                  <span>Full name</span>
                  <input
                    ref={firstFieldRef}
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </label>

                <label className="demo-field">
                  <span>Work email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.lk"
                  />
                </label>

                <label className="demo-field">
                  <span>WhatsApp / phone</span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    placeholder="07X XXX XXXX"
                  />
                </label>

                <label className="demo-field">
                  <span>Company</span>
                  <input
                    type="text"
                    name="company"
                    required
                    autoComplete="organization"
                    placeholder="Your business name"
                  />
                </label>

                <label className="demo-field">
                  <span>Branches</span>
                  <select name="locations" defaultValue="2-5">
                    <option value="1">1 branch</option>
                    <option value="2-5">2-5 branches</option>
                    <option value="6-10">6-10 branches</option>
                    <option value="11-25">11-25 branches</option>
                    <option value="25+">25+ branches</option>
                  </select>
                </label>

                <div className="demo-field demo-field-full">
                  <span>Modules you need</span>
                  <div className="demo-module-chips" role="group" aria-label="Modules of interest">
                    {MODULE_OPTIONS.map((mod) => {
                      const active = selectedModules.includes(mod);
                      return (
                        <button
                          key={mod}
                          type="button"
                          className={`demo-module-chip${active ? " is-active" : ""}`}
                          aria-pressed={active}
                          onClick={() => toggleModule(mod)}
                        >
                          {mod}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="demo-field demo-field-full">
                  <span>
                    What should we fix first? <em>Optional</em>
                  </span>
                  <textarea
                    name="message"
                    rows="3"
                    placeholder="Stock accuracy, month-end, multi-location reporting…"
                  />
                </label>

                <label className="demo-honeypot" aria-hidden="true">
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <button type="submit" className="btn btn-acid btn-lg btn-block">
                {copy.submit}
                <ArrowUpRight size={18} />
              </button>

              <p className="demo-consent">
                This opens WhatsApp with your details filled in. By sending them you
                agree to our <a href="/privacy">Privacy Policy</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
