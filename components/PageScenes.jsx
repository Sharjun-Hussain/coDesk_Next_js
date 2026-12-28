import { Bolt, Cart, Chart, Check, Close, Globe, Mail, Phone, Play, Store, Users, Warehouse } from "./Icons";
import { Box, Face, Lines, MODULE_SCENES, T, Tick } from "./ModuleScenes";
import { SUITE_SCENES } from "./SuiteScenes";

/* One moving picture for each normal page, on the same 30 x 22 em canvas and
   with the same movements as ModuleScenes.jsx. */

function Logo({ x, y, size = 8, t = 0 }) {
  return (
    <Box x={x} y={y} w={size} h={size} m="pop" t={t} className="mc mc-mid">
      <img src="/codesk-logo.webp" alt="" width="128" height="81" style={{ width: "66%", height: "auto" }} />
    </Box>
  );
}

const Row = ({ icon: Icon, children }) => (
  <>
    <i className="mi">
      <Icon size={18} />
    </i>
    <b>{children}</b>
  </>
);

/* Partners: a plant that grows shops. */
function Plant() {
  const shops = [
    [2.6, 8.2, "#ffd640", 1.5],
    [21.2, 6.4, "#ff8fc2", 1.9],
    [5.2, 1.4, "#7df5c8", 2.3],
    [18, 0.6, "#a9c9ff", 2.7],
    [11.6, 1.8, "#fff", 3.1],
  ];
  return (
    <>
      <svg className="ms-lines" viewBox="0 0 30 22" fill="none" stroke="#7df5c8" strokeWidth=".7" strokeLinecap="round">
        {[
          ["M15 17V6", 0.4],
          ["M15 14C11 14 9 13 7.5 11.5", 0.9],
          ["M15 12.5C19 12.5 21 11.5 22.5 10.5", 1.2],
          ["M15 10C12 10 10 8 9 6", 1.6],
          ["M15 9C18 9 19.5 7.5 20.5 5.5", 2],
        ].map(([d, t]) => (
          <path key={d} d={d} pathLength="1" data-m="draw" style={{ "--t": `${t}s` }} />
        ))}
      </svg>
      {shops.map(([x, y, color, t]) => (
        <Box key={x} x={x} y={y} w={5.8} h={5.2} m="pop" t={t} className="mc ps-fruit" style={{ background: color }}>
          <Store size={40} />
        </Box>
      ))}
      <Box x={10.4} y={16.4} w={9.2} h={5.2} m="up" className="ps-pot" />
    </>
  );
}

/* Pricing: each plan holds more shops. */
function Plans() {
  return [
    ["Launch", 1, 9, "Rs 6,000"],
    ["Scale", 3, 14, "Rs 13,200"],
    ["Enterprise", 10, 20.4, "Custom"],
  ].map(([name, count, h, price], i) => (
    <Box
      key={name}
      x={0.6 + i * 9.8}
      y={21.4 - h}
      w={9.2}
      h={h}
      m="up"
      t={0.2 + i * 0.7}
      className={`mc ps-plan${i === 1 ? " is-yellow" : ""}`}
    >
      <div>
        {Array.from({ length: count }, (_, n) => (
          <i key={n} data-m="pop" style={{ "--t": `${0.6 + i * 0.7 + n * 0.1}s` }}>
            <Store size={20} />
          </i>
        ))}
      </div>
      {name}
      <b>{price}</b>
    </Box>
  ));
}

/* Careers: a team wall with one place left. */
function Team() {
  const looks = [
    ["#6a2ff0", "#2a1a12", "#c98a5b", "#ffd640"],
    ["#d6246e", "#5b2a86", "#d9a071", "#a9c9ff"],
    ["#04805a", "#2a1a12", "#a8683d", "#ff8fc2"],
    ["#0a62c4", "#150e33", "#c07f50", "#7df5c8"],
    ["#150e33", "#3a2216", "#d9a071", "#ffab70"],
  ];
  return (
    <>
      {looks.map(([shirt, hair, skin, color], i) => (
        <Box
          key={shirt}
          x={0.8 + (i % 3) * 9.7}
          y={0.8 + Math.floor(i / 3) * 10.5}
          w={9}
          h={9.8}
          m="pop"
          t={0.2 + i * 0.25}
          className="mc ps-seat"
          style={{ background: color }}
        >
          <Face shirt={shirt} hair={hair} skin={skin} />
        </Box>
      ))}
      <Box x={20.2} y={11.3} w={9} h={9.8} className="ps-empty" />
      <Box x={20.2} y={11.3} w={9} h={9.8} m="stamp" t={2.2} className="mc mc-mid">
        <b className="ms-num">You?</b>
      </Box>
    </>
  );
}

/* Terms: a page is written, signed and stamped. */
function Sign() {
  return (
    <>
      <Box x={5} y={0.6} w={20} h={20.8} m="up" className="mc mc-pad">
        <b className="ms-title">Our agreement</b>
        {["You own your data", "Cancel any time", "Plain words"].map((text, i) => (
          <T key={text} m="in" t={0.7 + i * 0.6} className="ms-row">
            {text} <Check size={18} />
          </T>
        ))}
        <span style={{ height: "5em" }} />
      </Box>
      <Lines
        color="#6a2ff0"
        paths={[["M7 19C8 15 9.5 15 9 18S11 16.5 11.5 17.5S13 16.5 13.5 17.5S15 17 16.5 16.5", 2.8]]}
      />
      <Box x={17.4} y={15.4} w={10} h={4.2} m="stamp" t={3.8} className="ms-stamp">
        <b>Agreed</b>
      </Box>
    </>
  );
}

/* Privacy and permissions: only the right person gets in. */
function Guard() {
  return (
    <>
      <Box x={15.4} y={1.6} w={14} h={18.8} m="up" className="mc mc-pad">
        <b className="ms-title">Your data</b>
        {["Customers", "Sales", "Salaries"].map((text) => (
          <span key={text} className="ms-row">
            {text} <span className="ps-dots">••••</span>
          </span>
        ))}
      </Box>
      <Box x={8.6} y={6.2} w={7.6} h={9} m="pop" t={0.7}>
        <svg viewBox="0 0 40 47">
          <path d="M20 1l18 6v15c0 12-8 20-18 24C10 42 2 34 2 22V7z" fill="#ffd640" stroke="#fff" strokeWidth="2" />
          <path d="M12 23l6 6 11-12" fill="none" stroke="#150e33" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Box>
      <Box x={0.6} y={2.4} w={9.6} h={4.6} m="fly" fx={-8} fy={0} t={1.3} className="mc mc-line">
        <i className="mi is-good">
          <Check size={18} />
        </i>
        <b>You</b>
      </Box>
      <Box x={0.6} y={14.6} w={9.8} h={4.6} m="bounce" t={2.4} d={1.4} className="mc mc-line ms-no">
        <i className="mi is-bad">
          <Close size={18} />
        </i>
        <b>Stranger</b>
      </Box>
    </>
  );
}

/* FAQ: a question, then an answer. */
function Answers() {
  return [
    ["Old Excel stock list?", "Bring it over", 0.3],
    ["EPF and ETF?", "Yes, both", 1.9],
    ["Need help?", "Call us", 3.5],
  ].map(([q, a, t], i) => (
    <div key={q}>
      <Box x={0.6} y={0.6 + i * 7.3} w={16.4} h={3.8} m="fly" fx={-6} fy={2} t={t} className="mc mc-line ps-ask">
        {q}
      </Box>
      <Box x={16.4} y={3.6 + i * 7.3} w={13} h={3.8} m="fly" fx={6} fy={2} t={t + 0.7} className="mc mc-line ps-reply">
        <Check size={18} />
        <b>{a}</b>
      </Box>
    </div>
  ));
}

/* Help, printers and receipts: the stuck printer starts printing again. */
function Printer() {
  return (
    <>
      <Box x={8.4} y={9} w={13.2} h={12.4} m="print" t={2.6} d={1.8} className="ps-receipt">
        <b className="ms-title">Receipt</b>
        <span className="ms-row">
          Burger <b>950</b>
        </span>
        <span className="ms-row">
          Rice <b>290</b>
        </span>
        <span className="ms-row">
          Total <b>1,240</b>
        </span>
      </Box>
      <Box x={4.4} y={1.2} w={21.2} h={9} m="up" className="ps-printer">
        <i />
      </Box>
      <Box x={21} y={3.2} w={2.6} h={2.6} m="pop" t={2} className="mi is-good">
        <Check size={20} />
      </Box>
      <Box x={21} y={3.2} w={2.6} h={2.6} m="out" t={1.7} className="mi is-bad">
        <Close size={20} />
      </Box>
      <Box x={6.4} y={3.4} w={12.4} h={2.6} m="lit" t={2} className="ps-screen">
        Fixed
      </Box>
    </>
  );
}

/* Tutorials: a lesson plays and its steps tick off. */
function Lesson() {
  return (
    <>
      <Box x={0.8} y={1} w={28.4} h={20} m="up" className="mc">
        <Box x={1.2} y={1.2} w={13.6} h={14} className="ps-video">
          <Box x={4.4} y={4.6} w={4.8} h={4.8} m="press" t={0.6} className="mi ps-play">
            <Play size={24} />
          </Box>
        </Box>
        {["Watch", "Try it", "Done"].map((text, i) => (
          <Box key={text} x={16} y={1.2 + i * 4.8} w={11.2} h={4.2} m="lit" t={1.3 + i * 1.2} className="ps-task">
            <i className="mi is-good">
              <Check size={18} />
            </i>
            <b>{text}</b>
          </Box>
        ))}
        <Box x={1.2} y={16.8} w={26} h={1.4} className="ps-bar">
          <i data-m="grow" style={{ "--t": "1.1s", "--d": "3.4s" }} />
        </Box>
      </Box>
    </>
  );
}

/* Products: a product gets its photo, price and barcode. */
function Product({ stamp = "Ready", name = "Family pizza", price = "2,450", old, icon: Icon }) {
  return (
    <>
      <Box x={1.6} y={1} w={26.8} h={20} m="up" className="mc" />
      <Box x={3} y={2.6} w={11} h={11} m="pop" t={0.5} className="ps-photo">
        {Icon ? <Icon size={80} /> : <img src="/app/items/pizza.webp" alt="" width="104" height="104" />}
      </Box>
      <Box x={15.6} y={3} w={12} h={3} m="in" t={1.1}>
        <b className="ms-title">{name}</b>
      </Box>
      <Box x={15.6} y={6.2} w={12} h={4} m="in" t={1.6}>
        <b className="ms-big">Rs {price}</b>
        {old && <s className="ps-old">{old}</s>}
      </Box>
      <Box x={3} y={15.4} w={24} h={4} className="ps-code">
        {[3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2, 3, 1].map((w, i) => (
          <i key={i} data-m="rise" style={{ flexGrow: w, "--t": `${2.1 + i * 0.05}s` }} />
        ))}
      </Box>
      <Box x={17} y={10.6} w={10} h={3.8} m="stamp" t={3.6} className="ms-stamp">
        <b>{stamp}</b>
      </Box>
    </>
  );
}

/* Batches: the box that expires first leaves first. */
function Batches() {
  return (
    <>
      <Box x={0.8} y={17.6} w={28.4} h={1.6} className="ps-shelf" />
      {[
        ["Jan", "#ff8a3d", 0],
        ["Mar", "#ffd640", 1],
        ["Aug", "#1ec98b", 2],
      ].map(([month, color, i]) => (
        <Box key={month} x={20.6 - i * 9.4} y={i ? 9.4 : 7.4} w={8.4} h={8.2} m="up" t={0.2 + i * 0.3} className="mc mc-mid" style={{ background: color }}>
          Expires
          <b className="ms-num">{month}</b>
        </Box>
      ))}
      <Box x={19} y={1} w={10.4} h={4} m="pop" t={1.9} className="ms-pill ps-first">
        Sell first
      </Box>
      <Lines color="#150e33" paths={[["M24.5 5.4V6.8", 2.3]]} />
    </>
  );
}

/* Reports: the month's bars grow and the line goes up. */
function Report() {
  const bars = [6, 8.4, 7.2, 10, 12.4];
  return (
    <>
      <Box x={0.8} y={0.8} w={28.4} h={20.4} m="up" className="mc" />
      <Box x={2.6} y={2.2} w={20} h={3}>
        <b className="ms-title">Profit this month</b>
      </Box>
      {bars.map((h, i) => (
        <Box key={h} x={2.6 + i * 5.1} y={19.4 - h} w={4.2} h={h} m="rise" t={0.6 + i * 0.3} className="ms-col" style={{ background: i === 4 ? "#ffd640" : "#d3f8e8" }} />
      ))}
      <Lines color="#04805a" paths={[["M4.7 11.5L9.8 9.6L14.9 10.4L20 7.8L25.1 5.2", 2.2]]} />
    </>
  );
}

/* API: a question goes out, an answer comes back. */
function Api() {
  return (
    <>
      <Box x={0.6} y={2} w={18.4} h={18} m="up" className="ps-window">
        <T m="in" t={0.6}>
          <em>GET</em> /products
        </T>
        <T m="lit" t={2.4}>
          200 OK
        </T>
        <T m="in" t={2.7}>
          &quot;Ceylon Tea&quot;
        </T>
        <T m="in" t={3}>
          &quot;stock&quot;: 48
        </T>
      </Box>
      <Lines color="#ffd640" paths={[["M19.4 7.5H21", 1.1], ["M21 13.5H19.4", 2]]} />
      <Logo x={21.4} y={6.6} t={0.3} />
    </>
  );
}

/* Webhooks: one event rings every bell. */
function Hook() {
  const targets = [
    ["Your site", Globe],
    ["Your app", Bolt],
    ["Your team", Users],
  ];
  return (
    <>
      <Lines paths={targets.map((_, i) => [`M12.5 11C16 11 14.5 ${3.8 + i * 7.2} 18 ${3.8 + i * 7.2}`, 1.4 + i * 0.4])} />
      <Logo x={4.4} y={7} />
      <Box x={0.6} y={0.8} w={13} h={4} m="pop" t={0.7} className="ms-pill ps-first">
        New order!
      </Box>
      {targets.map(([name, Icon], i) => (
        <Box key={name} x={18} y={1.7 + i * 7.2} w={11.4} h={4.2} m="fly" fx={-5} fy={0} t={1.7 + i * 0.4} className="mc mc-line">
          <Row icon={Icon}>{name}</Row>
        </Box>
      ))}
    </>
  );
}

/* Apps: they click into place around CoDesk. */
function Apps() {
  return (
    <>
      {[
        ["Shopify", Cart, 0.6, 1.2, -8, "#04805a"],
        ["Daraz", Store, 20.2, 1.2, 8, "#d9480f"],
        ["WooCommerce", Globe, 0.6, 12, -8, "#6a2ff0"],
        ["WhatsApp", Phone, 20.2, 12, 8, "#d6246e"],
      ].map(([name, Icon, x, y, fx, color], i) => (
        <Box key={name} x={x} y={y} w={9.2} h={8.8} m="fly" fx={fx} fy={0} t={0.6 + i * 0.5} className="mc mc-mid">
          <i className="mi" style={{ background: color }}>
            <Icon size={18} />
          </i>
          <b>{name}</b>
        </Box>
      ))}
      <Lines paths={[["M10 5.6H12", 1], ["M20 5.6H18", 1.5], ["M10 16.4H12", 2], ["M20 16.4H18", 2.5]]} />
      <Box x={10.8} y={6.8} w={8.4} h={8.4} m="pop" className="mc mc-mid">
        <img src="/codesk-logo.webp" alt="" width="128" height="81" style={{ width: "66%", height: "auto" }} />
      </Box>
    </>
  );
}

/* Migration: grey old sheets become clean CoDesk cards. */
function Move() {
  return (
    <>
      <Box x={0.6} y={2} w={10} h={18} m="up" className="ps-sheet">
        <b>Old Excel</b>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
      </Box>
      <Lines color="#150e33" paths={[["M11.2 11H14", 0.8], ["M13 9.8L14.2 11L13 12.2", 1]]} />
      <Box x={15} y={1} w={14.4} h={20} m="up" t={0.2} className="mc mc-pad">
        <b className="ms-title">CoDesk</b>
      </Box>
      {[
        ["Products", Warehouse],
        ["Customers", Users],
        ["Balances", Chart],
      ].map(([name, Icon], i) => (
        <Box key={name} x={16} y={4.6 + i * 5.2} w={12.4} h={4.4} m="fly" fx={-14} fy={2 - i * 2} t={1.2 + i * 0.7} d={0.9} className="mc-line ps-moved">
          <Row icon={Icon}>{name}</Row>
          <Tick x={10.8} y={-0.7} t={2.1 + i * 0.7} />
        </Box>
      ))}
    </>
  );
}

/* Status: tell us, and a person answers. */
function Call() {
  return (
    <>
      <Box x={2} y={0.8} w={11.4} h={20.4} m="up" className="ps-phone">
        <Face shirt="#04805a" />
        <b className="ms-title">CoDesk</b>
        <T m="press" t={0.8} className="mi is-good">
          <Phone size={22} />
        </T>
      </Box>
      <Lines paths={[["M14.6 8C15.8 10 15.8 12 14.6 14", 1.3], ["M16.2 6C18 9.5 18 12.5 16.2 16", 1.6]]} />
      <Box x={18.6} y={3} w={10.8} h={5} m="pop" t={2.1} className="mc mc-line">
        <Row icon={Phone}>Call</Row>
      </Box>
      <Box x={18.6} y={13.6} w={10.8} h={5} m="pop" t={2.6} className="mc mc-line">
        <Row icon={Mail}>Email</Row>
      </Box>
    </>
  );
}

/* 404: an empty shelf and a cart going past. */
function Aisle() {
  return (
    <>
      <Box x={2} y={0.8} w={26} h={16.6} m="up" className="ps-rack">
        <i />
        <i />
        <i />
      </Box>
      <Box x={9.6} y={1.4} w={11} h={4.2} m="stamp" t={0.9} className="ms-stamp ps-404">
        <b>404</b>
      </Box>
      <Box x={11} y={11} w={9.6} h={10} m="fly" fx={-22} fy={0} t={1.4} d={1.8}>
        <svg viewBox="0 0 48 50">
          <path d="M2 8h7l6 24h24l6-18H12" fill="#ffd640" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="19" cy="42" r="4.5" fill="#fff" />
          <circle cx="35" cy="42" r="4.5" fill="#fff" />
        </svg>
      </Box>
    </>
  );
}

const suite = (name) => {
  const Scene = SUITE_SCENES[name];
  return function SuiteScene() {
    return (
      <div className="suites-scene ps-suite">
        <Scene />
      </div>
    );
  };
};

export const PAGE_SCENES = {
  ...MODULE_SCENES,
  plant: Plant,
  plans: Plans,
  team: Team,
  sign: Sign,
  guard: Guard,
  answers: Answers,
  printer: Printer,
  lesson: Lesson,
  product: Product,
  newprice: () => <Product stamp="Updated" old="2,200" />,
  offer: () => <Product stamp="Sale" price="1,960" old="2,450" />,
  warranty: () => <Product stamp="1 year" name="New phone" price="84,900" icon={Phone} />,
  batches: Batches,
  report: Report,
  api: Api,
  hook: Hook,
  apps: Apps,
  move: Move,
  call: Call,
  aisle: Aisle,
  shop: suite("sales"),
  restaurant: suite("restaurant"),
  stock: suite("inventory"),
  buying: suite("purchase"),
  factory: suite("manufacturing"),
};
