import { MOBILE_APPS } from "@/data/site";
import { whatsappLink } from "@/data/whatsapp";
import { ArrowUpRight, Check } from "./Icons";
import SplitText from "./SplitText";

const PLAY_STORE_BADGE_URL =
  "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg";

export default function MobileApps() {
  return (
    <section className="apps section" id="mobile">
      <div className="container apps-grid">
        <div className="apps-copy">
          <span className="eyebrow eyebrow-on-dark" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            On the floor, on the road
          </span>
          <SplitText
            text={"Your business,\nin your pocket."}
            className="section-title"
          />

          <div className="apps-list" data-reveal-group>
            {MOBILE_APPS.map((app) => (
              <article className="apps-item reveal-item" id={`mobile-${app.id}`} key={app.id}>
                <h3>{app.name}</h3>
                <p>{app.body}</p>
                <ul>
                  {app.points.map((point) => (
                    <li key={point}>
                      <Check size={14} />
                      {point}
                    </li>
                  ))}
                </ul>
                {app.playStore ? (
                  <a
                    className="apps-badge"
                    href={app.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get ${app.name} on Google Play`}
                  >
                    <img
                      src={PLAY_STORE_BADGE_URL}
                      alt="Get it on Google Play"
                      width={162}
                      height={48}
                      loading="lazy"
                    />
                  </a>
                ) : (
                  <a
                    className="link-arrow"
                    href={whatsappLink(`Hi CoDesk, I would like the ${app.name} app.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask for the app on WhatsApp
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="apps-stage" data-drift>
          <div className="apps-ring" aria-hidden="true" />
          <div className="apps-phone">
            <img
              src="/app/phone-home.webp"
              alt="CoDesk Sales app showing revenue, sales, pending invoices and quick actions"
              width={562}
              height={1256}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
