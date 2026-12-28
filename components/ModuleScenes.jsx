import { Bolt, Box as BoxIcon, Cart, Chart, Check, IdCard, Mail, Phone, Receipt, Store, Truck, Users, Warehouse } from "./Icons";

/* Pictures for the module pages, drawn on a 30 x 22 em canvas.
   `m` picks a movement from styles/product.css and `t` says when it starts. */
export function Box({ x, y, w, h, m, t = 0, d, fx, fy, className = "", style, children }) {
  const em = (n) => (n === undefined ? undefined : `${n}em`);
  return (
    <div
      className={`mb ${className}`}
      data-m={m}
      style={{
        left: em(x),
        top: em(y),
        width: em(w),
        height: em(h),
        "--t": `${t}s`,
        "--d": d && `${d}s`,
        "--x": em(fx),
        "--y": em(fy),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export const T = ({ m = "up", t, className, children }) => (
  <span className={className} data-m={m} style={{ "--t": `${t}s` }}>
    {children}
  </span>
);

/** Lines drawn between things. Each is [path, start time]. */
export function Lines({ paths, color = "rgba(255,255,255,.55)" }) {
  return (
    <svg className="ms-lines" viewBox="0 0 30 22" fill="none" stroke={color} strokeWidth=".22" strokeLinecap="round">
      {paths.map(([d, t]) => (
        <path key={d} d={d} pathLength="1" data-m="draw" style={{ "--t": `${t}s` }} />
      ))}
    </svg>
  );
}

export function Tick({ t, x, y }) {
  return (
    <Box x={x} y={y} w={2.6} h={2.6} m="pop" t={t} className="mi is-good">
      <Check size={20} />
    </Box>
  );
}

export function Face({ skin = "#c98a5b", hair = "#2a1a12", shirt = "#6a2ff0" }) {
  return (
    <svg className="ms-face" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="20" fill="#e9e2fb" />
      <path d="M5 40c0-10 7-14 15-14s15 4 15 14z" fill={shirt} />
      <path d="M16 22h8v7a4 4 0 0 1-8 0z" fill={skin} />
      <circle cx="20" cy="16" r="8" fill={skin} />
      <path d="M11.5 16c-1-8 4-11 8.5-11s9.5 3 8.5 11c-2-5-5-6-8.5-6s-6.5 1-8.5 6z" fill={hair} />
    </svg>
  );
}

/* Sales ------------------------------------------------------------- */

const CHANNELS = [
  ["Counter", "4,490", Store],
  ["Daraz", "2,300", Cart],
  ["Van", "18,600", Truck],
  ["Wholesale", "84,000", Warehouse],
];

function Channels() {
  return (
    <>
      <Lines paths={CHANNELS.map((_, i) => [`M10.6 ${3.2 + i * 5.2}C13 ${3.2 + i * 5.2} 12.5 ${6.7 + i * 2.75} 15 ${6.7 + i * 2.75}`, 0.5 + i * 0.9])} />
      {CHANNELS.map(([name, , Icon], i) => (
        <Box key={name} x={0.6} y={1.1 + i * 5.2} w={10} h={4.2} m="fly" fx={-6} fy={0} t={i * 0.1} className="mc mc-line">
          <i className="mi">
            <Icon size={20} />
          </i>
          <b>{name}</b>
        </Box>
      ))}
      <Box x={15} y={1.1} w={14.4} h={19.8} m="up" className="mc mc-pad">
        <b className="ms-title">Sales today</b>
        {CHANNELS.map(([name, amount], i) => (
          <T key={name} m="in" t={0.9 + i * 0.9} className="ms-row">
            {name} <b>{amount}</b>
          </T>
        ))}
        <T m="pop" t={4.7} className="ms-total">
          Total <b>109,390</b>
        </T>
      </Box>
    </>
  );
}

const CLOUD = "M7 19a5 5 0 0 1-.6-9.96A7 7 0 0 1 19.8 8.1 5.5 5.5 0 0 1 19 19z";

function Offline() {
  return (
    <>
      <Box x={10} y={0.6} w={10} h={8} m="pop" t={3.4}>
        <svg viewBox="0 0 26 21">
          <path d={CLOUD} fill="#1ec98b" />
          <path d="M9 13l3 3 5.5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </Box>
      <Box x={10} y={0.6} w={10} h={8} m="out" t={3.3}>
        <svg viewBox="0 0 26 21">
          <path d={CLOUD} fill="#8d86ad" />
          <path d="M5 2l16 18" stroke="#ff5470" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </Box>
      <Lines color="#1ec98b" paths={[["M5.5 12.5C5.5 9 9 7.5 11 7", 3.8], ["M15 12.5V9.2", 4.1], ["M24.5 12.5C24.5 9 21 7.5 19 7", 4.4]]} />
      {[
        ["burger", "950"],
        ["pizza", "2,450"],
        ["choc", "680"],
      ].map(([id, price], i) => (
        <Box key={id} x={1.2 + i * 9.5} y={12.4} w={8.6} h={8.8} m="up" t={0.5 + i * 0.7} className="mc ms-bill">
          <img src={`/app/items/${id}.webp`} alt="" width="96" height="96" />
          <b>Rs {price}</b>
          <Tick x={6.8} y={-1} t={4 + i * 0.3} />
        </Box>
      ))}
    </>
  );
}

const TENDERS = [
  ["Cash", "2,000", 44.5, "#04805a"],
  ["Card", "1,490", 33.2, "#6a2ff0"],
  ["QR", "1,000", 22.3, "#d6246e"],
];

function Split() {
  return (
    <>
      <Box x={2} y={1.4} w={26} h={5.6} m="up" className="mc mc-line">
        <b>One bill</b>
        <strong className="ms-big">Rs 4,490</strong>
      </Box>
      <Box x={2} y={8.4} w={26} h={4} className="ms-pipe">
        {TENDERS.map(([name, , size, color], i) => (
          <i key={name} data-m="grow" style={{ width: `${size}%`, background: color, "--t": `${1 + i * 0.9}s` }} />
        ))}
      </Box>
      {TENDERS.map(([name, amount, , color], i) => (
        <Box key={name} x={2 + i * 8.9} y={14} w={8.2} h={6.4} m="up" t={0.6 + i * 0.9} className="mc mc-mid" style={{ color }}>
          {name}
          <b className="ms-num">{amount}</b>
        </Box>
      ))}
      <Box x={10.5} y={7} w={9} h={6.4} m="stamp" t={4} className="ms-stamp">
        <b>Paid</b>
      </Box>
    </>
  );
}

function Chain() {
  return (
    <>
      {["Quotation", "Sales order", "Delivery", "Invoice", "Paid"].map((name, i) => (
        <Box
          key={name}
          x={0.8 + i * 4.4}
          y={0.8 + i * 4.3}
          w={10.9}
          h={3.6}
          m="pop"
          t={0.3 + i * 0.75}
          className={`mc mc-line${i === 4 ? " is-done" : ""}`}
        >
          <i className="mi">{i === 4 ? <Check size={18} /> : i + 1}</i>
          <b>{name}</b>
        </Box>
      ))}
      <Box x={0.8} y={14.6} w={11.6} h={6.6} m="up" t={4} className="mc mc-mid is-yellow">
        Typed once
        <b className="ms-num">Rs 84,000</b>
      </Box>
    </>
  );
}

/* Accounting -------------------------------------------------------- */

const ENTRIES = [
  ["Sale", Receipt, "Cash", "Sales", "4,490"],
  ["Stock in", BoxIcon, "Stock", "Supplier", "62,000"],
  ["Rent", Store, "Rent", "Bank", "35,000"],
];

function Journal() {
  return (
    <>
      <Box x={10.4} y={0.8} w={19} h={20.4} m="up" className="mc mc-pad ms-journal">
        <div className="ms-pair">
          <b>Debit</b>
          <b>Credit</b>
        </div>
        {ENTRIES.map(([name, , debit, credit, amount], i) => (
          <div className="ms-pair" key={name}>
            <T m="in" t={1 + i * 1.1}>
              {debit}
              <b>{amount}</b>
            </T>
            <T m="in" t={1.3 + i * 1.1}>
              {credit}
              <b>{amount}</b>
            </T>
          </div>
        ))}
        <div className="ms-pair ms-sum" data-m="pop" style={{ "--t": "4.4s" }}>
          <b>101,490</b>
          <b>101,490</b>
        </div>
      </Box>
      {ENTRIES.map(([name, Icon], i) => (
        <Box key={name} x={0.4} y={3.4 + i * 4.7} w={9.2} h={3.8} m="fly" fx={-6} fy={0} t={0.4 + i * 1.1} className="mc mc-line">
          <i className="mi">
            <Icon size={18} />
          </i>
          <b>{name}</b>
        </Box>
      ))}
      <Box x={1} y={17.2} w={10.6} h={3.6} m="stamp" t={5} className="ms-stamp">
        <b>Balanced</b>
      </Box>
    </>
  );
}

const AGES = [
  ["Not due", 13.4, "#1ec98b"],
  ["1-30", 9, "#8fd14f"],
  ["31-60", 6.4, "#ffd640"],
  ["61-90", 4.6, "#ff9f43"],
  ["Over 90", 3.4, "#ff5470"],
];

function Aging() {
  return (
    <>
      {AGES.map(([name, h, color], i) => (
        <div key={name}>
          <Box x={1.2 + i * 5.6} y={18 - h} w={5} h={h} m="rise" t={0.3 + i * 0.25} className="ms-col" style={{ background: color }} />
          <Box x={0.9 + i * 5.6} y={18.6} w={5.6} h={2} className="ms-label">
            {name}
          </Box>
        </div>
      ))}
      <Lines color="#150e33" paths={[["M26 9.4V13.4", 2.7]]} />
      <Box x={16} y={2.2} w={13} h={7.2} m="pop" t={2.1} className="mc mc-mid">
        18,500 is late
        <T m="pop" t={3.1} className="ms-button">
          <Phone size={16} /> Call today
        </T>
      </Box>
    </>
  );
}

function Twice() {
  const Bill = () => (
    <>
      <i className="mi">
        <Receipt size={18} />
      </i>
      <b>Bill 1042</b>
    </>
  );
  return (
    <>
      <Box x={17} y={2} w={12} h={18} m="up" className="mc mc-pad">
        <b className="ms-title">Ledger</b>
        <T m="in" t={1.3} className="ms-row">
          Bill 1042 <Check size={18} />
        </T>
        <span className="ms-ghost" />
        <span className="ms-ghost" />
      </Box>
      <Box x={1} y={3.4} w={11.6} h={4.4} m="fly" fx={-8} fy={0} t={0.3} className="mc mc-line">
        <Bill />
      </Box>
      <Lines color="#7df5c8" paths={[["M13 5.6H16.6", 0.9]]} />
      <Box x={1} y={12} w={11.6} h={4.4} m="bounce" t={2.3} d={1.5} className="mc mc-line ms-no">
        <Bill />
      </Box>
      <Box x={1} y={17.4} w={12.4} h={3.2} m="pop" t={3.5} className="ms-pill is-bad">
        Already posted
      </Box>
    </>
  );
}

function Lock() {
  return (
    <>
      <Box x={1.4} y={1.4} w={18.6} h={19.2} m="up" className="mc mc-pad">
        <b className="ms-title">December</b>
        <div className="ms-days">
          {Array.from({ length: 31 }, (_, i) => (
            <i key={i} data-m="lit" style={{ "--t": `${0.5 + i * 0.07}s`, gridColumnStart: i ? undefined : 2 }} />
          ))}
        </div>
      </Box>
      <Box x={17.4} y={6} w={11.6} h={14.4} m="pop" t={2.4}>
        <svg viewBox="0 0 58 72">
          <path
            d="M15 38V22a14 14 0 0 1 28 0v16"
            fill="none"
            stroke="#150e33"
            strokeWidth="7"
            data-m="shut"
            style={{ "--t": "3.3s" }}
          />
          <rect x="4" y="32" width="50" height="38" rx="10" fill="var(--c)" />
          <circle cx="29" cy="47" r="5" fill="#fff" />
          <path d="M29 48v11" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </Box>
    </>
  );
}

/* CRM --------------------------------------------------------------- */

const SOURCES = [
  ["WhatsApp", Phone, 0.4, 0.8, "M6 4.6V8C6 10 7 10.6 8.5 10.6"],
  ["Website", Bolt, 19.2, 0.8, "M24 4.6V8C24 10 23 10.6 21.5 10.6"],
  ["Referral", Users, 0.4, 17.4, "M6 17.4V15C6 13 7 12.4 8.5 12.4"],
  ["Marketplace", Cart, 17.8, 17.4, "M24 17.4V15C24 13 23 12.4 21.5 12.4"],
];

function Customer() {
  return (
    <>
      <Lines paths={SOURCES.map(([, , , , d], i) => [d, 0.6 + i * 0.7])} />
      <Box x={8.5} y={4.6} w={13} h={12.8} m="pop" className="mc mc-mid ms-person">
        <Face shirt="#b8106f" />
        <b className="ms-title">Kamala Stores</b>
        <T t={3.4}>12 orders</T>
        <T m="pop" t={3.9} className="ms-tag">
          Owes 12,400
        </T>
      </Box>
      {SOURCES.map(([name, Icon, x, y], i) => (
        <Box key={name} x={x} y={y} w={name === "Marketplace" ? 11.8 : 10.4} h={3.8} m="fly" fx={x < 10 ? -8 : 8} fy={0} t={0.3 + i * 0.7} className="mc mc-line">
          <i className="mi">
            <Icon size={18} />
          </i>
          <b>{name}</b>
        </Box>
      ))}
    </>
  );
}

function Pipeline() {
  return (
    <>
      {["New", "Called", "Quoted", "Won"].map((name, i) => (
        <Box key={name} x={0.5 + i * 7.35} y={0.8} w={6.95} h={20.4} className={`ms-lane${i === 3 ? " is-won" : ""}`}>
          <b>{name}</b>
          {[2, 1, 2, 0][i] > 0 && <span className="ms-ghost" />}
          {[2, 1, 2, 0][i] > 1 && <span className="ms-ghost" />}
        </Box>
      ))}
      <Box x={22.95} y={12.4} w={6.15} h={7.6} m="stages" t={0.4} d={4.2} className="mc mc-mid">
        50 chairs
        <b>640,000</b>
      </Box>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Box
          key={i}
          x={25.6}
          y={12}
          w={0.7}
          h={1.1}
          m="burst"
          t={4.1}
          d={1.2}
          fx={Math.round(Math.cos(i * 0.8) * 60) / 10}
          fy={Math.round(Math.sin(i * 0.8) * 60) / 10}
          style={{ background: ["#ffd640", "#1ec98b", "#6a2ff0"][i % 3] }}
        />
      ))}
    </>
  );
}

function Quote() {
  return (
    <>
      <Box x={0.8} y={4.4} w={12.4} h={13} m="up" className="mc mc-mid">
        <b className="ms-title">50 chairs</b>
        Kamala Stores
        <T m="press" t={1.2} className="ms-button">
          Make quote
        </T>
      </Box>
      <Lines color="#150e33" paths={[["M13.6 11H15.4", 1.5]]} />
      <Box x={16} y={1.2} w={13.2} h={19.6} m="print" t={1.7} d={1.8} className="mc mc-pad ms-paper">
        <b className="ms-title">Quotation</b>
        <span className="ms-row">
          Chairs <b>50</b>
        </span>
        <span className="ms-row">
          Each <b>12,800</b>
        </span>
        <span className="ms-total">
          Total <b>640,000</b>
        </span>
      </Box>
      <Tick x={27.4} y={0.4} t={3.8} />
    </>
  );
}

function FollowUp() {
  return (
    <>
      <Lines color="#d9c2ef" paths={[["M4.5 4V18", 0.5]]} />
      {[
        ["Day 1", "Message sent", Mail, "#6a2ff0"],
        ["Day 3", "Reminder", Bolt, "#d9480f"],
        ["Day 7", "Time to call", Phone, "#04805a"],
      ].map(([day, text, Icon, color], i) => (
        <div key={day}>
          <Box x={2.2} y={1.9 + i * 6.8} w={4.6} h={4.6} m="pop" t={0.4 + i * 1.3} className="mi ms-dot" style={{ background: color }}>
            <Icon size={24} />
          </Box>
          <Box x={8.6} y={1.2 + i * 6.8} w={20} h={6} m="fly" fx={10} fy={0} t={0.7 + i * 1.3} className="mc ms-step">
            {day}
            <b className="ms-title">{text}</b>
          </Box>
        </div>
      ))}
    </>
  );
}

/* HRM --------------------------------------------------------------- */

const TEAM = [
  ["Nimal", "8:02", { shirt: "#6a2ff0" }],
  ["Fathima", "8:05", { shirt: "#d6246e", hair: "#5b2a86", skin: "#d9a071" }],
  ["Kavi", "8:11", { shirt: "#04805a", skin: "#a8683d" }],
  ["Priya", "8:15", { shirt: "#d9480f", hair: "#150e33", skin: "#c07f50" }],
];

function Payday() {
  return (
    <>
      <Box x={0.6} y={0.8} w={14.6} h={20.4} m="up" className="mc mc-pad">
        <b className="ms-title">Clock in</b>
        {TEAM.map(([name, time, look], i) => (
          <T key={name} m="in" t={0.3 + i * 0.45} className="ms-row ms-staff">
            <Face {...look} />
            {name}
            <b data-m="pop" style={{ "--t": `${0.6 + i * 0.45}s` }}>
              {time}
            </b>
          </T>
        ))}
      </Box>
      <Lines paths={[["M15.6 11H16.4", 2.4]]} />
      <Box x={16.8} y={2} w={12.6} h={18} m="print" t={2.6} d={1.8} className="mc mc-pad ms-paper">
        <b className="ms-title">Payslip</b>
        <span className="ms-row">
          Basic <b>60,000</b>
        </span>
        <span className="ms-row">
          Overtime <b>13,200</b>
        </span>
        <span className="ms-row">
          EPF 8% <b>-4,800</b>
        </span>
        <span className="ms-total">
          Pay <b>68,400</b>
        </span>
      </Box>
    </>
  );
}

function Leave() {
  return (
    <>
      <Box x={0.8} y={1} w={12.6} h={8} m="fly" fx={-8} fy={0} t={0.2} className="mc mc-line ms-ask">
        <Face {...TEAM[0][2]} />
        <span>
          Nimal
          <b>2 days off?</b>
        </span>
      </Box>
      <Lines color="#150e33" paths={[["M13.8 5H16.2", 0.9]]} />
      <Box x={16.6} y={1} w={12.6} h={8} m="fly" fx={8} fy={0} t={0.5} className="mc mc-line ms-ask">
        <Face {...TEAM[1][2]} />
        <span>
          Manager
          <b data-m="lit" style={{ "--t": "2s" }}>
            Approved
          </b>
        </span>
        <Tick x={11} y={-0.8} t={2} />
      </Box>
      <Box x={0.8} y={11.4} w={28.4} h={9.6} m="up" t={0.8} className="mc ms-week">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
          <span key={day}>
            {day}
            {i > 2 ? (
              <i className="is-off" data-m="pop" style={{ "--t": `${2.6 + (i - 3) * 0.35}s` }}>
                Off
              </i>
            ) : (
              <i>
                <Check size={20} />
              </i>
            )}
          </span>
        ))}
      </Box>
    </>
  );
}

function Record() {
  return (
    <>
      <Lines color="#150e33" paths={[["M9 5.6H10", 1], ["M9 16.2H10", 2.2], ["M20 5.6H21", 1.6], ["M20 16.2H21", 2.8]]} />
      <Box x={9.4} y={1.4} w={11.2} h={19.2} m="pop" className="mc mc-mid ms-person">
        <Face {...TEAM[3][2]} />
        <b className="ms-title">Priya</b>
        Cashier
        <span className="ms-tag">Kandy shop</span>
      </Box>
      {[
        ["Contract", 0.4, 3.7, -8, 0.7],
        ["Salary", 21, 3.7, 8, 1.3],
        ["Papers", 0.4, 14.3, -8, 1.9],
        ["Leave", 21, 14.3, 8, 2.5],
      ].map(([name, x, y, fx, t]) => (
        <Box key={name} x={x} y={y} w={8.6} h={3.8} m="fly" fx={fx} fy={0} t={t} className="mc mc-line">
          <i className="mi">
            <Check size={16} />
          </i>
          <b>{name}</b>
        </Box>
      ))}
    </>
  );
}

function PayRun() {
  const outputs = [
    ["Payslips", Receipt],
    ["EPF file", IdCard],
    ["ETF file", IdCard],
    ["Your books", Chart],
  ];
  return (
    <>
      <Lines color="#8bbcf0" paths={outputs.map((_, i) => [`M13.2 11C15.5 11 14.5 ${2.9 + i * 5.4} 17 ${2.9 + i * 5.4}`, 1 + i * 0.7])} />
      <Box x={0.8} y={4.4} w={12.4} h={13.2} m="pop" className="mc mc-mid">
        December
        <b className="ms-num">24 people</b>
        <T m="press" t={0.6} className="ms-button">
          Pay all
        </T>
      </Box>
      {outputs.map(([name, Icon], i) => (
        <Box key={name} x={17} y={0.8 + i * 5.4} w={12.4} h={4.2} m="fly" fx={-8} fy={(1.5 - i) * 5} t={1.2 + i * 0.7} className="mc mc-line">
          <i className="mi">
            <Icon size={18} />
          </i>
          <b>{name}</b>
        </Box>
      ))}
    </>
  );
}

export const MODULE_SCENES = {
  channels: Channels,
  offline: Offline,
  split: Split,
  chain: Chain,
  journal: Journal,
  aging: Aging,
  twice: Twice,
  lock: Lock,
  customer: Customer,
  pipeline: Pipeline,
  quote: Quote,
  followup: FollowUp,
  payday: Payday,
  leave: Leave,
  record: Record,
  payrun: PayRun,
};
