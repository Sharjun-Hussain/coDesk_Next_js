import { STEPS } from "@/data/site";
import { ArrowUpRight } from "./Icons";
import Logo from "./Logo";
import SplitText from "./SplitText";

const ROW_TOP = [
  {
    id: "shopify",
    name: "Shopify",
    tag: "2-way stock",
    icon: "https://cdn.simpleicons.org/shopify/95BF47",
    accent: "rgba(149, 191, 71, 0.22)",
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    icon: "https://cdn.simpleicons.org/wordpress/3858E9",
  },
  {
    id: "daraz",
    name: "Daraz",
    tag: "Marketplace",
    icon: "https://www.google.com/s2/favicons?domain=daraz.lk&sz=128",
    accent: "rgba(255, 138, 26, 0.24)",
  },
  {
    id: "custom-store",
    name: "Custom Store",
    tag: "Live stock API",
    icon: "https://cdn.simpleicons.org/lightning/8f5bff",
    accent: "rgba(143, 91, 255, 0.2)",
  },
];

const ROW_BOTTOM = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    tag: "Chat to pay",
    icon: "https://cdn.simpleicons.org/whatsapp/25D366",
    accent: "rgba(37, 211, 102, 0.22)",
  },
  {
    id: "textlk",
    name: "Text.lk",
    tag: "SMS receipts",
    icon: "https://www.google.com/s2/favicons?domain=text.lk&sz=128",
    accent: "rgba(56, 189, 248, 0.22)",
  },
  {
    id: "chatwoot",
    name: "Chatwoot",
    tag: "Live sales desk",
    icon: "https://cdn.simpleicons.org/chatwoot/1F93FF",
    accent: "rgba(59, 158, 255, 0.22)",
  },
  {
    id: "api",
    name: "API & Webhooks",
    tag: "Real-time sync",
    icon: "https://cdn.simpleicons.org/postman/FF6C37",
    accent: "rgba(255, 140, 90, 0.22)",
  },
];

function LogoTile({ item }) {
  return (
    <div className="mk-tile">
      <div className="mk-tile-icon">
        <img
          src={item.icon}
          alt={item.name}
          width={52}
          height={52}
          loading="lazy"
        />
      </div>
      <strong className="mk-tile-name">{item.name}</strong>
    </div>
  );
}

export default function Workflow() {
  return (
    <section className="launch section" id="launch">
      <div className="container launch-grid">
        <div className="launch-copy">
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            Go live, fast
          </span>

          <SplitText
            text={"Live in 20 minutes.\nNot 20 weeks."}
            className="section-title"
          />

          <p className="section-copy" data-reveal>
            Most systems take a consultant, a spreadsheet and a small miracle.
            CoDesk is different. We import your data, configure your operation
            and train your team — usually before lunch.
          </p>

          <ol className="steps" data-reveal-group>
            {STEPS.map((step) => (
              <li className="step reveal-item" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-copy">
                  <div className="step-title-row">
                    <h3>{step.title}</h3>
                    <span className="step-meta">{step.meta}</span>
                  </div>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <button
            type="button"
            className="btn btn-ghost"
            data-demo="demo"
            data-magnetic
          >
            Book an onboarding call
            <ArrowUpRight size={17} />
          </button>
        </div>

        <aside className="integration-panel" id="marketplace" data-reveal>
          <div className="integration-grid-bg" aria-hidden="true" />

          <header className="integration-head">
            <div>
              <span className="integration-kicker">Apps Marketplace</span>
              <h3>Sell everywhere. Sync in real time.</h3>
            </div>
          </header>

          <div className="mk-stage">
            <div className="mk-row" aria-label="E-commerce sales channels">
              <div className="mk-track mk-track-left">
                {[...ROW_TOP, ...ROW_TOP].map((item, idx) => (
                  <LogoTile key={`top-${item.id}-${idx}`} item={item} />
                ))}
              </div>
            </div>

            <div className="mk-hub-divider" aria-hidden="true">
              <span className="mk-hub-line" />
              <span className="mk-hub-pill">
                <Logo markOnly />
                <span>Unified Order Book</span>
              </span>
              <span className="mk-hub-line" />
            </div>

            <div className="mk-row" aria-label="Messaging and automation channels">
              <div className="mk-track mk-track-right">
                {[...ROW_BOTTOM, ...ROW_BOTTOM].map((item, idx) => (
                  <LogoTile key={`bot-${item.id}-${idx}`} item={item} />
                ))}
              </div>
            </div>
          </div>

          <footer className="integration-foot">
            <p>
              <strong>Orders, stock &amp; customer chats</strong> flow straight
              into one sales command center — zero overselling.
            </p>
            <button type="button" className="link-arrow" data-demo="demo">
              Connect channels
              <ArrowUpRight size={16} />
            </button>
          </footer>
        </aside>
      </div>
    </section>
  );
}
