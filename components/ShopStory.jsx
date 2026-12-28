/*
 * What happens at the open shop on the industry street. Drawn on the same
 * 160 x 150 plot as ShopArt, with the truck parked just below it. Every shop
 * has four moments, one for each step written under the street.
 */
const STEPS = [1.2, 2.9, 4.6, 6.3];
const TRUCK = [78, 168];

/* `k` is the movement (see .so-* in scenes.css), `t` when it starts. */
function Move({ k, t, style, children }) {
  return (
    <g className={`so so-${k}`} style={{ "--t": `${t}s`, ...style }}>
      {children}
    </g>
  );
}

/* A box that travels between the truck and a place on the plot. */
function Parcel({ k, t, x, y, size = 20, fill = "#f0b56d", tape = "#c98a45" }) {
  const style = { "--x": `${TRUCK[0] - x}px`, "--y": `${TRUCK[1] - y}px` };
  return (
    <Move k={k} t={t} style={style}>
      <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx="2" fill={fill} />
      <rect x={x - 2.5} y={y - size / 2} width="5" height={size} fill={tape} />
    </Move>
  );
}

function Pill({ t, x = 80, y = 60, w = 74, fill = "#fff", color = "#150e33", children }) {
  return (
    <Move k="pop" t={t}>
      <rect x={x - w / 2} y={y - 12} width={w} height="24" rx="12" fill={fill} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={color}>
        {children}
      </text>
    </Move>
  );
}

function Tick({ t, x, y }) {
  return (
    <Move k="pop" t={t}>
      <circle cx={x} cy={y} r="11" fill="#04805a" />
      <path d={`M${x - 5} ${y}l4 4 7-8`} fill="none" stroke="#fff" strokeWidth="3" />
    </Move>
  );
}

/* Someone walks to the door, goes in, and comes out with a bag. */
function Customer({ t, out = t + 0.7, door, shirt = "#ffd640", bag: carries = true }) {
  const person = (bag) => (
    <g className="so-steps">
      <path fill="#150e33" d={`M${door - 6} 130h5v20h-5zM${door + 1} 130h5v20h-5z`} />
      <rect x={door - 9} y="108" width="18" height="26" rx="6" fill={shirt} />
      <circle cx={door} cy="99" r="8" fill="#c98a5b" />
      <path fill="#2a1a12" d={`M${door - 8} 98a8 8 0 0 1 16 0z`} />
      {bag && <path fill="#fff" d={`M${door + 8} 126h13v15h-13z`} />}
    </g>
  );
  return (
    <>
      <Move k="enter" t={t - 1}>
        {person(false)}
      </Move>
      <Move k="leave" t={out}>
        {person(carries)}
      </Move>
    </>
  );
}

function Paper({ t, x, y }) {
  return (
    <Move k="pop" t={t}>
      <rect x={x - 17} y={y - 22} width="34" height="44" rx="3" fill="#fff" />
      <path
        d={`M${x - 11} ${y - 12}h22M${x - 11} ${y - 3}h22M${x - 11} ${y + 6}h13`}
        stroke="#a99bdb"
        strokeWidth="4"
      />
    </Move>
  );
}

const GEAR = "M-3-16h6v5l5 2 4-4 4 4-4 4 2 5h5v6h-5l-2 5 4 4-4 4-4-4-5 2v5h-6v-5l-5-2-4 4-4-4 4-4-2-5h-5v-6h5l2-5-4-4 4-4 4 4 5-2z";

const Goods = ({ t, x, y, fill, k = "pop" }) => (
  <Move k={k} t={t}>
    <rect x={x - 5} y={y - 14} width="10" height="14" rx="2" fill={fill} />
    <rect x={x - 3} y={y - 18} width="6" height="4" fill="#150e33" />
  </Move>
);

const Shirt = ({ t, x, y, fill, k = "pop" }) => (
  <Move k={k} t={t}>
    <path
      fill={fill}
      d={`M${x - 6} ${y - 14}l-7 5 4 7 3-2v18h12V${y - 4}l3 2 4-7-7-5q-6 5-12 0z`}
    />
  </Move>
);

const Bun = ({ t, x, y, k = "pop" }) => (
  <Move k={k} t={t}>
    <path fill="#c46a1c" d={`M${x - 10} ${y}c-2-18 22-18 20 0z`} />
    <path stroke="#ffe3bd" strokeWidth="2" d={`M${x - 4} ${y - 10}l2 5M${x + 3} ${y - 10}l2 5`} />
  </Move>
);

const Phone = ({ t, x, y, k = "pop" }) => (
  <Move k={k} t={t}>
    <rect x={x - 8} y={y - 30} width="16" height="30" rx="3" fill="#150e33" />
    <rect x={x - 6} y={y - 27} width="12" height="22" fill="#7df5c8" />
  </Move>
);

const Tyre = ({ t, x, y, k = "pop" }) => (
  <Move k={k} t={t}>
    <circle cx={x} cy={y - 11} r="11" fill="#150e33" />
    <circle cx={x} cy={y - 11} r="5" fill="#cfd6ea" />
  </Move>
);

const [ONE, TWO, THREE, FOUR] = STEPS;

const STORIES = {
  /* A guest sits down, the kitchen cooks, the plate arrives, the bill. */
  restaurant: (
    <>
      <Customer t={ONE} out={FOUR + 0.4} door={119} bag={false} />
      <Pill t={ONE + 0.3} x={57} y={76} w={62} fill="#150e33" color="#fff">
        Table 4
      </Pill>
      <Move k="hot" t={TWO}>
        <path fill="#ffb020" d="M40 110c-10-12 4-16 2-24 10 6 14 16 6 24z" />
        <path fill="#e8502a" d="M58 110c-10-12 4-16 2-24 10 6 14 16 6 24z" />
      </Move>
      <Move k="pop" t={THREE}>
        <ellipse cx="57" cy="106" rx="27" ry="6" fill="#fff" stroke="#cfc6e8" />
        <path fill="#04805a" d="M38 104c4-12 14-12 18-2z" />
        <path fill="#c46a1c" d="M50 104c2-18 24-18 26 0z" />
      </Move>
      <Pill t={FOUR} x={125} y={62} w={72}>
        Rs 3,850
      </Pill>
    </>
  ),
  /* Bulk stock in, cut to length, the bill, long pipes on the truck. */
  hardware: (
    <>
      <Parcel k="store" t={ONE} x={114} y={136} />
      <Parcel k="store" t={ONE + 0.35} x={114} y={136} />
      <Move k="pop" t={TWO}>
        <path fill="#8b93a8" d="M26 72h48v7H26z" />
        <path fill="#c46a1c" d="M26 84h36v6H26z" />
      </Move>
      <Move k="pop" t={TWO + 0.4}>
        <path fill="#fff" d="M26 94h48v9H26z" />
        <path stroke="#e0245e" strokeWidth="2" d="M32 94v5M40 94v7M48 94v5M56 94v7M64 94v5" />
      </Move>
      <Customer t={THREE} door={114} shirt="#ff7a1a" bag={false} />
      <Pill t={THREE + 0.3} x={110} y={60} w={76}>
        Rs 8,600
      </Pill>
      <Parcel k="load" t={FOUR} x={114} y={138} size={24} />
      <Tick t={FOUR + 0.7} x={30} y={64} />
    </>
  ),
  /* New styles, shirts in the window, a sale, one swapped for another. */
  clothing: (
    <>
      <Parcel k="store" t={ONE} x={121} y={136} />
      <Parcel k="store" t={ONE + 0.35} x={121} y={136} />
      <Shirt t={TWO} x={40} y={98} fill="#e0245e" />
      <Shirt t={TWO + 0.2} x={62} y={98} fill="#04805a" k="expire" />
      <Shirt t={TWO + 0.4} x={83} y={98} fill="#1772d8" />
      <Customer t={THREE} door={121} shirt="#7df5c8" />
      <Pill t={THREE + 0.3} x={112} y={66} w={76}>
        Rs 2,950
      </Pill>
      <Shirt t={FOUR + 0.6} x={62} y={98} fill="#ff7a1a" />
    </>
  ),
  /* The recipe, warm buns, a sale, the last one counted out. */
  bakery: (
    <>
      <Paper t={ONE} x={42} y={92} />
      <Bun t={TWO} x={50} y={110} />
      <Bun t={TWO + 0.2} x={66} y={110} k="expire" />
      <Bun t={TWO + 0.4} x={81} y={110} />
      <Customer t={THREE} door={120} shirt="#e0245e" />
      <Pill t={THREE + 0.3} x={112} y={66} w={62}>
        Rs 480
      </Pill>
      <Tick t={FOUR + 0.5} x={72} y={82} />
    </>
  ),
  /* Phones in, each with its number, a sale, the warranty. */
  electronics: (
    <>
      <Parcel k="store" t={ONE} x={120} y={136} />
      <Parcel k="store" t={ONE + 0.35} x={120} y={136} />
      <Phone t={TWO} x={39} y={106} />
      <Phone t={TWO + 0.2} x={60} y={106} />
      <Phone t={TWO + 0.4} x={81} y={106} />
      <Customer t={THREE} door={120} />
      <Pill t={THREE + 0.3} x={104} y={58} w={84}>
        Rs 84,900
      </Pill>
      <Tick t={FOUR} x={60} y={91} />
    </>
  ),
  /* Parts in, tyres on the rack, a sale, the gap filled again. */
  parts: (
    <>
      <Parcel k="store" t={ONE} x={113} y={136} />
      <Parcel k="store" t={ONE + 0.35} x={113} y={136} />
      <Tyre t={TWO} x={31} y={104} />
      <Tyre t={TWO + 0.2} x={58} y={104} k="expire" />
      <Customer t={THREE} door={113} shirt="#1fa37b" />
      <Pill t={THREE + 0.3} x={110} y={62} w={76}>
        Rs 6,200
      </Pill>
      <Tyre t={FOUR + 0.6} x={58} y={104} />
    </>
  ),
  /* The quote, the order, the sofa drives off, the money. */
  furniture: (
    <>
      <Paper t={ONE} x={42} y={86} />
      <Tick t={TWO - 0.4} x={58} y={104} />
      <Move k="load" t={TWO} style={{ "--x": "18px", "--y": "50px" }}>
        <path fill="#17a2b8" d="M34 100h52v14H34z" />
        <path fill="#0e7383" d="M28 106h10v20H28zM82 106h10v20H82zM38 114h44v10H38z" />
      </Move>
      <Pill t={FOUR} x={110} y={74} w={88} fill="#ffd640">
        Rs 68,000
      </Pill>
    </>
  ),
  /* Delivery, medicine on the shelf, a customer, the old one taken off. */
  pharmacy: (
    <>
      <Parcel k="store" t={ONE} x={107} y={136} />
      <Parcel k="store" t={ONE + 0.35} x={107} y={136} />
      <Goods t={TWO} x={41} y={106} fill="#6a2ff0" />
      <Goods t={TWO + 0.2} x={53} y={106} fill="#e0245e" k="expire" />
      <Goods t={TWO + 0.4} x={65} y={106} fill="#1772d8" />
      <Customer t={THREE} door={107} />
      <Pill t={THREE + 0.3} x={104} y={75} w={64}>
        Rs 950
      </Pill>
      <Tick t={FOUR + 0.5} x={53} y={77} />
    </>
  ),
  /* The recipe, the machines, the check, the truck. */
  manufacturing: (
    <>
      <Paper t={ONE} x={37} y={122} />
      <Move k="pop" t={TWO}>
        <g transform="translate(66 74)">
          <path className="so-gear" fill="#ffd640" fillRule="evenodd" d={GEAR} />
          <circle r="5" fill="#4c5bd4" />
        </g>
      </Move>
      <Move k="pop" t={TWO + 0.2}>
        <g transform="translate(95 84) scale(0.8)">
          <path className="so-gear is-back" fill="#fff" d={GEAR} />
          <circle r="5" fill="#4c5bd4" />
        </g>
      </Move>
      <Parcel k="ship" t={THREE - 0.4} x={80} y={137} size={26} />
      <Tick t={THREE + 0.3} x={118} y={128} />
    </>
  ),
  /* An order comes in, the van is loaded, drives out, and brings the money. */
  distribution: (
    <>
      <Pill t={ONE} y={66} w={86}>
        New order
      </Pill>
      <Parcel k="load" t={TWO - 0.3} x={47} y={138} size={22} />
      <Parcel k="load" t={TWO} x={104} y={138} />
      <Parcel k="load" t={TWO + 0.3} x={122} y={138} />
      <Pill t={FOUR} y={96} w={92} fill="#ffd640">
        Rs 18,400
      </Pill>
    </>
  ),
  /* Delivery, shelf filled, a sale empties one place, it is filled again. */
  grocery: (
    <>
      <Parcel k="store" t={ONE} x={117} y={136} />
      <Parcel k="store" t={ONE + 0.35} x={117} y={136} />
      <Goods t={TWO} x={33} y={126} fill="#6a2ff0" />
      <Goods t={TWO + 0.15} x={47} y={126} fill="#04805a" />
      <Goods t={TWO + 0.3} x={61} y={126} fill="#e0245e" k="expire" />
      <Goods t={TWO + 0.45} x={74} y={126} fill="#1772d8" />
      <Customer t={THREE} door={117} />
      <Pill t={THREE + 0.3} x={112} y={92} w={72}>
        Rs 1,240
      </Pill>
      <Goods t={FOUR + 0.5} x={61} y={126} fill="#e0245e" />
    </>
  ),
  /* The quote, the credit check, the goods, the money. */
  wholesale: (
    <>
      <Paper t={ONE} x={36} y={72} />
      <Tick t={TWO} x={52} y={90} />
      <Parcel k="load" t={THREE - 0.3} x={67} y={116} size={22} fill="#ffd640" tape="#e0a90c" />
      <Parcel k="load" t={THREE} x={55} y={139} size={22} fill="#ffd640" tape="#e0a90c" />
      <Parcel k="load" t={THREE + 0.3} x={79} y={139} size={22} fill="#ffd640" tape="#e0a90c" />
      <Pill t={FOUR} x={108} y={76} w={62}>
        Paid
      </Pill>
    </>
  ),
};

export default function ShopStory({ id }) {
  return STORIES[id];
}
