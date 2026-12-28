import { Check, Truck } from "./Icons";
import { ITEMS, Photo, TOTAL, money } from "./LiveScene";

/* Small looping pictures, one per suite. The motion is in styles/scenes.css:
   `.a-*` picks the movement and `--t` says when it starts. */
const t = (seconds, more) => ({ "--t": `${seconds}s`, ...more });

function Sales() {
  return (
    <div className="sc-sales">
      <div className="sc-tiles">
        {[...ITEMS, ITEMS[0]].map((item, i) => (
          <span className="sc-key a-tap" key={i} style={t(0.4 + i * 0.45)}>
            <Photo id={item.id} />
          </span>
        ))}
      </div>
      <div className="sc-paper a-print" style={t(0.6)}>
        <b>CoDesk Mart</b>
        {ITEMS.map((item) => (
          <span key={item.id}>
            {item.name}
            <em>{money(item.price)}</em>
          </span>
        ))}
        <strong>
          Total <em>{money(TOTAL)}</em>
        </strong>
      </div>
      <div className="sc-chip a-pop" style={t(3.2)}>
        <Check size={16} /> Receipt sent on WhatsApp
      </div>
    </div>
  );
}

function Restaurant() {
  return (
    <div className="sc-dining">
      <div className="sc-floor">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <span className="sc-table a-busy" key={n} style={t([0.3, 1.5, 0.9, 0.5, 2.1, 1.2][n - 1])}>
            <b>{n}</b>
          </span>
        ))}
      </div>
      <div className="sc-kot a-drop" style={t(1)}>
        <b>Table 4</b>
        <span>2 x Chicken kottu</span>
        <span>1 x Lime juice</span>
        <i className="a-fill" style={t(1.7)} />
        <em className="a-pop" style={t(3.9)}>
          Ready
        </em>
      </div>
    </div>
  );
}

function Inventory() {
  return (
    <div className="sc-stores">
      {["Main store", "Kandy shop"].map((name, side) => (
        <div className="sc-rack" key={name}>
          <div className="sc-shelves">
            {Array.from({ length: 9 }, (_, i) => {
              const moving = side ? i > 5 : i < 3;
              const cls = moving ? (side ? "a-land" : "a-leave") : "";
              return <i key={i} className={cls} style={t(1 + (i % 3) * 0.7 + (side ? 0.62 : 0))} />;
            })}
          </div>
          <b>{name}</b>
          <em className="a-pop" style={t(3.4)}>
            {side ? "+30" : "-30"}
          </em>
        </div>
      ))}
      {[0, 1, 2].map((i) => (
        <i className="sc-fly a-arc" key={i} style={t(1 + i * 0.7)} />
      ))}
    </div>
  );
}

function Purchasing() {
  return (
    <div className="sc-buy">
      <div className="sc-sheet a-rise" style={t(1.6)}>
        <b>Goods received</b>
        {["Milk powder 400 g", "Samba rice 5 kg", "Sugar 1 kg"].map((name, i) => (
          <span key={name}>
            <i className="a-pop" style={t(2.4 + i * 0.4)}>
              <Check size={15} />
            </i>
            {name}
            <em>x {[24, 40, 60][i]}</em>
          </span>
        ))}
      </div>
      <div className="sc-lorry a-drive" style={t(0.1)}>
        <Truck size={92} />
      </div>
      <div className="sc-chip a-pop" style={t(4)}>
        <Check size={16} /> Stock and cost updated
      </div>
    </div>
  );
}

function Manufacturing() {
  return (
    <div className="sc-line">
      <div className="sc-machine a-shake">
        <svg viewBox="0 0 60 60" className="a-spin">
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M26 2h8l1.4 7.4 5.4 2.3L47 7.4 52.6 13l-4.3 6.2 2.3 5.4L58 26v8l-7.4 1.4-2.3 5.4 4.3 6.2L47 52.6l-6.2-4.3-5.4 2.3L34 58h-8l-1.4-7.4-5.4-2.3L13 52.6 7.4 47l4.3-6.2-2.3-5.4L2 34v-8l7.4-1.4 2.3-5.4L7.4 13 13 7.4l6.2 4.3 5.4-2.3zM30 20a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"
          />
        </svg>
      </div>
      {["Flour", "Sugar", "Butter"].map((name, i) => (
        <span className="sc-raw a-feed" key={name} style={t(0.2 + i * 0.8)}>
          <b>{name}</b>
        </span>
      ))}
      {[0, 1, 2].map((i) => (
        <span className="sc-made a-ship" key={i} style={t(1.5 + i * 0.8)}>
          <b>Biscuits</b>
        </span>
      ))}
      <div className="sc-belt" />
      <div className="sc-chip a-pop" style={t(4)}>
        Cost per pack <b>Rs 86</b>
      </div>
    </div>
  );
}

function Crm() {
  return (
    <div className="sc-crm">
      <div className="sc-phone">
        <p className="a-pop" style={t(0.3)}>
          Price for 50 chairs?
        </p>
        <p className="a-pop is-me" style={t(1.3)}>
          Quote sent
        </p>
        <p className="a-pop" style={t(2.5)}>
          Great, go ahead!
        </p>
      </div>
      <div className="sc-stages">
        {["New", "Quoted", "Won"].map((name, i) => (
          <span className="a-light" key={name} style={t(0.5 + i * 1.2)}>
            {name}
          </span>
        ))}
        <b className="a-pop" style={t(3.4)}>
          Rs 640,000
        </b>
      </div>
    </div>
  );
}

function Hrm() {
  return (
    <div className="sc-hr">
      <div className="sc-week">
        {["Nimal", "Fathima", "Kavi", "Priya"].map((name, row) => (
          <div key={name}>
            <b>{name}</b>
            {[0, 1, 2, 3, 4, 5].map((day) => (
              <i
                key={day}
                className={`a-pop${row === 2 && day === 3 ? " is-leave" : ""}`}
                style={t(0.2 + day * 0.3 + row * 0.08)}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="sc-pay a-rise" style={t(2.4)}>
        <span>Payslip, Nimal</span>
        <strong>Rs 68,400</strong>
        <span>EPF and ETF done</span>
      </div>
    </div>
  );
}

function Accounting() {
  return (
    <div className="sc-books">
      <div className="sc-bars">
        {["Debit", "Credit"].map((name, col) => (
          <div key={name}>
            <span>
              {[34, 22, 26].map((h, i) => (
                <i
                  key={h}
                  className="a-stack"
                  style={t(0.3 + i * 0.7 + col * 0.25, { height: `${h}%` })}
                />
              ))}
            </span>
            <b>{name}</b>
          </div>
        ))}
        <em className="a-stamp" style={t(2.8)}>
          Balanced
        </em>
      </div>
      <div className="sc-cheque a-rise" style={t(3.3)}>
        <span>Cheque due Friday</span>
        <strong>Rs 125,000</strong>
      </div>
    </div>
  );
}

export const SUITE_SCENES = {
  sales: Sales,
  restaurant: Restaurant,
  inventory: Inventory,
  purchase: Purchasing,
  manufacturing: Manufacturing,
  crm: Crm,
  hrm: Hrm,
  accounting: Accounting,
};
