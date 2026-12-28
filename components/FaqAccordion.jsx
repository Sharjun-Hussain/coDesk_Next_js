"use client";

import { useState } from "react";
import { Plus } from "./Icons";

/**
 * Question cards that open one at a time.
 *
 * @param items       - [{ q, a }]
 * @param defaultOpen - index open on first render; -1 opens none
 */
export default function FaqAccordion({ items, defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <div className="faq-cards">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <article className={`faq-item${isOpen ? " is-open" : ""}`} key={idx}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span className="faq-question-text">{item.q}</span>
              <span className="faq-icon" aria-hidden="true">
                <Plus size={18} />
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
  );
}
