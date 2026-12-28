import { MOBILE_APPS } from "@/data/site";
import { whatsappLink } from "@/data/whatsapp";
import { ArrowUpRight, Check, Store, Truck } from "./Icons";
import LiveStage from "./LiveStage";
import { Box, T } from "./ModuleScenes";
import SplitText from "./SplitText";
import { ITEMS, Photo, money } from "./samples";

const PLAY_STORE_BADGE_URL =
  "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg";

const SOLD = ["choc", "chips", "burger"].map((id) => ITEMS.find((item) => item.id === id));
const shortName = (item) => item.name.split(" ")[1];
const TOTAL = SOLD.reduce((sum, item) => sum + item.price, 0);

/* The real home screen, then a sale with no internet that syncs by itself. */
function SalesScene() {
  return (
    <LiveStage seconds={10} className="apps-ms">
      <Box x={8.6} y={0} w={12.8} h={28} className="apps-phone">
        <div className="apps-screen">
          <div className="apps-sale">
            <b className="apps-bar">New Sale</b>
            {SOLD.map((item, i) => (
              <div className="apps-row" key={item.id} data-m="up" style={{ "--t": `${2.2 + i * 0.6}s` }}>
                <Photo id={item.id} />
                <span>{shortName(item)}</span>
                <b>{money(item.price)}</b>
              </div>
            ))}
            <div className="apps-total">
              <span>Total</span>
              <T m="pop" t={4}>
                <b>Rs {money(TOTAL)}</b>
              </T>
            </div>
            <div className="apps-charge" data-m="press" style={{ "--t": "4.5s" }}>
              Charge
              <span data-m="in" style={{ "--t": "4.9s" }}>
                <Check size={18} />
                Paid
              </span>
            </div>
          </div>
          <img
            className="apps-home"
            src="/app/phone-home.webp"
            alt=""
            width={562}
            height={1256}
            loading="lazy"
          />
          <i className="apps-tap" />
        </div>
      </Box>

      <Box x={0} y={3.2} w={7.8} h={7.2} className="mc apps-net">
        <Signal />
        <b>Back online</b>
        <div className="apps-net is-off" data-m="out" style={{ "--t": "6.7s" }}>
          <Signal off />
          <b>No internet</b>
        </div>
      </Box>
      <Box x={0} y={11.6} w={7.8} h={3} m="pop" t={7.4} className="mc is-yellow apps-pill">
        <Check size={16} />
        <b>Sale synced</b>
      </Box>

      <Box x={22.2} y={5} w={7.8} h={12.4} m="print" t={5.2} d={1.1} className="apps-receipt">
        <b>Receipt</b>
        {SOLD.map((item) => (
          <span key={item.id}>
            {shortName(item)}
            <i>{money(item.price)}</i>
          </span>
        ))}
        <strong>Rs {money(TOTAL)}</strong>
      </Box>
    </LiveStage>
  );
}

function Signal({ off }) {
  return (
    <svg viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M2 7.5a15 15 0 0 1 20 0M5.5 11.5a10 10 0 0 1 13 0M9 15.3a5 5 0 0 1 6 0" />
      {off && <path d="M4 1.5 20 18.5" stroke="#d3262f" />}
    </svg>
  );
}

/* [shop, paid by, amount, when the van gets there, its height on the map] */
const STOPS = [
  ["Nimal Stores", "Cash", 18500, 1.4, 20],
  ["City Mart", "Cheque", 14400, 4.2, 13],
  ["Lanka Foods", "Bank", 24500, 7.1, 6],
];
const SUMS = STOPS.map((_, i) => STOPS.slice(0, i + 1).reduce((sum, stop) => sum + stop[2], 0));

/* A van drives the route. Each shop pays and lands on the phone. */
function RouteScene() {
  return (
    <LiveStage seconds={10} className="apps-ms">
      <svg className="apps-map" viewBox="0 0 30 24" fill="none">
        <path
          d="M-9 -1H40M-9 6H40M-9 13H40M-9 20H40M-9 27H40M-4 -1V30M3.5 -1V30M14 -1V30M24 -1V30M33 -1V30"
          stroke="rgba(255,255,255,.14)"
          strokeWidth="1.9"
        />
        <path
          d="M14 20H3.5V13H14V6H8.5"
          stroke="#ffd640"
          strokeWidth=".4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray=".1 .95"
        />
      </svg>
      {STOPS.map(([name, , , t, y]) => (
        <Box key={name} x={6.9} y={y - 4.6} w={3.2} h={3.2} className="mc apps-shop">
          <Store />
          <i data-m="pop" style={{ "--t": `${t + 0.2}s` }}>
            <Check size={14} />
          </i>
        </Box>
      ))}
      <Box x={6.9} y={4.4} w={3.2} h={3.2} className="apps-van">
        <Truck />
      </Box>

      <Box x={16.6} y={0} w={12.8} h={28} className="apps-phone">
        <div className="apps-screen">
          <div className="apps-sale">
            <b className="apps-bar">Today&rsquo;s route</b>
            <div className="apps-sum">
              Collected
              <div className="apps-window">
                <div className="apps-roll">
                  {[0, ...SUMS].map((sum) => (
                    <b key={sum}>Rs {money(sum)}</b>
                  ))}
                </div>
              </div>
            </div>
            {STOPS.map(([name, how, amount, t]) => (
              <div className="apps-row is-stop" key={name}>
                <span>
                  <b>{name}</b>
                  <T m="up" t={t + 0.3}>
                    {how} {money(amount)}
                  </T>
                </span>
                <i data-m="pop" style={{ "--t": `${t + 0.4}s` }}>
                  <Check size={14} />
                </i>
              </div>
            ))}
            <div className="apps-done" data-m="pop" style={{ "--t": "8s" }}>
              Route done
            </div>
          </div>
        </div>
      </Box>
    </LiveStage>
  );
}

const PANELS = {
  sales: ["Sell anywhere. Even with no internet.", SalesScene],
  dms: ["Every shop, every payment, one route.", RouteScene],
};

export default function MobileApps() {
  return (
    <section className="apps section" id="mobile">
      <div className="container">
        <SplitText text={"Your business,\nin your pocket."} className="section-title" />

        <div className="apps-list" data-reveal-group>
          {MOBILE_APPS.map((app) => {
            const [line, Scene] = PANELS[app.id];
            return (
              <article className={`apps-item is-${app.id} reveal-item`} id={`mobile-${app.id}`} key={app.id}>
                <h3>{app.name}</h3>
                <p>{line}</p>
                <p className="sr-only">
                  {app.body} {app.points.join(". ")}.
                </p>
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
                      width={196}
                      height={58}
                      loading="lazy"
                    />
                  </a>
                ) : (
                  <a
                    className="mod-btn"
                    href={whatsappLink(`Hi CoDesk, I would like the ${app.name} app.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WhatsApp
                    <ArrowUpRight size={18} />
                  </a>
                )}
                <Scene />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
