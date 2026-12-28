import { ArrowUpRight } from "./Icons";
import ChannelSync from "./ChannelSync";
import GoLive from "./GoLive";
import SplitText from "./SplitText";

export default function Workflow() {
  return (
    <section className="launch section" id="launch">
      <div className="container launch-grid">
        <div className="launch-copy">
          <SplitText
            text={"Live in 20 minutes.\nNot 20 weeks."}
            className="section-title"
          />
          <p className="section-copy" data-reveal>
            One shop: 20 minutes. Many branches: under a week.
          </p>

          <GoLive />

          <button
            type="button"
            className="btn btn-ghost"
            data-demo="demo"
          >
            Book an onboarding call
            <ArrowUpRight size={17} />
          </button>
        </div>

        <aside className="integration-panel" id="marketplace" data-reveal>
          <h3>
            Sell everywhere.
            <br />
            Sync in real time.
          </h3>
          <ChannelSync />
          <button type="button" className="mod-btn" data-demo="demo">
            Connect your shops
            <ArrowUpRight size={18} />
          </button>
        </aside>
      </div>
    </section>
  );
}
