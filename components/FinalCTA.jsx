import { ArrowUpRight, Mail } from "./Icons";

export default function FinalCTA() {
  return (
    <section className="final-cta" id="demo">
      <div className="final-cta-noise" aria-hidden="true" />
      <div className="final-cta-inner container">
        <span className="final-kicker">
          <span className="pulse-dot" aria-hidden="true" />
          Your next month, on autopilot
        </span>

        <h2 className="final-title">
          Ready to run
          <br />
          <span>the whole thing?</span>
        </h2>

        <p className="final-copy">
          Bring your locations, your stock and your team. We will bring the
          platform. Be live in 20 minutes — with a Colombo specialist beside
          you the whole way.
        </p>

        <div className="final-actions">
          <button
            type="button"
            className="btn btn-dark btn-lg"
            data-demo="trial"
            data-magnetic
          >
            Start your 14-day trial
            <ArrowUpRight size={18} />
          </button>
          <button
            type="button"
            className="btn btn-outline-dark btn-lg"
            data-demo="demo"
            data-magnetic
          >
            <Mail size={17} />
            Book a live demo
          </button>
        </div>

        <div className="final-meta">
          <span>No credit card</span>
          <span>Free migration</span>
          <span>Cancel anytime</span>
          <span>Human support</span>
        </div>
      </div>

      <div className="final-ticker" aria-hidden="true">
        <div className="final-ticker-track">
          {Array.from({ length: 6 }).map((_, index) => (
            <span key={index}>
              START FREE <i>✳</i> MOVE FASTER <i>✳</i> RUN EVERYTHING{" "}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
