import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Webhook Documentation",
  description:
    "Set up CoDesk webhooks: signed outbound CRM events, plus inbound Shopify, WooCommerce, WhatsApp, lead-capture and custom storefront webhooks.",
  path: "/docs/webhooks",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "API Documentation", item: `${SITE.url}/docs` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Webhooks",
      item: `${SITE.url}/docs/webhooks`,
    },
  ],
};

const sections = [
  {
    id: "overview",
    title: "How webhooks work in CoDesk",
    body: [
      "CoDesk speaks webhooks in two directions. Outbound webhooks push your CRM automation events (leads, deals, quotes) to a URL you control. Inbound webhooks let Shopify, WooCommerce, WhatsApp and your own storefront push orders and messages into CoDesk.",
      "Every outbound delivery is a POST with a JSON body, an X-Inzeedo-Event header naming the trigger, and an X-Inzeedo-Signature-256 header your server must verify before trusting the payload.",
    ],
    table: {
      head: ["Direction", "Endpoint", "Use it for"],
      rows: [
        [
          "Outbound",
          "Your own HTTPS URL",
          "Sync leads/deals/quotes into your BI tool, data warehouse, Slack or custom CRM",
        ],
        [
          "Inbound",
          "POST /api/v1/webhooks/shopify",
          "Shopify orders, refunds and returns landing in CoDesk",
        ],
        [
          "Inbound",
          "POST /api/v1/webhooks/woocommerce",
          "WooCommerce order-created events (no plugin needed)",
        ],
        [
          "Inbound",
          "GET+POST /api/v1/webhooks/whatsapp",
          "Meta Cloud API messages and status callbacks",
        ],
        [
          "Inbound",
          "POST /api/v1/webhooks/custom-ecommerce/order-created",
          "Your custom storefront pushing paid orders",
        ],
        [
          "Inbound",
          "POST /api/v1/webhooks/lead-capture/:token",
          "Website contact forms dropping leads into the CRM",
        ],
      ],
    },
    note:
      "All endpoints live under /api/v1 - and the inbound routes are also aliased at the domain root (e.g. https://your-erp.com/webhooks/shopify) for platforms that dislike deep paths.",
  },
  {
    id: "outbound-setup",
    title: "Outbound webhooks · step-by-step",
    body: [
      "Outbound subscriptions are managed from CRM → Settings → Integrations (or via the API). The creator's role must include crm:manage.",
    ],
    steps: [
      {
        title: "Open the integration settings",
        detail:
          "In CoDesk go to CRM → Settings → the Integrations tab, or call GET /api/v1/crm/integrations/webhooks with your Bearer token.",
      },
      {
        title: "Add your endpoint URL",
        detail:
          "Enter a public HTTPS URL you control. CoDesk validates it on save: private/loopback/link-local addresses, blocked infrastructure ports and credentials embedded in the URL are rejected by an SSRF guard, and the URL is re-checked at every send time (DNS can change after you save).",
      },
      {
        title: "Pick the events",
        detail:
          "Subscribe to one or more of: lead_created, lead_state_changed, deal_created, deal_stage_changed, deal_status_changed, quote_created, quote_status_changed. You can change the list later with PATCH.",
      },
      {
        title: "Copy the signing secret",
        detail:
          "A 48-character hex secret is generated per endpoint and returned exactly once. Store it in your vault - it signs every delivery as X-Inzeedo-Signature-256: sha256=<hex>.",
      },
      {
        title: "Send a test event",
        detail:
          "Press Test (or POST /crm/integrations/webhooks/:id/test). You receive a webhook_test payload immediately; the endpoint records last_status as delivered (200) or failed.",
      },
      {
        title: "Go live and watch delivery health",
        detail:
          "Each delivery updates last_status, last_triggered_at and failure_count on the endpoint. Ten consecutive failures auto-pause the endpoint - fix your receiver, then PATCH is_active: true to resume.",
      },
    ],
    codes: [
      {
        label: "HTTP Request · Create a subscription",
        snippet: `curl -X POST "https://pos-api-v2.inzeedo.lk/api/v1/crm/integrations/webhooks" \\
  -H "Authorization: Bearer eyJhbGciOi…" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com/hooks/codesk",
    "events": ["lead_created", "deal_stage_changed", "quote_status_changed"]
  }'

# 201 → { "status":"success", "data": {
#   "id": 12, "url": "https://example.com/hooks/codesk",
#   "events": ["lead_created","deal_stage_changed","quote_status_changed"],
#   "secret": "8f3c…",            // ← copy it now, shown once
#   "is_active": true, "failure_count": 0 } }`,
      },
      {
        label: "Payload · lead_created",
        snippet: `POST /hooks/codesk HTTP/1.1
Content-Type: application/json
X-Inzeedo-Event: lead_created
X-Inzeedo-Signature-256: sha256=5d2b…

{
  "event": "lead_created",
  "organization_id": 41,
  "triggered_at": "2026-12-06T09:12:44.108Z",
  "lead": { "id": 517, "title": "Nimal Perera - Website form", "state": "new" }
}`,
      },
      {
        label: "Node.js · Express receiver with verification",
        snippet: `import crypto from "node:crypto";
import express from "express";

const app = express();
// IMPORTANT: keep the raw bytes - verify against the body as sent
app.post("/hooks/codesk", express.raw({ type: "application/json" }), (req, res) => {
  const secret = process.env.CODESK_WEBHOOK_SECRET;
  const expected = "sha256=" + crypto
    .createHmac("sha256", secret)
    .update(req.body)
    .digest("hex");

  const a = Buffer.from(expected);
  const b = Buffer.from(req.headers["x-inzeedo-signature-256"] || "");
  const valid = a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!valid) return res.sendStatus(401);

  const event = JSON.parse(req.body.toString());
  console.log("CoDesk event:", event.event, event);
  res.sendStatus(200);          // respond fast; do heavy work async
});

app.listen(3000);`,
      },
      {
        label: "Python · Flask receiver",
        snippet: `import hmac, hashlib, os
from flask import Flask, request, jsonify

app = Flask(__name__)
SECRET = os.environ["CODESK_WEBHOOK_SECRET"].encode()

@app.post("/hooks/codesk")
def hook():
    raw = request.get_data()
    expected = "sha256=" + hmac.new(SECRET, raw, hashlib.sha256).hexdigest()
    got = request.headers.get("X-Inzeedo-Signature-256", "")
    if not hmac.compare_digest(expected, got):
        return jsonify(error="bad signature"), 401

    payload = request.get_json(silent=True) or {}
    print("CoDesk event:", payload.get("event"))
    return jsonify(ok=True), 200`,
      },
    ],
  },
  {
    id: "outbound-reference",
    title: "Outbound reference",
    body: [
      "All outbound endpoints require an authenticated session (or API key) with the crm:manage permission for writes and crm:view for reads.",
    ],
    table: {
      head: ["Method & path", "Permission", "Purpose"],
      rows: [
        [
          "GET /crm/integrations/webhooks",
          "crm:view",
          "List endpoints with delivery health (last_status, failure_count)",
        ],
        [
          "POST /crm/integrations/webhooks",
          "crm:manage",
          "Create - url + events[]; returns the secret once",
        ],
        [
          "PATCH /crm/integrations/webhooks/:id",
          "crm:manage",
          "Update url, events or is_active (reactivating resets failure_count)",
        ],
        [
          "DELETE /crm/integrations/webhooks/:id",
          "crm:manage",
          "Remove the endpoint",
        ],
        [
          "POST /crm/integrations/webhooks/:id/test",
          "crm:manage",
          "Send a webhook_test event and record the result",
        ],
        ["GET /crm/integrations/events", "crm:view", "List all subscribable events"],
        [
          "GET /crm/integrations/keys",
          "crm:view",
          "Manage the X-API-Key credentials your integration uses",
        ],
      ],
    },
    list: [
      "Delivery timeout: 8 seconds per attempt.",
      "Auto-pause: 10 consecutive failures set is_active = false (re-enabling clears the counter).",
      "Fan-out: up to 50 active endpoints are evaluated per event; only subscribers to that event receive it.",
      "Revalidation: the target URL is re-checked against the SSRF guard on every send.",
      "Payload shape: { event, organization_id, triggered_at, …context } where context carries lead/deal/quote summaries and from/to values for transitions.",
    ],
    note:
      "Outbound webhooks are fire-and-forget: a failing receiver never breaks the CRM action that triggered them. The failure is recorded on the endpoint instead.",
  },
  {
    id: "shopify",
    title: "Inbound · Shopify",
    body: [
      "Shopify pushes orders, refunds and returns to CoDesk. Point your Shopify webhook at CoDesk and every paid order lands in the same order book as your counter sales.",
    ],
    steps: [
      {
        title: "Connect the store first",
        detail:
          "Install the Shopify app from the Apps Marketplace and complete setup (store domain + API credentials) so CoDesk can resolve your shop domain to a workspace.",
      },
      {
        title: "Add the webhook in Shopify",
        detail:
          "In Shopify admin → Settings → Notifications → Webhooks (or via the Admin API) create deliveries to https://your-erp-domain/api/v1/webhooks/shopify.",
      },
      {
        title: "Subscribe the topics CoDesk handles",
        detail:
          "orders/create and orders/paid import the sale; refunds/create records the refund and stock movement; returns/request, returns/approve, returns/process, returns/close, returns/cancel and returns/decline drive the Shopify Returns flow with correct restock accounting.",
      },
      {
        title: "Set the secret",
        detail:
          "CoDesk verifies the X-Shopify-Hmac-SHA256 header against the client_secret stored in your Shopify app settings using the raw request bytes.",
      },
      {
        title: "Verify in the logs",
        detail:
          "Every delivery logs one line: [Shopify HMAC] topic=… shop=… org=… result=SUCCESS|FAILED|SKIPPED_NO_SECRET action=…. If result=NO_ORG the shop domain isn't matched to any workspace - check the store connection.",
      },
    ],
    note:
      "HMAC enforcement mode is controlled by SHOPIFY_WEBHOOK_HMAC_MODE: 'enforce' rejects bad signatures with 401, 'log' accepts them while you correct a mismatched client_secret. Never leave 'log' in production - the endpoint is public.",
  },
  {
    id: "woocommerce",
    title: "Inbound · WooCommerce",
    body: [
      "WooCommerce's built-in webhooks need no plugin. CoDesk verifies the X-WC-Webhook-Signature header (base64 HMAC-SHA256 of the raw body with your webhook secret) and resolves your workspace automatically.",
    ],
    steps: [
      {
        title: "Open the webhook settings",
        detail:
          "WooCommerce admin → Settings → Advanced → Webhooks → Add webhook.",
      },
      {
        title: "Set the topic",
        detail:
          "Choose Topic: Order created. WooCommerce sends it as order.created in the X-WC-Webhook-Topic header.",
      },
      {
        title: "Set the delivery URL",
        detail:
          "https://your-erp-domain/api/v1/webhooks/woocommerce - append ?org_id=<your workspace id> if you run several workspaces. Without it CoDesk resolves the org by store URL, then by matching line-item SKUs against your product variants, then falls back to your active WooCommerce setting.",
      },
      {
        title: "Set the secret (recommended)",
        detail:
          "Enter the same secret you saved in the ERP's WooCommerce integration settings - CoDesk validates X-WC-Webhook-Signature against it.",
      },
      {
        title: "Fire a test order",
        detail:
          "WooCommerce's Deliver button posts a sample payload. Watch the [WOOCOMMERCE WEBHOOK] log lines to confirm the org resolution method used.",
      },
    ],
  },
  {
    id: "whatsapp",
    title: "Inbound · WhatsApp (Meta Cloud API)",
    body: [
      "The WhatsApp webhook is a two-step handshake with Meta: a GET verification, then signed POST deliveries of inbound messages and status callbacks.",
    ],
    steps: [
      {
        title: "Register the callback URL",
        detail:
          "In Meta for Developers → your app → WhatsApp → Configuration → Webhook, enter https://your-erp-domain/api/v1/webhooks/whatsapp.",
      },
      {
        title: "Complete the verification handshake",
        detail:
          "Meta sends GET ?hub.mode=subscribe&hub.verify_token=…&hub.challenge=…. CoDesk answers with the challenge only when hub.verify_token matches the verify token stored in your WhatsApp integration settings - set that value first or Meta will reject the subscription.",
      },
      {
        title: "Configure the app secret",
        detail:
          "Store your Meta app secret in the integration settings so every POST can be verified against the X-Hub-Signature-256 header (sha256= HMAC of the raw body).",
      },
      {
        title: "Subscribe to messages",
        detail:
          "Subscribe to the messages and message_template_status_update fields. Inbound messages open or continue CRM conversations; delivery/sent/read receipts update message state.",
      },
    ],
    note:
      "The raw body is preserved for this route specifically - signature verification always runs against the exact bytes Meta sent, never a re-serialised object.",
  },
  {
    id: "custom-store",
    title: "Inbound · Custom storefront",
    body: [
      "Building your own storefront? Push paid orders straight into CoDesk with a token-authenticated webhook - the same path Shopify and WooCommerce use internally.",
    ],
    codes: [
      {
        label: "HTTP Request · Push an order",
        snippet: `curl -X POST "https://pos-api-v2.inzeedo.lk/api/v1/webhooks/custom-ecommerce/order-created" \\
  -H "Authorization: Bearer <store-token>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "order_number": "WEB-10442",
    "financial_status": "paid",
    "customer": { "name": "Ayesha Fernando", "phone": "+94 77 123 4567" },
    "line_items": [
      { "sku": "TEA-500", "quantity": 2, "price": 1450.00 }
    ],
    "currency": "LKR",
    "total": 2900.00
  }'`,
      },
      {
        label: "Response",
        snippet: `HTTP/1.1 201 Created
{
  "status": "success",
  "message": "Order imported",
  "data": { "sale_id": 90411, "customer_id": 312 }
}

// 401 with a missing/wrong token:
// { "status": "error", "message": "Invalid webhook token" }`,
      },
    ],
    list: [
      "The store token is issued with the Custom E-commerce app setup - it authenticates the delivery, not a user.",
      "Matching line-item SKUs create/attach customers and post general-ledger entries just like a POS sale.",
      "CoDesk pushes inventory back to your storefront through the outbound /api/webhooks/pos-inventory-sync call configured in the same app.",
      "Deliveries are idempotent per order_number - safe to retry on network failure.",
    ],
  },
  {
    id: "lead-capture",
    title: "Inbound · Website lead capture",
    body: [
      "Every CRM web form gets a public capture URL of the form /api/v1/webhooks/lead-capture/:token. POST matching field values and CoDesk creates (or deduplicates) a lead, runs your automations, and returns the success message and redirect URL.",
      "The endpoint is CORS-friendly on purpose: embed it with Content-Type: text/plain and the browser skips the preflight, so forms work from any website with zero allow-listing.",
    ],
    code: {
      label: "HTML · Embed a lead form anywhere",
      snippet: `<form id="codesk-lead" method="POST"
      action="https://your-erp-domain/api/v1/webhooks/lead-capture/8f3c2a…">
  <input name="name" placeholder="Your name" required />
  <input name="email" type="email" placeholder="Email" required />
  <input name="phone" placeholder="Phone" />
  <input name="message" placeholder="How can we help?" />
  <button type="submit">Send</button>
</form>

<script>
  // Optional: intercept and handle the JSON response yourself
  document.getElementById("codesk-lead").addEventListener("submit", async (e) => {
    e.preventDefault();
    const res = await fetch(e.target.action, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },   // keeps it CORS-simple
      body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
    }).then((r) => r.json());
    if (res.status === "success") e.target.innerHTML = "<p>Thank you - we'll be in touch.</p>";
  });
</script>`,
    },
    note:
      "Rate limited to 30 requests per minute per IP + form token (5-minute block), so a spam run against one form can't starve your others.",
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    body: [
      "The five issues we see most, and their fixes.",
    ],
    faqs: [
      {
        q: "My endpoint shows failed (timeout) - what now?",
        a: "CoDesk waits 8 seconds per attempt. Check that your receiver responds 200 within that window and does heavy work asynchronously. After 10 consecutive failures the endpoint auto-pauses; re-enable it with PATCH { is_active: true } once fixed (this resets failure_count).",
      },
      {
        q: "Signature verification always fails.",
        a: "Verify against the raw request bytes, not a re-serialised JSON object - key order and whitespace change the HMAC. In Node use express.raw(); in Python use request.get_data(). Compare with a timing-safe equality check.",
      },
      {
        q: "Shopify deliveries log result=NO_ORG.",
        a: "The shop domain in X-Shopify-Shop-Domain doesn't match any connected store. Re-open the Shopify app setup and confirm the store domain matches exactly (including myshopify.com).",
      },
      {
        q: "WooCommerce orders never arrive.",
        a: "Check the [WOOCOMMERCE WEBHOOK] log lines: they show which org-resolution method ran. If it falls back incorrectly, append ?org_id=<workspace id> to the delivery URL, and confirm the webhook secret matches the ERP WooCommerce settings.",
      },
      {
        q: "429 Too Many Requests on the capture form.",
        a: "The public webhook tier allows 30/min per IP + form token. Throttle your submit button, or contact us if legitimate traffic (e.g. an offline kiosk behind one IP) needs a higher limit.",
      },
      {
        q: "I rotated my API key and everything broke.",
        a: "Keys are shown once - rotation means creating a new key and revoking the old one. Update your integration's X-API-Key header first, then revoke the old key from CRM → Settings → Integrations.",
      },
    ],
  },
  {
    id: "more",
    title: "Related resources",
    items: [
      {
        tag: "Reference",
        title: "REST API documentation",
        detail:
          "Authentication, rate limits, endpoint tables, errors and SDK examples.",
        href: "/docs",
      },
      {
        tag: "Marketplace",
        title: "Apps documentation",
        detail:
          "How apps install, gate by plan and connect - including Shopify, WooCommerce and WhatsApp setup.",
        href: "/docs/apps",
      },
      {
        tag: "Tutorials",
        title: "Step-by-step tutorials",
        detail:
          "Create products, run purchases and returns, configure roles and permissions.",
        href: "/tutorials",
      },
      {
        tag: "Status",
        title: "System status",
        detail: "How to report an issue, plus offline mode and maintenance windows.",
        href: "/status",
      },
    ],
  },
];

export default function WebhooksDocPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Developers · Webhooks"
        title="Webhook Documentation"
        metaLabel="Outbound events · Shopify · WooCommerce · WhatsApp · Lead capture"
        intro="Subscribe to CRM events with signed deliveries, and bring orders in from Shopify, WooCommerce, WhatsApp or your own storefront - every setup documented end to end."
        heroActions={[
          { label: "API reference", href: "/docs", primary: true },
          { label: "Apps docs", href: "/docs/apps" },
          { label: "System status", href: "/status" },
        ]}
        sections={sections}
        contactTitle="Stuck on a delivery?"
        contactBody={
          <>
            Email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            with your endpoint URL and we'll send you the delivery log for the
            last failed attempts. Also see the{" "}
            <a href="/help">Help Centre</a> for common integration issues.
          </>
        }
      />
    </>
  );
}
