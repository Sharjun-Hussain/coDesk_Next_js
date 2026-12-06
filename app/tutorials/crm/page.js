import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · CRM — from lead to won deal",
  description:
    "Run the CoDesk CRM: capture leads from every channel, work the pipeline board, convert leads to deals, quotes to sales, and push events to your systems with outbound webhooks.",
  alternates: { canonical: "/tutorials/crm" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Tutorials", item: `${SITE.url}/tutorials` },
    {
      "@type": "ListItem",
      position: 3,
      name: "CRM",
      item: `${SITE.url}/tutorials/crm`,
    },
  ],
};

const sections = [
  {
    id: "flow",
    title: "The CRM flow at a glance",
    body: [
      "CoDesk's CRM runs one pipeline from first touch to signed deal, with every interaction on a single timeline:",
    ],
    steps: [
      {
        title: "Capture",
        detail:
          "Leads arrive from web forms, live chat, WhatsApp, the LinkedIn prospector, CSV import, manual entry or your marketplace apps — all landing in the Leads inbox.",
      },
      {
        title: "Qualify",
        detail:
          "Assign an owner, add labels and notes, log calls and meetings. Automatic assignment rules can route new leads by source, territory or round-robin.",
      },
      {
        title: "Convert",
        detail:
          "A qualified lead becomes a deal on the pipeline board. The lead stays linked — nothing is deleted, and the timeline follows.",
      },
      {
        title: "Close",
        detail:
          "Move the deal through your stages, raise a quote from the deal, and when the customer accepts, convert the quote into a real sale in the ERP.",
      },
      {
        title: "Hand off",
        detail:
          "The won deal creates the customer record and sale — accounting, stock and the ledger pick it up from there.",
      },
    ],
    note:
      "Permissions are granular per area: leads, deals, contacts, companies, campaigns, automations, webforms, chat and reports each have their own view/manage keys — with crm:view / crm:manage as full access. Integrations (webhooks, API keys) need crm:manage.",
  },
  {
    id: "capture",
    title: "Step 1 · Capture leads from everywhere",
    body: ["Sidebar → CRM → Leads. Every source lands in the same list."],
    table: {
      head: ["Source", "Where it comes from", "Where it lands"],
      rows: [
        ["Manual entry", "New lead form", "Leads list, assigned to you"],
        ["Web forms", "Form embedded on your site (CRM → Web forms)", "Leads list with the form's source tag"],
        ["Live chat", "Chat widget on your site (CRM → Live chat / Inbox)", "Inbox, then convert to a lead"],
        ["WhatsApp", "WhatsApp Business integration", "Inbox with the conversation attached"],
        ["LinkedIn prospector", "CRM → Prospector", "Leads list with prospect data"],
        ["CSV import", "CRM → Import", "Leads list — duplicates are flagged"],
        ["Marketplace apps", "Shopify / WooCommerce / Daraz orders", "Tagged with their source"],
      ],
    },
    list: [
      "Duplicates: the contacts screen has a Duplicates finder, and merging keeps one record with the combined history.",
      "Contacts and companies are shared masters — a deal, a lead and a quote all reference the same person, so one timeline shows everything.",
      "Recycle bin: deleted CRM records go soft-delete first — restore them from CRM → Restore, only purge from there.",
    ],
  },
  {
    id: "pipeline",
    title: "Step 2 · Work the pipeline board",
    body: [
      "CRM → Deals (or the board on the CRM home). Columns are your stages; drag a card to move a deal.",
    ],
    steps: [
      {
        title: "Design your stages",
        detail:
          "Pipeline settings → Stages. Name them the way your team talks: New → Qualified → Proposal sent → Negotiation → Won / Lost. Stages are per pipeline, so a services pipeline can differ from a product one.",
      },
      {
        title: "Set values and probabilities",
        detail:
          "Each deal carries an expected value — the dashboard rolls these into pipeline totals and forecasts by stage.",
      },
      {
        title: "Assign owners",
        detail:
          "Every deal has an owner. Assignment rules can auto-assign on creation; manual reassignment is always available.",
      },
      {
        title: "Log the activity",
        detail:
          "Calls, emails, meetings and tasks attach to the deal (CRM → Activities). The unified timeline shows them with the notes and files.",
      },
    ],
    note:
      "Lost deals aren't deleted — they close into a Lost stage with a reason, which is exactly what the conversion report needs.",
  },
  {
    id: "quote",
    title: "Step 3 · Quote from the deal, sell from the quote",
    body: [
      "When the customer is ready, raise the quote without leaving the deal.",
    ],
    steps: [
      {
        title: "Create the quote",
        detail:
          "From the deal → New quote. Pull products from the CRM product catalogue (mirrors your ERP catalogue) with quantities and discounts.",
      },
      {
        title: "Send it",
        detail:
          "Email the quote from CRM, or download it. Status tracks Sent → Viewed → Accepted / Rejected.",
      },
      {
        title: "Convert on acceptance",
        detail:
          "Accepted quotes convert into the ERP's sales documents — the customer, lines and prices carry across, and the deal moves to Won.",
      },
    ],
    note:
      "Quote events are among the triggers your outbound webhooks can push (quote created, quote status changed) — see Step 5.",
  },
  {
    id: "grow",
    title: "Step 4 · Campaigns, sequences & automations",
    body: [
      "The growth tools turn a static list into motion:",
    ],
    list: [
      "Campaigns (CRM → Campaigns): broadcast email campaigns to a segment, with open/click tracking on the timeline.",
      "Sequences (CRM → Sequences): multi-step follow-up drips — a lead that goes quiet gets touched automatically.",
      "Automations (CRM → Automations): if-this-then-that rules across CRM events — e.g. a new web-form lead assigns an owner and creates a task.",
      "Assignment rules (CRM → Assignment): automatic owner routing with an audit log of every auto-assignment.",
      "Tickets (CRM → Tickets): support conversations tied to the contact, visible next to their deals.",
      "Insights & dashboards: overview, leads and tasks dashboards roll up the same data.",
    ],
  },
  {
    id: "webhooks",
    title: "Step 5 · Push events to your systems (webhooks)",
    body: [
      "Everything the CRM learns can leave in real time. Under CRM → Integrations (needs crm:manage), you register a destination URL and pick the events to send:",
    ],
    table: {
      head: ["Trigger event", "Fires when"],
      rows: [
        ["lead_created", "A new lead enters the CRM"],
        ["lead_state_changed", "A lead changes state/status"],
        ["deal_created", "A lead converts to a deal"],
        ["deal_stage_changed", "A deal moves between pipeline stages"],
        ["deal_status_changed", "A deal is won, lost or reopened"],
        ["quote_created", "A quote is raised from a deal"],
        ["quote_status_changed", "A quote is sent, viewed, accepted or rejected"],
      ],
    },
    steps: [
      {
        title: "Create the webhook",
        detail:
          "Integrations → Webhooks → New: give it a name, paste your destination URL and tick the events you want.",
      },
      {
        title: "Copy the secret once",
        detail:
          "The signing secret is shown only at creation — store it. Every delivery is signed so your endpoint can verify it really came from CoDesk.",
      },
      {
        title: "Send a test",
        detail:
          "Use the Test action on the webhook to fire a sample payload before you rely on it.",
      },
      {
        title: "Watch delivery health",
        detail:
          "Failed deliveries are retried; a webhook with repeated failures is paused automatically so a dead endpoint doesn't pile up errors. Fix the endpoint and re-enable.",
      },
    ],
    note:
      "Full payload shapes, signature verification and inbound guides (Shopify, WooCommerce, WhatsApp, custom stores) are in the webhooks documentation.",
  },
  {
    id: "faq",
    title: "Common questions",
    faqs: [
      {
        q: "Where did my lead come from?",
        a: "Every lead carries its source tag — manual, web form, chat, WhatsApp, import, prospector or a marketplace app. Filter the Leads list by source, or check the timeline on the record.",
      },
      {
        q: "Can I move a won deal back?",
        a: "Reopen it — deal status changes are reversible and logged. The converted sale, however, is a separate document: handle it with a sales return, not by reopening the deal.",
      },
      {
        q: "The webhook stopped delivering.",
        a: "Repeated failures pause the webhook automatically. Check the endpoint is up and returning success, then re-enable it from Integrations → Webhooks and send a test.",
      },
      {
        q: "Who can see the CRM?",
        a: "CRM permissions are per area (leads, deals, contacts, companies, campaigns, automations, webforms, chat, reports). A viewer-only role can read leads without being able to edit deals — see the permissions tutorial.",
      },
      {
        q: "Two people created the same contact.",
        a: "CRM → Contacts → Duplicates finds them; Merge combines the records and keeps the full interaction history on the survivor.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Docs",
        title: "Webhook documentation",
        detail: "Payloads, signatures and inbound integration guides.",
        href: "/docs/webhooks",
      },
      {
        tag: "Docs",
        title: "Apps documentation",
        detail: "Connect Shopify, WooCommerce, Daraz and WhatsApp as sources.",
        href: "/docs/apps",
      },
      {
        tag: "Tutorial 03",
        title: "Sell at the POS",
        detail: "Where an accepted quote ends up as a real sale.",
        href: "/tutorials/sales-pos",
      },
      {
        tag: "Tutorial 05",
        title: "Roles & permissions",
        detail: "Least-privilege CRM roles for viewers and closers.",
        href: "/tutorials/permissions",
      },
    ],
  },
];

export default function CrmTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 07 · CRM"
        title="From lead to won deal"
        metaLabel="Capture → qualify → pipeline → quote → close → hand off"
        intro="Leads come in from forms, chat, WhatsApp, LinkedIn and your marketplaces — this tutorial shows how to work them through the pipeline, quote without leaving the deal, and push every stage change to your own systems in real time."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: HRM & payroll", href: "/tutorials/hrm" },
        ]}
        sections={sections}
        contactTitle="Setting up the CRM?"
        contactBody={
          <>
            We configure pipelines, sources and webhook destinations during
            onboarding — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            or work through the <a href="/tutorials">tutorials</a> in order.
          </>
        }
      />
    </>
  );
}
