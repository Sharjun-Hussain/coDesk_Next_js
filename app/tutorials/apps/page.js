import TutorialPage from "@/components/TutorialPage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Apps & integrations setup",
  description:
    "Install and configure CoDesk apps in-app: the module catalog (enable, disable, plan gates), the integration screens for Shopify, WooCommerce, Daraz and custom e-commerce, and how channel sales land in the same product and stock as the counter.",
  alternates: { canonical: "/tutorials/apps" },
};

const sections = [
  {
    id: "model",
    title: "Two different things: apps vs integrations",
    body: [
      "CoDesk separates capability from connection — knowing which one you're reaching for halves the confusion:",
    ],
    table: {
      head: ["", "Apps (modules)", "Integrations (channels)"],
      rows: [
        ["Answers", "Which capabilities does my organization have?", "How do external sales/systems talk to CoDesk?"],
        ["Screen", "Sidebar → Apps", "Sidebar → Integrations"],
        ["Examples", "Offline POS, accounting modules, B2B sales, loyalty", "Shopify, WooCommerce, Daraz, custom e-commerce, SMS"],
        ["Gate", "Your plan's entitlements", "Connection settings + the app being installed"],
      ],
    },
    list: [
      "Both are per-organization: two orgs under one account can have different apps and channels.",
      "Payload-level reference for every integration lives in Documentation — this tutorial is the in-app path only.",
    ],
  },
  {
    id: "apps",
    title: "Step 1 · Turn apps on and off",
    body: ["Sidebar → Apps. Each card is a capability with its current state."],
    steps: [
      {
        title: "Read what's already on",
        detail:
          "The catalog shows enabled capabilities at a glance — useful after a plan change or when someone asks 'do we have offline POS?'.",
      },
      {
        title: "Enable what you need",
        detail:
          "Flip a capability on and the corresponding screens appear in the sidebar immediately — no re-login, no deploy. Disable removes the screens but keeps existing data.",
      },
      {
        title: "Mind the plan gate",
        detail:
          "Some apps belong to higher tiers (Essential, for instance, is deliberately online-only and lighter). A disabled-by-plan app shows why — upgrading unlocks it, nothing else changes.",
      },
    ],
    note: "Disabling an app hides its screens; it doesn't delete its history. Turning accounting off today and on next month shows every entry you ever posted.",
  },
  {
    id: "integrations",
    title: "Step 2 · Connect a sales channel",
    body: [
      "Sidebar → Integrations. Each channel has its own screen with a connection flow (authorize, callback, credentials) and settings that decide how orders map into CoDesk.",
    ],
    table: {
      head: ["Channel", "Screen", "Notes"],
      rows: [
        ["Shopify", "Integrations → Shopify", "Orders, products and refunds flow into the same catalogue"],
        ["WooCommerce", "Integrations → WooCommerce", "SKU-first matching so listings map to your variants"],
        ["Daraz", "Integrations → Daraz (v2 + callback)", "Marketplace orders with their callback authorization"],
        ["Custom e-commerce", "Integrations → Custom e-commerce", "Your own store's connection, plus its settings screen"],
        ["TextLK (SMS)", "Apps → TextLK", "Notification messaging app"],
      ],
    },
    steps: [
      {
        title: "Authorize the channel",
        detail:
          "Follow the channel's connection flow — OAuth where the platform supports it, credentials otherwise. The callback screens (Daraz) complete the loop back to CoDesk.",
      },
      {
        title: "Map products deliberately",
        detail:
          "Matching runs on SKU first. Products without matching SKUs won't sync — fix the SKU on your variants (see Barcodes & labels) before wondering why listings are missing.",
      },
      {
        title: "Let one test order prove it",
        detail:
          "Place a real test order on the channel: it should land as a sale with source = that channel, deduct stock once, and show in history with the channel reference.",
      },
      {
        title: "Watch the shared stock",
        detail:
          "All channels draw from the same stock as your counter — one unit sold online is one unit less at the POS. That's the point; just don't oversell without stock synced.",
      },
    ],
    note: "Channel sales arrive with their own tender and return rules (e-commerce channel) — the B2B lineage tutorial's channel table explains what each source can do.",
  },
  {
    id: "faqs",
    title: "Common questions",
    faqs: [
      {
        q: "A sidebar screen I used yesterday is gone.",
        a: "An app got disabled (by you or by a plan change). Apps → check what's off, re-enable it. Data is intact.",
      },
      {
        q: "Which plan includes which app?",
        a: "The Apps screen shows the gate on each card — it's the live answer, better than any list in docs, because it reflects your current subscription.",
      },
      {
        q: "My Shopify products aren't appearing.",
        a: "Almost always SKU matching: the channel product's SKU must exactly match your variant's SKU. Fix the SKUs, re-sync, re-check.",
      },
      {
        q: "Can two stores connect to one CoDesk?",
        a: "Yes — multiple integrations run side by side (two Shopify stores, or Shopify + Daraz). Each has its own connection and settings screen.",
      },
      {
        q: "Where's the technical detail?",
        a: "Documentation → Apps: what each connection syncs, the data shapes, and the webhook events it can push out. This tutorial stops at the in-app buttons.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Documentation",
        title: "Apps reference",
        detail: "What each integration syncs, field by field.",
        href: "/docs/apps",
      },
      {
        tag: "Documentation",
        title: "Webhooks",
        detail: "Pushing CoDesk events out to your systems.",
        href: "/docs/webhooks",
      },
      {
        tag: "Tutorial G1",
        title: "CRM",
        detail: "Leads and pipelines alongside your sales channels.",
        href: "/tutorials/crm",
      },
      {
        tag: "Tutorial B6",
        title: "B2B sales lineage",
        detail: "How channel sales differ from the document chain.",
        href: "/tutorials/b2b-sales",
      },
    ],
  },
];

export default function AppsTutorial() {
  return (
    <TutorialPage
      slug="apps"
      name="Apps & integrations"
      eyebrow="Tutorials · G2 · Growth & data"
      title="Apps & integrations setup"
      metaLabel="Toggle capabilities · Connect channels · One shared stock"
      intro="The in-app path to more: enabling and disabling capabilities from the module catalog (and what plan gates mean for them), connecting Shopify, WooCommerce, Daraz and custom e-commerce through their own screens, SKU mapping that makes listings land, and the single stock pool every channel draws from."
      heroActions={[
        { label: "All tutorials", href: "/tutorials", primary: true },
        { label: "Next: CRM", href: "/tutorials/crm" },
      ]}
        sections={sections}
      contactTitle="Connecting a new channel?"
      contactBody={
        <>
          We run channel connections and first test orders during onboarding —
          email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>.
        </>
      }
    />
  );
}
