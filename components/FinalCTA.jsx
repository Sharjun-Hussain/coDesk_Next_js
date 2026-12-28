import { ArrowUpRight, Check } from "./Icons";
import LiveStage from "./LiveStage";

const at = (t) => ({ "--t": `${t}s` });

const FLAGS = ["#6a2ff0", "#d6246e", "#04805a", "#fff", "#0a62c4", "#d6246e", "#6a2ff0", "#fff", "#04805a", "#0a62c4"];
const GOODS = ["burger", "pizza", "choc", "chips", "rice"];

function Person({ x, from, t, skin, hair, shirt, bag, flip }) {
  return (
    <g transform={`translate(${x} 344)${flip ? " scale(-1 1)" : ""}`}>
      <g className="fc-walk" style={{ ...at(t), "--from": `${from}px` }}>
        <g className="fc-leg" style={at(t)}>
          <path d="M-7 88v46" stroke="#2b2059" strokeWidth="13" strokeLinecap="round" />
        </g>
        <g className="fc-leg is-back" style={at(t)}>
          <path d="M8 88v46" stroke="#150e33" strokeWidth="13" strokeLinecap="round" />
        </g>
        <rect x="-21" y="34" width="42" height="64" rx="18" fill={shirt} />
        <path d="M12 48l12 34" stroke={skin} strokeWidth="9" strokeLinecap="round" />
        {bag && (
          <>
            <path d="M17 84c0-10 14-10 14 0" fill="none" stroke="#150e33" strokeWidth="3" />
            <path d="M10 84h28l4 32H6z" fill={bag} />
          </>
        )}
        <circle cy="16" r="17" fill={skin} />
        <path d="M-18 15c-2-17 7-24 18-24s20 8 18 21c-9-1-15-4-18-9-4 7-10 10-18 12z" fill={hair} />
      </g>
    </g>
  );
}

/** Opening time: the sun comes up, the shutter rolls up, customers walk in. */
function OpeningShop() {
  return (
    <svg className="fc-shop" viewBox="0 0 660 484">
      <defs>
        <clipPath id="fc-window">
          <rect x="128" y="196" width="296" height="288" />
        </clipPath>
      </defs>

      <circle className="fc-sun" cx="330" cy="262" r="222" fill="#ff9a3d" />

      <path d="M20 40Q330 118 640 40" fill="none" stroke="#150e33" strokeWidth="3" />
      {FLAGS.map((color, i) => {
        const x = 62 + i * 59.5;
        const y = 40 + 78 * 2 * ((x - 20) / 620) * (1 - (x - 20) / 620);
        return (
          <path
            className="fc-flag"
            key={x}
            d={`M${x - 17} ${y - 1}h34l-17 34z`}
            fill={color}
            style={at(5.6 + i * 0.06)}
          />
        );
      })}

      <rect x="96" y="150" width="468" height="334" rx="14" fill="#fff" />

      <g clipPath="url(#fc-window)">
        <rect x="128" y="196" width="296" height="288" fill="#2b2059" />
        <rect className="fc-light" x="128" y="196" width="296" height="288" fill="#fff3c4" style={at(2.1)} />
        <path d="M146 330h260" stroke="#c98a5b" strokeWidth="8" strokeLinecap="round" />
        {GOODS.map((id, i) => (
          <g className="fc-pop" key={id} style={at(2.4 + i * 0.13)}>
            <image href={`/app/items/${id}.webp`} x={149 + i * 52} y="279" width="46" height="46" preserveAspectRatio="xMidYMid slice" clipPath="inset(0 round 10px)" />
          </g>
        ))}
        <g transform="translate(214 356)">
          <rect x="-26" y="36" width="52" height="60" rx="20" fill="#6a2ff0" />
          <circle cy="16" r="18" fill="#c98a5b" />
          <path d="M-19 15c-2-18 7-25 19-25s21 8 19 22c-9-1-16-4-19-9-4 7-11 10-19 12z" fill="#150e33" />
        </g>
        <rect x="128" y="424" width="296" height="60" fill="#6a2ff0" />
        <rect x="128" y="418" width="296" height="13" fill="#150e33" />
        <path d="M322 418v-14" stroke="#150e33" strokeWidth="10" />
        <rect x="280" y="352" width="84" height="56" rx="8" fill="#150e33" />
        <rect x="287" y="359" width="70" height="42" rx="4" fill="#fff" />
        <image href="/codesk-logo.webp" x="301" y="367" width="42" height="27" />

        <g className="fc-shutter" style={at(0.9)}>
          <rect x="128" y="196" width="296" height="288" fill="#c9c4dd" />
          <path
            d={Array.from({ length: 13 }, (_, i) => `M128 ${216 + i * 22}h296`).join("")}
            stroke="#a29bbf"
            strokeWidth="4"
          />
          <rect x="128" y="468" width="296" height="16" fill="#4a4270" />
          <rect x="256" y="472" width="40" height="7" rx="3.5" fill="#ffd640" />
        </g>
      </g>

      <rect x="446" y="222" width="94" height="262" rx="8" fill="#150e33" />
      <rect x="456" y="232" width="74" height="252" fill="#cfe6ff" />
      <circle cx="466" cy="370" r="5" fill="#150e33" />
      <path d="M493 262l-22 24M493 262l22 24" stroke="#150e33" strokeWidth="3" />
      <g className="fc-open" style={at(2.9)}>
        <rect x="459" y="284" width="68" height="36" rx="8" fill="#04805a" />
        <text x="493" y="309" textAnchor="middle" fill="#fff">
          Open
        </text>
      </g>
      <g className="fc-closed" style={at(2.6)}>
        <rect x="459" y="284" width="68" height="36" rx="8" fill="#c2183f" />
        <text x="493" y="308" textAnchor="middle" fill="#fff" fontSize="17">
          Closed
        </text>
      </g>

      <g className="fc-awning" style={at(2.2)}>
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            d={`M${80 + i * 50} 176h50v38a25 25 0 0 1-50 0z`}
            fill={i % 2 ? "#fff" : "#d6246e"}
          />
        ))}
      </g>
      <rect x="80" y="112" width="500" height="68" rx="14" fill="#6a2ff0" />
      <text x="330" y="159" textAnchor="middle" fill="#fff" fontSize="38">
        Your shop
      </text>

      <Person x={62} from={-190} t={3.3} skin="#a8683d" hair="#150e33" shirt="#0a62c4" bag="#d6246e" />
      <Person x={606} from={-190} t={3.8} skin="#d9a071" hair="#5b2a86" shirt="#04805a" bag="#fff" flip />

      <g className="fc-pop" style={at(5)}>
        <path d="M253 440h56l13-14 13 14h56a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10H253a10 10 0 0 1-10-10v-20a10 10 0 0 1 10-10z" fill="#ffd640" />
        <text x="322" y="469" textAnchor="middle" fill="#150e33" fontSize="25">
          + Rs 4,490
        </text>
      </g>
    </svg>
  );
}

export default function FinalCTA() {
  return (
    <section className="final-cta" id="demo">
      <div className="container final-cta-inner">
        <div className="final-cta-text">
          <h2>Ready to run the whole thing?</h2>
          <p>Bring your stock and your team. Your first shop can be live in 20 minutes, with a specialist beside you.</p>
          <div className="final-actions">
            <button type="button" className="final-btn" data-demo="trial">
              Start your 14-day trial
              <ArrowUpRight size={20} />
            </button>
            <button type="button" className="final-btn is-quiet" data-demo="demo">
              Book a live demo
            </button>
          </div>
          <ul className="final-meta">
            {["No credit card", "Free migration", "Cancel anytime", "Human support"].map((text) => (
              <li key={text}>
                <Check size={18} />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <LiveStage seconds={11}>
          <OpeningShop />
        </LiveStage>
      </div>
    </section>
  );
}
