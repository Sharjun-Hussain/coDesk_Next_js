import LiveStage from "./LiveStage";
import Logo from "./Logo";
import { Check } from "./Icons";
import { Box, Lines } from "./ModuleScenes";
import { Photo } from "./samples";

const SHOPS = [
  ["Shopify", "https://cdn.simpleicons.org/shopify/95BF47"],
  ["WooCommerce", "https://cdn.simpleicons.org/wordpress/3858E9"],
  ["Daraz", "https://www.google.com/s2/favicons?domain=daraz.lk&sz=128"],
  ["Custom Store", "https://cdn.simpleicons.org/lightning/8f5bff"],
];

const MESSAGES = [
  ["WhatsApp", "https://cdn.simpleicons.org/whatsapp/25D366"],
  ["Text.lk", "https://www.google.com/s2/favicons?domain=text.lk&sz=128"],
  ["Chatwoot", "https://cdn.simpleicons.org/chatwoot/1F93FF"],
  ["Your app", "https://cdn.simpleicons.org/postman/FF6C37"],
];

/* [shop that sells one, when]. The stock rolls down 1.2s after each. */
const ORDERS = [
  [0, 1],
  [2, 3],
  [1, 5],
];

const left = (i) => i * 7.67;
const Mark = ({ src }) => <img src={src} alt="" width={64} height={64} loading="lazy" />;

/** One product, sold in four shops: every order lands in one book, and the
    stock goes down in all of them together. */
export default function ChannelSync() {
  return (
    <>
      <p className="sr-only">
        CoDesk connects to {SHOPS.map(([name]) => name).join(", ")}, WhatsApp, Text.lk, Chatwoot, and
        your own apps through an API and webhooks. Every order lands in one order book, and the stock
        changes in every shop together.
      </p>
      <LiveStage seconds={9} className="sync">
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
                  <i>9</i>
                </span>
              </span>
              left
            </span>
          </Box>
        ))}

        <Box x={1.6} y={10.4} w={26.8} h={9.7} className="mc is-yellow sync-book">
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

        {MESSAGES.map(([name, src], i) => (
          <Box key={name} x={left(i)} y={21.4} w={7} h={4.6} className="sync-chip">
            <Mark src={src} />
            <b>{name}</b>
            {ORDERS[i] && (
              <i className="sync-tick" data-m="pop" style={{ "--t": `${ORDERS[i][1] + 1.5}s` }}>
                <Check size={12} />
              </i>
            )}
          </Box>
        ))}
      </LiveStage>
    </>
  );
}
