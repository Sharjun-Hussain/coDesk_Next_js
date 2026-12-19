"use client";

import { useMemo, useState } from "react";
import { FULL_FAQS, SITE } from "@/data/site";
import { ArrowUpRight, Plus } from "./Icons";
import SplitText from "./SplitText";

const CATEGORIES = [
  "All",
  "POS & Restaurant",
  "Inventory & Manufacturing",
  "Accounting & HRM",
  "CRM, SMS & E-Commerce",
  "Mobile Apps & DMS",
  "Pricing & Onboarding",
];

export default function FaqHub() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState(FULL_FAQS[0].q);

  const counts = useMemo(() => {
    const map = { All: FULL_FAQS.length };
    for (const item of FULL_FAQS) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_FAQS.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <section className="faq-hub section" id="faq">
      <div className="container">
        <div className="faq-hub-head">
          <div>
            <span className="eyebrow eyebrow-on-dark">
              <span className="eyebrow-mark" aria-hidden="true" />
              Knowledge base · {FULL_FAQS.length} answers
            </span>
            <SplitText
              as="h1"
              text={"Questions &\nanswers."}
              className="section-title"
            />
          </div>

          <div className="faq-hub-search-wrap">
            <p className="faq-hub-lede">
              Everything businesses ask about CoDesk POS, Inventory,
              Manufacturing, CRM, HRM Payroll, Accounting and LKR pricing.
            </p>
            <label htmlFor="faq-search" className="sr-only">
              Search CoDesk questions
            </label>
            <input
              id="faq-search"
              type="search"
              className="faq-hub-search"
              placeholder="Search POS, VAT, EPF/ETF, KOT, Daraz, DMS, pricing..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="faq-hub-layout">
          <aside className="faq-hub-sidebar">
            <span className="faq-hub-side-label">Categories</span>
            <nav className="faq-hub-cats" aria-label="FAQ categories">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`faq-hub-cat-btn${active ? " is-active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    <span>{cat}</span>
                    <b>{counts[cat] || 0}</b>
                  </button>
                );
              })}
            </nav>

            <div className="faq-hub-support">
              <span className="faq-hub-side-label">Need a direct answer?</span>
              <strong>Talk to our Colombo team</strong>
              <p>
                Get a 20-minute walkthrough tailored to your branches, stock and
                workflows.
              </p>
              <button type="button" className="btn btn-acid btn-sm btn-block" data-demo="demo">
                Book a demo
                <ArrowUpRight size={15} />
              </button>
              <div className="faq-hub-support-links">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
              </div>
            </div>
          </aside>

          <div className="faq-hub-main">
            {filtered.length === 0 ? (
              <div className="faq-hub-empty">
                <p>
                  No answers matched <strong>&ldquo;{query}&rdquo;</strong>.
                </p>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="faq-list faq-hub-list">
                {filtered.map((item, idx) => {
                  const isOpen = openQuestion === item.q;
                  return (
                    <article
                      className={`faq-item${isOpen ? " is-open" : ""}`}
                      key={item.q}
                    >
                      <button
                        type="button"
                        className="faq-question"
                        aria-expanded={isOpen}
                        onClick={() => setOpenQuestion(isOpen ? "" : item.q)}
                      >
                        <span className="faq-index">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="faq-question-main">
                          <span className="faq-hub-cat">{item.category}</span>
                          <span className="faq-question-text">{item.q}</span>
                        </span>
                        <span className="faq-icon" aria-hidden="true">
                          <Plus size={16} />
                        </span>
                      </button>
                      <div className="faq-answer">
                        <div className="faq-answer-inner">
                          <p>{item.a}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
