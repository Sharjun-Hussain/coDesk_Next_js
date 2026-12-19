"use client";

import { useState } from "react";
import { Plus } from "./Icons";

/**
 * Accordion list styled to match the /faq page: hairline rows, mono index,
 * display-font question and a round + toggle that rotates to × when open.
 *
 * Unlike FaqHub's markup, the inner wrapper carries `faq-answer-inner`
 * (overflow: hidden) so the `grid-template-rows: 0fr → 1fr` transition
 * actually collapses the answer instead of only rotating the icon.
 *
 * @param items       - [{ q, a, tag? }]  (`tag` renders as the small mono kicker)
 * @param defaultOpen - index open on first render; -1 opens none
 * @param startNumber - index of the first row (1 → "01")
 * @param className   - extra classes for the list wrapper
 */
export default function FaqAccordion({
  items,
  defaultOpen = 0,
  startNumber = 1,
  className = "",
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <div className={`faq-list faq-hub-list ${className}`.trim()}>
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
              <span className="faq-index">
                {String(startNumber + idx).padStart(2, "0")}
              </span>
              <span className="faq-question-main">
                {item.tag && <span className="faq-hub-cat">{item.tag}</span>}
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
  );
}
