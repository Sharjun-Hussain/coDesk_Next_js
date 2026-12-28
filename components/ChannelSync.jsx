import LiveStage from "./LiveStage";
import Logo from "./Logo";
import { Check, Mail, Store, Truck } from "./Icons";
import { Box, Lines } from "./ModuleScenes";
import { Photo } from "./samples";

const SHOPS = [
  ["Your counter"],
  ["Shopify", "https://cdn.simpleicons.org/shopify/95BF47"],
  ["WooCommerce", "https://cdn.simpleicons.org/wordpress/3858E9"],
  ["Your website", "https://cdn.simpleicons.org/lightning/8f5bff"],
];

/* Shops and apps that connect but are not part of the picture. */
const ALSO = [
  ["Daraz", "https://www.google.com/s2/favicons?domain=daraz.lk&sz=128"],
  ["WhatsApp", "https://cdn.simpleicons.org/whatsapp/25D366"],
  ["Text.lk", "https://www.google.com/s2/favicons?domain=text.lk&sz=128"],
  ["Chatwoot", "https://cdn.simpleicons.org/chatwoot/1F93FF"],
  ["Your app", "https://cdn.simpleicons.org/postman/FF6C37"],
];

/* [shop that sells one, when]. The stock rolls down 1.2s after each. */
const ORDERS = [
  [0, 0.6],
  [1, 4],
];

/* [step, when it is done] */
const DELIVERY = [
  ["Packed", 7.4],
  ["Sent", 8.6],
  ["Delivered", 9.9],
];

const left = (i) => i * 7.67;
const Mark = ({ src }) =>
  src ? <img src={src} alt="" width={64} height={64} loading="lazy" /> : <Store className="sync-store" />;

/** One sale at the counter, one online. Stock drops in every shop, the
    customer gets a message, and the order goes out. */
export default function ChannelSync() {
  return (
    <>
      <p className="sr-only">
        Sell at your counter, on Shopify, on WooCommerce or on your own website. Every sale lands in
        one order book and the stock drops in every shop. The customer gets an SMS, and you follow
        the order until it is delivered.
      </p>
      <LiveStage seconds={12.5} className="sync">
        <Lines
          color="rgba(255,255,255,.28)"
          paths={SHOPS.map((_, i) => [`M${left(i) + 3.5} 7.6C${left(i) + 3.5} 9.4 15 8.6 15 11`, 0])}
        />
        {SHOPS.map(([name, src], i) => (
          <Box key={name} x={left(i)} y={0} w={7} h={7.8} className="mc mc-mid sync-shop">
            <Mark src={src} />
            <b>{name}</b>
            <span className="sync-stock">
              <Photo id="choc" />
              <span className="sync-window">
                <span className="sync-roll">
                  <i>12</i>
                  <i>11</i>
                  <i>10</i>
                </span>
              </span>
              left
            </span>
          </Box>
        ))}

        <Box x={1.6} y={10.4} w={26.8} h={7.6} className="mc is-yellow sync-book">
          <div className="sync-title">
            <Logo markOnly />
            <b>One order book</b>
          </div>
          {ORDERS.map(([shop, t]) => (
            <div className="sync-slot" key={shop}>
              <div className="sync-order" data-m="pop" style={{ "--t": `${t + 0.95}s` }}>
                <Mark src={SHOPS[shop][1]} />
                <span>{SHOPS[shop][0]}</span>
                <span>Milk Chocolate</span>
                <b>Rs 680</b>
              </div>
            </div>
          ))}
        </Box>

        {ORDERS.map(([shop, t], i) => (
          <Box
            key={shop}
            x={12.4}
            y={13.05 + i * 1.95}
            w={5.2}
            h={2.2}
            t={t}
            fx={left(shop) + 3.5 - 15}
            fy={-8.2 - i * 1.95}
            className="mc mc-mid sync-sold"
          >
            <b>1 sold</b>
          </Box>
        ))}

        <Box x={0} y={19.6} w={14.6} h={8.4} className="sync-card">
          <b>Your customer</b>
          <div className="sync-inbox">
            <div className="sync-sms" data-m="pop" style={{ "--t": "6s" }}>
              <Mail />
              <span>
                Order INV-1042 is successful. Total: <b>Rs 680</b>
              </span>
            </div>
          </div>
        </Box>

        <Box x={15.4} y={19.6} w={14.6} h={8.4} className="sync-card">
          <b>Their order</b>
          <Truck className="sync-truck" />
          <div className="sync-steps">
            {DELIVERY.map(([step, t]) => (
              <span key={step}>
                <i>
                  <i data-m="pop" style={{ "--t": `${t}s` }}>
                    <Check size={12} />
                  </i>
                </i>
                {step}
              </span>
            ))}
          </div>
        </Box>
      </LiveStage>

      <div className="sync-also">
        <span>Also connects</span>
        <ul>
          {ALSO.map(([name, src]) => (
            <li key={name}>
              <Mark src={src} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
