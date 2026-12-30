import { getPricing } from "@/data/offer";
import { withLivePrices } from "@/data/pricing";
import { FAQS, SITE } from "@/data/site";
import FaqAccordion from "./FaqAccordion";
import SplitText from "./SplitText";

/** Questions on the home page and on /pricing. */
export default async function FAQ() {
  const items = FAQS.map(withLivePrices(await getPricing()));
  return (
    <section className="faq section" id="faq">
      <div className="container">
        <div className="faq-head">
          <SplitText text={"Everything you\nwere going to ask."} className="section-title" />
        </div>
        <FaqAccordion items={items} />
        <p className="faq-more">
          Something else? Write to <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>. We
          reply within one business day.
        </p>
      </div>
    </section>
  );
}
