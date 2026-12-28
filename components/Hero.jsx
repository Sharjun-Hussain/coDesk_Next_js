import { ArrowUpRight, Play } from "./Icons";
import AppShot from "./AppShot";
import HeroMotion from "./HeroMotion";
import { SITE } from "@/data/site";

/* 28px copy of the dashboard, shown until the real image arrives. */
const DASHBOARD_BLUR =
  "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACwAwCdASocABEAPu1iq1AppSOisBgIATAdiWkAADpwI/GFCE4l3AD+8MEUaLbqsz6sdDnzJqa6o8LPfnvEY+SBA89dL6PDjfktqqQAAAA=";

/* The dashboard screenshot cut into its own panels, as fractions of the image:
   left, top, width, height, then where each one flies in from. */
const PARTS_WIDE = [
  { id: "side", box: [0, 0, 0.0833, 0.999], from: ["-260px", "40px", "0deg", "50deg"] },
  { id: "top", box: [0.0833, 0, 0.9166, 0.0665], from: ["420px", "0px", "0deg", "-9deg", "170px"] },
  { id: "title", box: [0.0917, 0.076, 0.9, 0.076], from: ["-420px", "0px", "0deg", "9deg", "170px"] },
  { id: "revenue", box: [0.1, 0.1625, 0.2865, 0.3685], from: ["-300px", "60px", "24deg", "32deg"] },
  { id: "chart", box: [0.3955, 0.1625, 0.582, 0.3685], from: ["300px", "30px", "20deg", "-30deg"] },
  { id: "attention", box: [0.1, 0.549, 0.582, 0.303], from: ["-220px", "220px", "36deg", "14deg"] },
  { id: "drivers", box: [0.691, 0.549, 0.2865, 0.303], from: ["280px", "200px", "30deg", "-26deg"] },
  { id: "quick", box: [0.1, 0.873, 0.878, 0.126], from: ["0px", "240px", "46deg", "0deg"] },
];

/* Phones get the close-up screenshot, so it has its own cuts. */
const PARTS_CLOSE = [
  { id: "title", box: [0, 0.02, 0.62, 0.08], from: ["-220px", "0px", "0deg", "30deg", "80px"] },
  { id: "revenue", box: [0.012, 0.12, 0.527, 0.45], from: ["-150px", "50px", "24deg", "30deg"] },
  { id: "chart", box: [0.557, 0.12, 0.443, 0.45], from: ["150px", "40px", "20deg", "-30deg"] },
  { id: "attention", box: [0.012, 0.59, 0.988, 0.375], from: ["0px", "130px", "40deg", "0deg"] },
];

function Parts({ parts, name }) {
  return (
    <div className={`hero-parts hero-parts-${name}`} aria-hidden="true">
      {parts.map(({ id, box: [x, y, w, h], from: [fx, fy, rx, ry, fz = "420px"] }, index) => (
        <div
          key={id}
          className={`hero-part hero-part-${id}`}
          style={{
            left: `${x * 100}%`,
            top: `${y * 100}%`,
            width: `${w * 100}%`,
            height: `${h * 100}%`,
            backgroundSize: `${100 / w}% ${100 / h}%`,
            backgroundPosition: `${(x / (1 - w)) * 100}% ${(y / (1 - h)) * 100}%`,
            "--fx": fx,
            "--fy": fy,
            "--fz": fz,
            "--rx": rx,
            "--ry": ry,
            "--i": index,
          }}
        >
          {id === "chart" && <i />}
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-lines" />
        <div className="hero-aurora hero-aurora-a" />
        <div className="hero-aurora hero-aurora-b" />
        <div className="hero-aurora hero-aurora-c" />
      </div>

      <div className="container hero-copy">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          ERP &amp; POS software for Sri Lankan businesses
        </p>

        <h1 className="hero-title">
          <span className="hero-line">
            <span className="hero-line-inner">
              Run the whole <em>operation.</em>
            </span>
          </span>{" "}
          <span className="hero-line">
            <span className="hero-line-inner">Not the chaos.</span>
          </span>
        </h1>

        <p className="hero-sub">
          All-in-one cloud ERP for retail, wholesale and distribution. POS,
          inventory, CRM, HR &amp; payroll and accounting, with Shopify,
          WooCommerce and Daraz sync.
        </p>

        <div className="hero-actions">
          <button type="button" className="btn btn-acid btn-lg" data-demo="trial">
            Start free trial
            <ArrowUpRight size={18} />
          </button>
          <button type="button" className="btn btn-ghost btn-lg" data-demo="demo">
            <span className="btn-play" aria-hidden="true">
              <Play size={12} />
            </span>
            Book a live demo
          </button>
        </div>

        <p className="hero-trust">
          <strong>On-site setup anywhere in Sri Lanka.</strong> Call or WhatsApp{" "}
          <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
        </p>
      </div>

      <div className="container hero-stage">
        <div className="hero-halo" aria-hidden="true" />
        <div className="hero-screen">
          <AppShot
            name="dashboard"
            url="CoDesk · Store dashboard"
            alt="CoDesk store dashboard showing today's revenue, the weekly revenue trend, low stock and due sales"
            sizes="(max-width: 1240px) 94vw, 1160px"
            blur={DASHBOARD_BLUR}
            priority
          />
          <Parts parts={PARTS_WIDE} name="wide" />
          <Parts parts={PARTS_CLOSE} name="close" />
        </div>
        <div className="hero-pay" aria-hidden="true">
          <div className="hero-card">
            <img src="/app/pay.webp" alt="" width={720} height={342} />
          </div>
        </div>
        <div className="hero-phone">
          <div className="hero-card">
            <img
              src="/app/phone-home.webp"
              alt="CoDesk Sales mobile app home screen"
              width={562}
              height={1256}
            />
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="hero-micro">
          <li>14-day free trial</li>
          <li>No credit card</li>
          <li>Guided migration</li>
          <li>Cancel anytime</li>
        </ul>
      </div>

      <HeroMotion />
    </section>
  );
}
