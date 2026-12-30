"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Close } from "./Icons";
import { ShopArt } from "./ShopArt";
import { INDUSTRIES, SITE } from "@/data/site";
import { LEAD_FORM_URL, saveLead } from "@/data/lead";
import { whatsappLink } from "@/data/whatsapp";

const COPY = {
  trial: {
    title: "Start your 14 free days.",
    submit: "Send on WhatsApp",
    message: "Hi CoDesk, I would like to start a 14-day free trial.",
  },
  demo: {
    title: "See CoDesk in your shop.",
    submit: "Send on WhatsApp",
    message: "Hi CoDesk, I would like to book a live demo.",
  },
};

const STEPS = ["What do you run?", "What do you need?", "Who should we call?"];
const BRANCHES = ["1", "2 to 5", "6 to 10", "11 to 25", "More than 25"];
const MODULES = ["Sales & POS", "Accounting", "CRM", "HRM & Payroll", "CoDesk DMS"];
const EMPTY = { name: "", company: "", phone: "", email: "", note: "" };

/** Three short steps. The WhatsApp message writes itself beside them, so
    people see exactly what they are about to send. */
export default function DemoModal() {
  const dialogRef = useRef(null);
  const gridRef = useRef(null);
  const titleRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("demo");
  const [plan, setPlan] = useState("");
  const [step, setStep] = useState(0);
  const [shop, setShop] = useState("");
  const [branches, setBranches] = useState("");
  const [modules, setModules] = useState([]);
  const [fields, setFields] = useState(EMPTY);
  const [sentLink, setSentLink] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const onClick = (event) => {
      const trigger = event.target.closest?.("[data-demo]");
      if (!trigger) return;
      event.preventDefault();
      setMode(trigger.getAttribute("data-demo") === "trial" ? "trial" : "demo");
      const wanted = trigger.getAttribute("data-plan") || "";
      const known = INDUSTRIES.find(({ short }) => short === wanted);
      setPlan(known ? "" : wanted);
      if (known) setShop(known.id);
      setStep(known ? 1 : 0);
      setSentLink("");
      setOpen(true);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open) {
      if (dialog.open) dialog.close();
      return undefined;
    }

    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("modal-open");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        gridRef.current,
        { y: 26, scale: 0.97, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.42,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
      );
    }
    return () => document.documentElement.classList.remove("modal-open");
  }, [open]);

  // Each step starts at its question, for screen readers and the keyboard.
  useEffect(() => {
    if (!open) return;
    titleRef.current?.focus({ preventScroll: true });
    dialogRef.current.scrollTop = 0;
  }, [open, step, sentLink]);

  const close = () => setOpen(false);
  const industry = INDUSTRIES.find(({ id }) => id === shop);
  const copy = COPY[mode];

  const rows = [
    ["Business", industry?.name ?? (shop && "Something else")],
    ["Branches", branches],
    ["Need", modules.join(", ")],
    ["Plan", plan],
    ["Name", fields.name],
    ["Company", fields.company],
    ["Phone", fields.phone],
    ["Email", fields.email],
    ["Note", fields.note],
  ];

  const pickShop = (id) => {
    setShop(id);
    setStep(1);
  };

  const toggleModule = (name) =>
    setModules((list) =>
      list.includes(name) ? list.filter((item) => item !== name) : [...list, name],
    );

  const field = (name) => ({
    name,
    value: fields[name],
    onChange: (event) => {
      const { value } = event.target;
      setFields((old) => ({ ...old, [name]: value }));
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (new FormData(event.currentTarget).get("website")) return; // honeypot: only bots fill this in
    const link = whatsappLink(copy.message, rows);
    const details = rows
      .filter(([, value]) => String(value ?? "").trim())
      .map(([label, value]) => `${label}: ${value}`);
    setSaved(false);
    saveLead(fields, [copy.message, ...details].join("\n")).then(setSaved);
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  };

  return (
    <dialog
      ref={dialogRef}
      className="demo-modal"
      aria-labelledby="demo-modal-title"
      data-lenis-prevent
      onClose={close}
      onClick={(event) => event.target === dialogRef.current && close()}
    >
      <div className="demo-grid" ref={gridRef}>
        <aside className="demo-aside" style={industry && { "--c": industry.color }}>
          <h2 id="demo-modal-title">{copy.title}</h2>

          <div className="demo-chat" aria-hidden="true">
            <div className="demo-shop" key={industry?.id ?? "any"}>
              {industry ? (
                <ShopArt id={industry.id} />
              ) : (
                <svg viewBox="0 -14 160 164">
                  <path fill="#fff" d="M12 40h136v110H12z" />
                  <path fill="#ffd640" d="M10 14h140l8 34H2z" />
                  <path fill="#150e33" d="M39 14h28l-3 34H33zM93 14h28l6 34H96z" />
                  <path
                    fill="none"
                    stroke="#6a2ff0"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M63 82c0-23 34-23 34-2 0 14-17 14-17 27M80 128v.1"
                  />
                </svg>
              )}
            </div>
            <div className="demo-bubble">
              {copy.message}
              {rows.map(
                ([label, value]) =>
                  String(value ?? "").trim() && (
                    <span key={label}>
                      <b>{label}:</b> {value}
                    </span>
                  ),
              )}
            </div>
          </div>
        </aside>

        <div className="demo-main">
          <button type="button" className="demo-close" onClick={close} aria-label="Close">
            <Close size={20} />
          </button>

          {sentLink ? (
            <div className="demo-sent">
              <i>
                <Check size={34} />
              </i>
              <h3 ref={titleRef} tabIndex={-1}>
                Now press send in WhatsApp.
              </h3>
              <p>
                Your message to {SITE.phoneDisplay} is ready.{" "}
                {saved
                  ? "We already have your details, so press send to start the chat."
                  : "We get it once you press send."}
              </p>
              <a className="mod-btn" href={sentLink} target="_blank" rel="noopener noreferrer">
                Open WhatsApp again
                <ArrowUpRight size={18} />
              </a>
              <a href={`mailto:${SITE.salesEmail}`}>Or email {SITE.salesEmail}</a>
            </div>
          ) : (
            <form className="demo-form" onSubmit={handleSubmit}>
              <div className="demo-steps" aria-hidden="true">
                {STEPS.map((name, index) => (
                  <i key={name} className={index <= step ? "is-on" : ""} />
                ))}
              </div>

              <div className="demo-step" key={step}>
                <h3 ref={titleRef} tabIndex={-1}>
                  {STEPS[step]}
                  <span className="sr-only">
                    {" "}
                    Step {step + 1} of {STEPS.length}
                  </span>
                </h3>

                {step === 0 && (
                  <>
                    <div className="demo-shops">
                      {INDUSTRIES.map(({ id, short }) => (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={shop === id}
                          onClick={() => pickShop(id)}
                        >
                          <ShopArt id={id} />
                          {short}
                        </button>
                      ))}
                    </div>
                    <button type="button" className="demo-other" onClick={() => pickShop("other")}>
                      Something else
                      <ArrowRight size={18} />
                    </button>
                  </>
                )}

                {step === 1 && (
                  <>
                    <p id="demo-branches">How many branches?</p>
                    <div className="demo-chips" role="group" aria-labelledby="demo-branches">
                      {BRANCHES.map((name) => (
                        <button
                          key={name}
                          type="button"
                          aria-pressed={branches === name}
                          onClick={() => setBranches(name)}
                        >
                          {name}
                        </button>
                      ))}
                    </div>
                    <p id="demo-modules">Pick everything you want to see</p>
                    <div className="demo-chips" role="group" aria-labelledby="demo-modules">
                      {MODULES.map((name) => (
                        <button
                          key={name}
                          type="button"
                          aria-pressed={modules.includes(name)}
                          onClick={() => toggleModule(name)}
                        >
                          {modules.includes(name) && <Check size={16} />}
                          {name}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <div className="demo-fields">
                    <label>
                      <span>Your name</span>
                      <input type="text" required autoComplete="name" {...field("name")} />
                    </label>
                    <label>
                      <span>Business name</span>
                      <input type="text" required autoComplete="organization" {...field("company")} />
                    </label>
                    <label>
                      <span>WhatsApp number</span>
                      <input
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="07X XXX XXXX"
                        pattern="[+]?[0-9 \(\)\-]{9,20}"
                        title="A phone number, for example 077 123 4567"
                        {...field("phone")}
                      />
                    </label>
                    <label>
                      <span>Email (optional)</span>
                      <input type="email" autoComplete="email" {...field("email")} />
                    </label>
                    <label className="is-wide">
                      <span>What should we fix first? (optional)</span>
                      <input type="text" {...field("note")} />
                    </label>
                    <label className="demo-honeypot" aria-hidden="true">
                      Website
                      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>
                )}
              </div>

              {step > 0 && (
                <div className="demo-nav">
                  <button type="button" className="demo-back" onClick={() => setStep(step - 1)}>
                    <ArrowLeft size={18} />
                    Back
                  </button>
                  {step === 1 ? (
                    <button key="next" type="button" className="mod-btn" onClick={() => setStep(2)}>
                      Next
                      <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button key="send" type="submit" className="mod-btn is-send">
                      {copy.submit}
                      <ArrowUpRight size={18} />
                    </button>
                  )}
                </div>
              )}
              {step === 2 && (
                <p className="demo-consent">
                  Opens WhatsApp with this message ready.
                  {LEAD_FORM_URL && " We also save it so we can call you back."} See our{" "}
                  <a href="/privacy">Privacy Policy</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
