import ProductPage from "@/components/ProductPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "CRM — CoDesk Core",
  description:
    "CoDesk CRM: capture leads from every channel, work a pipeline board with stages, values and owners, quote from the deal, automate follow-ups, and push lead, deal and quotation events to your systems with signed outbound webhooks.",
  alternates: { canonical: "/core/crm" },
};

const sections = [
  {
    id: "overview",
    index: "01",
    title: "One customer, every conversation",
    body: [
      "The CRM sits on the same customer records your POS and ledgers use. A lead becomes a contact, a contact becomes a deal, a deal becomes a quotation — and when it wins, the sale it produces already knows the customer, prices and history. Nothing is re-keyed between marketing, sales and the counter.",
    ],
    grid: [
      {
        icon: "spark",
        tag: "Capture",
        title: "Leads from everywhere",
        detail:
          "Web forms, WhatsApp, referrals, marketplace enquiries and manual entry all land in one lead list with its source attached — so “where did this come from?” always has an answer.",
      },
      {
        icon: "users",
        tag: "Pipeline",
        title: "A board you actually work",
        detail:
          "Design your own stages, set a value and probability per deal, assign owners, and log every activity against the deal instead of in someone's inbox.",
      },
      {
        icon: "receipt",
        tag: "Quote",
        title: "Quote from the deal",
        detail:
          "Create the quotation inside the deal, send it, and convert on acceptance — line items and prices carry over exactly, no re-typing, no drift.",
      },
      {
        icon: "bolt",
        tag: "Automate",
        title: "Campaigns, sequences & reminders",
        detail:
          "Follow-up sequences and automations keep deals moving — the system nudges, your team sells.",
      },
      {
        icon: "globe",
        tag: "Integrate",
        title: "Outbound webhooks",
        detail:
          "Push lead, deal and quotation events to your own systems with a signed endpoint, delivery health and a secret you copy once.",
      },
      {
        icon: "shield",
        tag: "Control",
        title: "Permissioned by role",
        detail:
          "Who sees the pipeline, who can convert, who edits a won deal — CRM rights are separate from sales and finance rights.",
      },
    ],
    media: {
      label: "Screenshot · Pipeline board",
      caption: "The pipeline board: stages, values, owners and activity in one view.",
    },
  },
  {
    id: "flow",
    index: "02",
    title: "The flow at a glance",
    steps: [
      {
        title: "Capture",
        detail:
          "A lead arrives with its source. Deduplication keeps one contact per person — two people can't quietly create the same customer twice.",
      },
      {
        title: "Qualify",
        detail:
          "Work it on the pipeline board: move stages, set value and probability, assign the owner, log the calls and meetings.",
      },
      {
        title: "Convert",
        detail:
          "Won? Create the quotation from the deal — the accepted quote becomes the sales document your fulfilment and accounting flows pick up.",
      },
      {
        title: "Close",
        detail:
          "The quotation converts through the same B2B lineage as everything else: order → delivery → invoice → payment, receivables aging in the ledger.",
      },
      {
        title: "Hand off",
        detail:
          "Webhooks and app connections push the event outward — your support desk, your BI, your WhatsApp tooling all learn about it in real time.",
      },
    ],
    note: "A won deal can't quietly vanish: moving it back is a deliberate act, and every stage change is an activity on the record.",
  },
  {
    id: "webhooks",
    index: "03",
    title: "Push events to your systems",
    body: [
      "Outbound webhooks turn CoDesk from a destination into a source. Lead created, deal won, quotation sent — your endpoint receives a signed payload the moment it happens.",
    ],
    steps: [
      {
        title: "Create the webhook",
        detail:
          "Point it at your endpoint and choose the events you care about.",
      },
      {
        title: "Copy the secret once",
        detail:
          "The signing secret is shown a single time — it's what proves the payload is genuinely from CoDesk.",
      },
      {
        title: "Send a test",
        detail:
          "Fire a test event and confirm your endpoint verifies the signature before you go live.",
      },
      {
        title: "Watch delivery health",
        detail:
          "Delivery status per webhook tells you what landed, what failed and what needs a retry.",
      },
    ],
    note: "Payload shapes, signature verification and the event catalogue live in Documentation → Webhooks — this page is the product view.",
  },
];

const faqs = [
  {
    q: "Is the CRM a separate product I have to buy?",
    a: "No — it's one of CoDesk's four core modules and shares customers, products and stock with everything else. It's included on plans that carry the CRM capability (see pricing).",
  },
  {
    q: "Where did my lead come from?",
    a: "Every lead carries its source. Capture channels are recorded on the lead, so the report answers “which channel actually produces deals” instead of guessing.",
  },
  {
    q: "Can a deal move back after it's won?",
    a: "Yes, but deliberately — a won deal doesn't drift backwards by accident, and the change is logged as activity on the record.",
  },
  {
    q: "Do I need a webhook to use the CRM?",
    a: "No — the CRM is complete on its own. Webhooks exist for teams that want CoDesk events flowing into their own systems (BI, support desk, messaging).",
  },
  {
    q: "Who can see the pipeline?",
    a: "CRM view rights decide. You can give a salesperson their own deals while managers see the whole board — permissions are key-level, not all-or-nothing.",
  },
];

const related = [
  {
    tag: "Tutorial G1",
    title: "CRM: leads to won deals",
    detail: "The full flow in the real screens, stage by stage.",
    href: "/tutorials/crm",
  },
  {
    tag: "Documentation",
    title: "Webhooks",
    detail: "Payload shapes, signatures and the event catalogue.",
    href: "/docs/webhooks",
  },
  {
    tag: "Tutorial B6",
    title: "B2B sales lineage",
    detail: "What a won quotation turns into downstream.",
    href: "/tutorials/b2b-sales",
  },
  {
    tag: "Tutorial F1",
    title: "Roles & permissions",
    detail: "Splitting pipeline access between reps and managers.",
    href: "/tutorials/permissions",
  },
];

export default function CrmCorePage() {
  return (
    <ProductPage
      slug="crm"
      name="CRM"
      eyebrow="Core · CRM"
      title="Know the customer behind every order."
      intro="Capture leads from every channel with their source attached, work a pipeline board you designed (stages, values, owners, activity), quote straight from the deal, automate the follow-ups — and push each event to your own systems with signed outbound webhooks."
      heroPoints={[
        "Leads from web forms, WhatsApp, referrals and marketplaces",
        "Your own stages, with a value and probability per deal",
        "Quotation created straight from the deal it came from",
        "Follow-up sequences and automations move deals on",
        "Signed outbound webhooks with per-delivery health",
        "Pipeline access split by role — reps see their own deals",
      ]}
      stats={[
        {
          value: "1",
          label: "Customer record shared with POS, accounting and support",
        },
        {
          value: "5",
          label: "Hand-off stages: capture, qualify, convert, close, hand off",
        },
        {
          value: "1 click",
          label: "Quotation from the deal — line items and prices intact",
        },
        { value: "Signed", label: "Outbound webhooks with delivery health" },
      ]}
      heroActions={[
        { label: "Book a demo", demo: true, primary: true },
        { label: "See pricing", href: "/pricing" },
      ]}
      sections={sections}
      faqs={faqs}
      related={related}
      contactTitle="Building a pipeline your team will actually use?"
      contactBody={
        <>
          We map your stages, sources and hand-offs during onboarding — email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </>
      }
    />
  );
}
