"use client";

import { useState } from "react";
import { FAQS, SITE } from "@/data/site";
import { ArrowUpRight, Plus } from "./Icons";
import SplitText from "./SplitText";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq section" id="faq">
      <div className="container faq-grid">
        <div className="faq-intro">
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            Questions, answered
          </span>

          <SplitText
            text={"Everything you\nwere going to ask."}
            className="section-title"
          />

          <p className="section-copy" data-reveal>
            Still unsure? Talk to a real operator on our team. No script, no
            pressure — just a straight answer about whether CoDesk fits.
          </p>

          <a
            className="faq-contact"
            href={`mailto:${SITE.salesEmail}`}
            data-reveal
          >
            <span className="faq-contact-icon" aria-hidden="true">
              @
            </span>
            <span>
              <strong>{SITE.salesEmail}</strong>
              <small>Replies within one business day</small>
            </span>
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="faq-list" data-reveal-group>
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                className={`faq-item reveal-item${isOpen ? " is-open" : ""}`}
                key={item.q}
              >
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <span className="faq-index">0{index + 1}</span>
                    <span className="faq-question-text">{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                >
                  <div className="faq-answer-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
