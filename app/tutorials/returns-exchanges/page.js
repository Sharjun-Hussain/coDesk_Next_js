import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Returns, exchanges & exchange slips",
  description:
    "Handle goods coming back in CoDesk: sales returns that restore stock and reverse revenue, the exchange slip workflow with its policy window, what the exchange counter enforces, and how loyalty points and promotions unwind on a return.",
  alternates: { canonical: "/tutorials/returns-exchanges" },
};

const sections = [
  {
    id: "model",
    title: "Three related but different things",
    body: [
      "A return, an exchange and a refund all start with the same question — 'the customer brought it back' — but they end differently:",
    ],
    table: {
      head: ["Flow", "What happens", "Money movement"],
      rows: [
        ["Sales return", "Goods come back, stock returns, revenue reverses", "Money goes back to the customer (or the original tender reverses)"],
        ["Exchange", "Goods come back AND leave again — new item out, old item in", "Usually net-zero; price difference settles as a tender"],
        ["Exchange slip", "The credit document issued when goods come back for later use", "Holds value until redeemed against a new sale"],
      ],
    },
    list: [
      "Returns are permissioned: sale_return:view / sale_return:create (sale:view/create work too).",
      "Exchange slips are their own document: exchange_slip:view reads policy, lookup and list.",
      "The exchange-slip tender at checkout redeems that held value — see Payments & tenders.",
    ],
    note: "The policy window is read live from settings every time — the return screen enforces your current rules, so tightening validity applies to slips already issued (check before you change it).",
  },
  {
    id: "return",
    title: "Step 1 · Process a sales return",
    body: ["Sidebar → Sales → Returns. The original sale is the anchor — never a fresh sale."],
    steps: [
      {
        title: "Find the original sale",
        detail:
          "Look up by invoice number, date or customer. The return references it, so quantities, prices and tax come from the source — not from memory.",
      },
      {
        title: "Pick what's coming back",
        detail:
          "Return the actual lines (full or partial). Returned quantities restore stock at the branch — batch-tracked products return to their batch.",
      },
      {
        title: "Choose the settlement",
        detail:
          "Refund to the customer, hold as exchange credit, or offset against a new purchase the same visit. Whatever you pick, the accounting reversal follows the same path.",
      },
      {
        title: "Let the unwinds run",
        detail:
          "Revenue reverses, COGS reverses (stock is back), and if the sale earned loyalty points, those points come off the customer automatically.",
      },
    ],
    note: "Returns restore the exact quantities to the right branch — a return processed at the wrong branch puts stock where it isn't. Return at the branch that sold it.",
  },
  {
    id: "exchange",
    title: "Step 2 · Exchanges with a slip",
    body: [
      "When the customer isn't taking their money but taking different goods, the exchange slip is the glue:",
    ],
    steps: [
      {
        title: "Issue the slip on return",
        detail:
          "The goods come back and the counter issues an exchange slip for the value — a document number the customer walks out with.",
      },
      {
        title: "Redeem within the policy window",
        detail:
          "The lookup validates the slip when they return: issued, not expired, not already redeemed. The exchange counter enforces your validity rules live.",
      },
      {
        title: "Settle the difference",
        detail:
          "Cheaper new item → the slip covers it (or change given per policy). Pricier → the difference is tendered like any sale, with the exchange-slip tender covering the credited part.",
      },
    ],
    list: [
      "The exchange slip appears as a tender option at checkout whenever exchanges are enabled — a returns feature, not a premium payment type.",
      "Slips are tracked: issued, redeemed, expired — visible from the slip list.",
      "A redeemed or expired slip fails lookup cleanly; the cashier can't force it through.",
    ],
  },
  {
    id: "counter",
    title: "Step 3 · Configure the exchange counter",
    body: [
      "Settings → POS → Exchange Counter. Every rule the return screen enforces lives here:",
    ],
    table: {
      head: ["Setting", "Decides"],
      rows: [
        ["Exchanges enabled", "Whether the slip tender and exchange flow exist at all"],
        ["Validity window", "How many days a slip stays redeemable"],
        ["Return window", "How long after sale a return is accepted"],
        ["Settlement options", "Whether refunds to original tender, credit slips, or both are offered"],
      ],
    },
    note: "Deliberately available on every plan — exchanges are a returns workflow, not a premium feature. Every shop tunes its own rules.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "Can I return something from last month?",
        a: "If it's inside your configured return window, yes. Outside it, the screen refuses — the window is a business rule you set, not a system limit.",
      },
      {
        q: "The customer lost the exchange slip.",
        a: "Look up by customer and date in the slip list — a supervisor with rights can identify the unredeemed slip and reissue per your policy. Slips are tracked, so nothing is truly lost.",
      },
      {
        q: "Do loyalty points get restored on return?",
        a: "Yes — automatically. The points that sale earned come off the customer when it's returned, so nobody farms points and returns the goods.",
      },
      {
        q: "Does the returned stock keep its batch and expiry?",
        a: "Yes — it returns to the batch it sold from, with its original expiry intact.",
      },
      {
        q: "Which report shows return activity?",
        a: "Reports → Sales → Returns: every return with reason, value and date. Read it weekly — a spike at one counter is either training or theft.",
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
        detail: "The counter loop these returns attach to.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial B5",
        title: "Promotions & loyalty",
        detail: "How points and discounts unwind on a return.",
        href: "/tutorials/promotions",
      },
      {
        tag: "Tutorial B3",
        title: "Payments & tenders",
        detail: "The exchange-slip tender at checkout.",
        href: "/tutorials/payments-offline",
      },
      {
        tag: "Tutorial 04",
        title: "Inventory control",
        detail: "Where restored stock lands — batches and all.",
        href: "/tutorials/inventory",
      },
    ],
  },
];

export default function ReturnsExchangesTutorial() {
  return (
    <TutorialPage
      slug="returns-exchanges"
      name="Returns & exchanges"
      eyebrow="Tutorials · B7 · Sales & POS"
      title="Returns, exchanges & exchange slips"
      metaLabel="Return → restore → reverse · Slip → redeem within policy"
      intro="The counter when goods come back: sales returns that restore stock and reverse revenue (with loyalty points handed back automatically), exchange slips that hold credit within your policy window, the exchange counter settings that enforce it all, and settlement options from refund to offset."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: Promotions & loyalty", href: "/tutorials/promotions" },
      ]}
      sections={sections}
      contactTitle="Tightening your returns policy?"
      contactBody={
        <>
          We configure return windows, exchange validity and settlement options
          during onboarding — email{" "}
          <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
