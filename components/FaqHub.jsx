"use client";

import { useMemo, useState } from "react";
import { FULL_FAQS, SITE } from "@/data/site";
import FaqAccordion from "./FaqAccordion";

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
    <section className="hub" id="faq">
      <div className="container">
        <div className="hub-tools">
          <label htmlFor="faq-search" className="sr-only">
            Search questions
          </label>
          <input
            id="faq-search"
            type="search"
            placeholder="Search: VAT, printer, Daraz..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="hub-cats" role="group" aria-label="Question topics">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat} <b>{counts[cat] || 0}</b>
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="hub-empty" role="status">
            <p>
              No answer for <strong>&ldquo;{query}&rdquo;</strong> yet. Ask us on{" "}
              <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>.
            </p>
            <button
              type="button"
              className="mod-btn"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Show all questions
            </button>
          </div>
        ) : (
          <FaqAccordion key={`${category}|${query}`} items={filtered} />
        )}
      </div>
    </section>
  );
}
