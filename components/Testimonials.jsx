import { TESTIMONIALS } from "@/data/site";
import SplitText from "./SplitText";

export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;

  return (
    <section className="testimonials section" id="customers">
      <div className="container">
        <div className="testi-head">
          <div>
            <span className="eyebrow" data-reveal>
              <span className="eyebrow-mark" aria-hidden="true" />
              Customer results
            </span>
            <SplitText
              text={"Real teams.\nMeasurable results."}
              className="section-title"
            />
          </div>

          <p className="testi-sub" data-reveal>
            See how retail, distribution and manufacturing teams use CoDesk
            Sales, Accounting, HRM and CRM to cut manual work and speed up
            daily operations.
          </p>
        </div>

        <div className="testi-grid" data-reveal-group>
          {TESTIMONIALS.map((item) => (
            <article className="testi-card reveal-item" key={item.name}>
              <header className="testi-card-top">
                <span className="testi-sector">{item.sector}</span>
                <span className="testi-modules">{item.modules}</span>
              </header>

              <div className="testi-card-metric">
                <strong>{item.metric}</strong>
                <span>{item.metricLabel}</span>
              </div>

              <blockquote className="testi-quote">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <footer className="testi-person">
                <span className="testi-avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <span className="testi-person-copy">
                  <strong>{item.name}</strong>
                  <span>
                    {item.role} · {item.company}
                  </span>
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
