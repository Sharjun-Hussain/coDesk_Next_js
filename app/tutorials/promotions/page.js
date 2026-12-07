import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Promotions, coupons & loyalty",
  description:
    "Discount with intent in CoDesk: the seven promotion types, targeting scopes and schedules, coupons with usage limits, and the loyalty points program — earn, redeem, VIP tiers and how returns hand points back.",
  alternates: { canonical: "/tutorials/promotions" },
};

const sections = [
  {
    id: "model",
    title: "Three separate levers",
    body: [
      "CoDesk keeps three things apart on purpose — mixing them up is the classic promo misconfiguration:",
    ],
    table: {
      head: ["Lever", "Trigger", "Who controls it"],
      rows: [
        ["Promotion", "Applies automatically when its conditions match a cart", "Marketing, once per campaign"],
        ["Coupon", "A code the customer (or cashier) types — gates a promotion", "Marketing, per campaign"],
        ["Loyalty points", "Earns on sales, spends as value — a program, not a campaign", "Always on (once enabled), no campaign"],
      ],
    },
    list: [
      "Promotions live at Sidebar → Promotions.",
      "Loyalty is an organization switch — enable it once and every customer starts earning.",
      "Both respect permissions: promotion:view/create/edit/delete; loyalty roles appear only when the program is enabled.",
    ],
  },
  {
    id: "types",
    title: "The seven promotion types",
    body: ["Every promotion is one of seven types — pick by what the offer actually is:"],
    table: {
      head: ["Type", "The offer", "Example"],
      rows: [
        ["percent", "Percentage off matching lines/cart", "10% off all Beverages"],
        ["amount", "Fixed currency amount off", "500 off orders over 5,000"],
        ["fixed_pack", "A fixed price for a set quantity", "3 for 999"],
        ["buy_x_get_y", "Buy N, get M with a discount on the free units", "Buy 2 get 1 at 50% off"],
        ["bundle", "Specific items at a bundle price", "Phone + case + charger for 49,900"],
        ["price_override", "A specific price on matching items", "Weekend price: 1,490 on selected SKUs"],
        ["tiered", "Discount that grows with the cart", "5% over 10k, 10% over 25k"],
      ],
    },
    note: "Every type validates its own parameters at save — an invalid buy_x_get_y (missing quantities) is rejected with the exact rule named, not silently ignored at the till.",
  },
  {
    id: "targeting",
    title: "Step 1 · Target & schedule",
    body: ["A promotion without targeting is a discount on everything. Three dials:"],
    table: {
      head: ["Dial", "Options", "Answers"],
      rows: [
        ["Scope", "Specific products / variants / categories", "Applies to WHAT exactly"],
        ["Schedule", "Start & end date, days of week, time window", "WHEN it's live (happy hours = time window)"],
        ["Conditions", "Minimum cart amount, customer scope, channels", "WHOSE cart, on WHICH channel (POS, B2B, e-commerce)"],
      ],
    },
    list: [
      "Channels matter: a promo for the online store shouldn't bleed into counter sales — set the channel.",
      "Customer scope limits to a segment (members, wholesalers) instead of everyone.",
      "Overlapping promotions resolve by the engine's matching order — keep live campaigns non-overlapping unless you've checked the report after go-live.",
    ],
  },
  {
    id: "coupons",
    title: "Step 2 · Coupons with limits",
    body: [
      "Enable requires_coupon on a promotion, then issue codes. A coupon carries its own life: validity window, total usage limit and per-customer limit.",
    ],
    steps: [
      {
        title: "Create the code",
        detail:
          "Codes are stored uppercase and matched exactly — what you type is what customers must type (minus case). Avoid look-alike characters in shared codes.",
      },
      {
        title: "Set the guards",
        detail:
          "usage_limit_total stops a viral code; usage_limit_per_customer stops one friend redeeming ten times; valid_from/valid_to bracket the campaign.",
      },
      {
        title: "Watch the count",
        detail:
          "Every redemption bumps used_count and writes an audit record — the promotion's report shows redemptions, discount given and where it applied.",
      },
    ],
    note: "An exhausted or expired coupon fails cleanly at checkout — the cart simply loses that discount. Cashiers should never force a number around it.",
  },
  {
    id: "loyalty",
    title: "Step 3 · Loyalty points",
    body: [
      "Loyalty is org-wide: enable it and customers earn points on sales (recorded on the sale as earned points), which sit on the customer's loyalty_points balance until spent.",
    ],
    table:      {
      head: ["Concept", "How it works"],
      rows: [
        ["Earning", "Points accrue per qualifying sale onto the customer's balance"],
        ["VIP threshold", "1,000+ points marks a VIP customer — visible in customer lists and reports"],
        ["Spending", "Points redeemed against a sale reduce what the customer pays"],
        ["Returns", "A return restores the points that sale earned — the program stays honest"],
        ["Reporting", "Reports → Customer → Loyalty: balances ranked, active members, totals"],
      ],
    },
    list: [
      "Attach a customer at the till — anonymous sales can't earn points.",
      "Loyalty roles and features stay hidden while the program is off, so nothing confuses staff before you launch.",
      "Returns deduct and restore automatically; you never hand-adjust balances.",
    ],
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Two promotions matched — which applied?",
        a: "Keep live promotions from overlapping targets or periods. After launching a new one, run the promotion's report on a test cart to confirm what actually applied before the crowd arrives.",
      },
      {
        q: "The coupon says invalid but it's not expired.",
        a: "Check the three silent killers: total usage limit reached, per-customer limit reached for that customer, or the code's case/characters don't match exactly.",
      },
      {
        q: "Can a promotion apply to only one line of the cart?",
        a: "Yes — scope it to specific products/variants/categories; only matching lines discount.",
      },
      {
        q: "Should I enable loyalty for a low-margin shop?",
        a: "Loyalty is value you give back on future sales — model the earn rate against your margins first. It's a program you commit to, not a switch you flip casually.",
      },
      {
        q: "Who can create promotions?",
        a: "promotion:create (and edit/delete to maintain). Cashiers with only sale rights can apply coupons at the till but can't create campaigns.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail: "Where promotions and coupons actually fire.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial B7",
        title: "Returns, exchanges & slips",
        detail: "What happens to points and discounts on a return.",
        href: "/tutorials/returns-exchanges",
      },
      {
        tag: "Tutorial B3",
        title: "Payments & tenders",
        detail: "How discounted totals get tendered.",
        href: "/tutorials/payments-offline",
      },
      {
        tag: "Tutorial G1",
        title: "CRM",
        detail: "Customer segments to scope promotions against.",
        href: "/tutorials/crm",
      },
    ],
  },
];

export default function PromotionsTutorial() {
  return (
    <TutorialPage
      slug="promotions"
      name="Promotions & loyalty"
      eyebrow="Tutorials · B5 · Sales & POS"
      title="Promotions, coupons & loyalty"
      metaLabel="Seven promo types · Coupons with guards · Points that return honestly"
      intro="Discount with intent: the seven promotion types (percent, amount, fixed pack, buy-X-get-Y, bundle, price override, tiered), targeting by scope/schedule/channel, coupons with usage and per-customer limits, and the loyalty program — earn, VIP at 1,000 points, redeem, and automatic restoration on returns."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: B2B sales lineage", href: "/tutorials/b2b-sales" },
      ]}
      sections={sections}
      contactTitle="Planning a launch campaign?"
      contactBody={
        <>
          We configure promotions, coupons and loyalty during onboarding —
          email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
