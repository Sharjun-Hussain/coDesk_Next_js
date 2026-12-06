import { PAINS } from "@/data/site";
import { ArrowRight } from "./Icons";
import SplitText from "./SplitText";

export default function Problem() {
  return (
    <section className="problems section" id="why">
      <div className="container problems-grid">
        <div className="problems-intro">
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            The daily reality
          </span>

          <SplitText
            text={"Your business isn't the problem.\nDisconnected tools are."}
            className="section-title problems-title"
          />

          <p className="section-copy" data-reveal>
            Excel for stock. A separate app for billing. WhatsApp for
            approvals. You only spot missing stock or cash gaps after the day
            is already over.
          </p>

          <div className="problems-note" data-reveal>
            <span className="pulse-dot" aria-hidden="true" />
            <span>
              Most growing businesses juggle{" "}
              <strong>separate apps &amp; spreadsheets</strong> just to run one
              operation.
            </span>
          </div>

          <div className="problems-cta" data-reveal>
            <button type="button" className="link-arrow" data-demo="demo">
              See the difference in 20 minutes
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="problems-list" data-reveal-group>
          {PAINS.map((pain) => (
            <article className="pain reveal-item" key={pain.number}>
              <div className="pain-head">
                <span className="pain-number">{pain.number}</span>
                <span className="pain-old">{pain.problem}</span>
                <span className="pain-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </div>
              <h3>{pain.title}</h3>
              <p>{pain.body}</p>
              <div className="pain-stat">
                <strong>{pain.stat}</strong>
                <span>{pain.statLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
