import { FAQS, SITE } from "@/data/site";
import FaqAccordion from "./FaqAccordion";
import SplitText from "./SplitText";

/** Questions on the home page and on /pricing (`page`). */
export default function FAQ({ page = false }) {
  return (
    <section className="faq section" id="faq">
      <div className="container">
        <div className="faq-head">
          {!page && (
            <span className="eyebrow" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              Questions, answered
            </span>
          )}
          <SplitText text={"Everything you\nwere going to ask."} className="section-title" />
        </div>
        <FaqAccordion items={FAQS} />
        <p className="faq-more">
          Something else? Write to <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>. We
          reply within one business day.
        </p>
      </div>
    </section>
  );
}
