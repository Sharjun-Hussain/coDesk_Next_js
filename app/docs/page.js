import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "REST API Documentation",
  description:
    "CoDesk REST API reference: authentication, rate limits, products, sales, stock, purchases, users and roles, response formats, errors and webhooks.",
  path: "/docs",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "API Documentation",
      item: `${SITE.url}/docs`,
    },
  ],
};

const sections = [
  {
    id: "overview",
    title: "Overview",
    body: [
      "The CoDesk REST API lets engineering teams connect custom e-commerce storefronts, mobile ordering apps, warehouse scanners, BI dashboards and third-party logistics directly to a CoDesk workspace.",
      "Every endpoint is JSON over HTTPS, scoped to one organization (workspace), guarded by the same role permissions your team sees in the app, and returns a predictable envelope: { status, message, data }.",
    ],
    items: [
      {
        tag: "Base URL",
        title: "https://pos-api-v2.inzeedo.lk/api/v1",
        detail:
          "All paths in this reference are relative to the versioned base URL. Self-hosted deployments use the same /api/v1 prefix on your own domain.",
      },
      {
        tag: "Format",
        title: "JSON in, JSON out",
        detail:
          "Send Content-Type: application/json (file uploads use multipart/form-data). Dates are ISO 8601, money is decimal — never float-formatted strings.",
      },
      {
        tag: "Envelopes",
        title: "{ status, message, data }",
        detail:
          "Success responses carry status: \"success\" plus data. Errors carry status: \"error\" and a human-readable message, sometimes with an errors object.",
      },
      {
        tag: "Pagination",
        title: "data + data.pagination",
        detail:
          "List endpoints return rows in data.data and paging metadata (page, limit, total, pages) in data.pagination.",
      },
    ],
    code: {
      label: "Success & error envelopes",
      snippet: `// 200 OK
{
  "status": "success",
  "message": "Products retrieved",
  "data": [ { "id": 412, "name": "Ceylon Tea 500g" } ],
  "pagination": { "page": 1, "limit": 25, "total": 318, "pages": 13 }
}

// 403 Forbidden
{
  "status": "error",
  "message": "Access Denied: You do not have the required authority to perform this action."
}`,
    },
  },
  {
    id: "authentication",
    title: "Authentication",
    body: [
      "Machine integrations authenticate in one of two ways: a session JWT (issued by /auth/login) or an API key (issued in CRM → Settings → Integrations).",
      "Session JWTs are short-lived access tokens paired with a refresh token — use them for server-side apps that act on behalf of a signed-in user. API keys are long-lived secrets prefixed crm_live_…, sent in the X-API-Key header, and inherit the live role and permissions of the employee who created them (so revoking that employee's access instantly locks the key out).",
    ],
    list: [
      "POST /auth/login with email + password → returns access and refresh tokens.",
      "Send Authorization: Bearer <access token> on every request.",
      "POST /auth/refresh with your refresh token before the access token expires.",
      "POST /auth/logout to invalidate the session; GET /auth/sessions lists active sessions.",
      "Alternatively send X-API-Key: crm_live_… — valid on CRM and integration routes, attributed to the key's creator.",
      "API keys are shown exactly once at creation. Only a SHA-256 hash is stored — if you lose it, revoke and reissue.",
    ],
    codes: [
      {
        label: "HTTP Request · Login",
        snippet: `curl -X POST "https://pos-api-v2.inzeedo.lk/api/v1/auth/login" \\
  -H "Content-Type: application/json" \\
  -d '{"email":"ops@yourcompany.lk","password":"••••••••"}'

# → { "status":"success", "data": { "accessToken":"…", "refreshToken":"…" } }`,
      },
      {
        label: "HTTP Request · Authenticated call",
        snippet: `curl -X GET "https://pos-api-v2.inzeedo.lk/api/v1/products?page=1&limit=25" \\
  -H "Authorization: Bearer eyJhbGciOi…" \\
  -H "Accept: application/json"

# Or with an API key instead of a JWT:
curl -X GET "https://pos-api-v2.inzeedo.lk/api/v1/crm/leads" \\
  -H "X-API-Key: crm_live_9f8a2c…"`,
      },
    ],
    note:
      "Login and password-reset endpoints are rate limited to 10 requests per minute per IP + email (10-minute block on abuse). Refresh tokens have their own 60/min bucket so one office NAT never signs everyone out.",
  },
  {
    id: "permissions",
    title: "Permissions & module gating",
    body: [
      "API requests run through the same permission engine as the app. Permissions follow the module:action pattern — product:view, sale:create, purchase_return:view, stock:transfer, journal:post — and are granted through roles.",
      "Many routes accept a fallback: purchase_return:view is accepted where purchase:view is required, sale_return:view where sale:view is required, and so on. Dedicated permissions always win over their broader fallback.",
      "Three additional gates run before a handler:",
    ],
    list: [
      "Branch access — branch-scoped routes (sales, stocks, reports) validate that the caller may act for the requested branch_id.",
      "Module check — routes such as /products require the inventory_basic module, /sales requires pos_billing or b2b_sales, /stocks/transfers requires inventory_transfers.",
      "Capability check — /sales further validates the channel (pos, b2b, ecommerce) the sale's source belongs to, so a POS-only workspace cannot post marketplace invoices.",
    ],
    table: {
      head: ["Status", "Meaning", "What to do"],
      rows: [
        [
          "401",
          "Missing/expired JWT or unknown API key",
          "Refresh the token or check the X-API-Key value",
        ],
        [
          "403",
          "Authenticated, but the role lacks the permission (or the module is off)",
          "Grant the permission in Users → Roles, or enable the module in your plan",
        ],
        [
          "404",
          "Resource not found, or it belongs to another organization",
          "Verify the ID — every query is scoped to your organization_id",
        ],
        [
          "429",
          "Rate limit exceeded",
          "Honour Retry-After and the X-RateLimit-* headers",
        ],
      ],
    },
    note:
      "Create a dedicated integration user with least-privilege roles (e.g. product:view + sale:create only) instead of reusing an administrator's credentials.",
  },
  {
    id: "rate-limits",
    title: "Rate limits",
    body: [
      "Three independent buckets protect the API. Every throttled response includes Retry-After plus X-RateLimit-Limit, X-RateLimit-Remaining and X-RateLimit-Reset headers.",
    ],
    table: {
      head: ["Tier", "Default limit", "Applies to"],
      rows: [
        [
          "general",
          "1,000 requests / 15 min",
          "All authenticated API traffic, keyed per user (per IP when anonymous)",
        ],
        [
          "auth",
          "10 requests / 60 s, 10-min block",
          "Login, register, forgot/reset password, email verification",
        ],
        [
          "webhook",
          "30 requests / 60 s, 5-min block",
          "Public inbound webhooks (lead capture), keyed per IP + form token",
        ],
        [
          "refresh",
          "60 requests / 60 s",
          "Token refresh — deliberately separate so offices behind one NAT never share a bucket",
        ],
      ],
    },
    code: {
      label: "429 response",
      snippet: `HTTP/1.1 429 Too Many Requests
Retry-After: 42
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 0

{
  "status": "error",
  "message": "Too many requests, please try again later.",
  "retryAfter": 42
}`,
    },
    note:
      "Need more than 1,000 requests per 15 minutes for a bulk sync? Scale and Enterprise plans can raise the general tier — email support@codesk.lk with your workspace ID.",
  },
  {
    id: "endpoints",
    title: "Core endpoints",
    body: [
      "The table below lists the endpoints most integrations start with. Every path is relative to https://pos-api-v2.inzeedo.lk/api/v1. The permission column shows the required permission (or its accepted fallback).",
    ],
    table: {
      head: ["Method & path", "Permission", "Purpose"],
      rows: [
        [
          "GET /products",
          "product:view",
          "List products with variants, SKUs, barcodes, prices and stock",
        ],
        [
          "POST /products",
          "product:create",
          "Create a product (up to 10 images via images[] multipart field)",
        ],
        [
          "GET /products/barcode/:barcode",
          "product:view",
          "Resolve a scanned barcode to a variant — built for POS scanners",
        ],
        [
          "POST /products/import",
          "product:create",
          "Bulk import products from a CSV/Excel template",
        ],
        [
          "GET /sales",
          "sale:view (or invoice:view)",
          "List invoices, quotations and POS sales with filters",
        ],
        [
          "POST /sales",
          "sale:create",
          "Create a sale; the source field selects the channel capability check",
        ],
        [
          "POST /sales/:id/payments",
          "sale:create",
          "Record a payment against an existing sale",
        ],
        [
          "POST /sales/returns",
          "sale_return:create",
          "Create a sales return — stock returns to the original branch",
        ],
        [
          "GET /sales/invoice/:id/pdf",
          "invoice:view",
          "Download the tax-ready invoice PDF",
        ],
        [
          "GET /stocks",
          "stock:view",
          "Branch-level stock list for variants and batches",
        ],
        [
          "POST /stocks/adjust",
          "stock:adjust",
          "Post a stock adjustment (damage, count correction, write-off)",
        ],
        [
          "POST /stocks/transfers",
          "stock:transfer",
          "Create an inter-branch stock transfer (module: inventory_transfers)",
        ],
        [
          "GET /purchase-returns",
          "purchase_return:view",
          "List supplier returns with reasons and credit status",
        ],
        [
          "POST /purchase-returns",
          "purchase_return:create",
          "Return received goods to a supplier and reverse stock",
        ],
        [
          "GET /roles",
          "role:view",
          "List roles; GET /roles/permissions returns every permission key",
        ],
        [
          "GET /customers",
          "customer:view",
          "Customer master with credit limits and ledger balances",
        ],
        [
          "GET /reports/*",
          "report:view",
          "Sales, stock, financial and audit reports",
        ],
        [
          "GET /apps",
          "any signed-in user",
          "Apps Marketplace catalogue with install state per workspace",
        ],
      ],
    },
  },
  {
    id: "apps",
    title: "Apps API",
    body: [
      "The Apps Marketplace is itself an API. Apps are code-defined utilities that plug into a workspace — Shopify, WooCommerce, Daraz, WhatsApp, Text.lk, API & Webhooks and more — and their state lives per organization.",
    ],
    table: {
      head: ["Method & path", "Access", "Purpose"],
      rows: [
        ["GET /apps", "Signed-in employee", "Full catalogue with install/setup state"],
        ["GET /apps/:id", "Signed-in employee", "One app definition plus your workspace state"],
        ["GET /apps/workspaces", "Signed-in employee", "Active workspaces and capability flags"],
        [
          "POST /apps/:id/install",
          "Administrator",
          "Install the app (audit-logged)",
        ],
        [
          "POST /apps/:id/enable",
          "Administrator",
          "Turn a disabled app back on",
        ],
        ["POST /apps/:id/disable", "Administrator", "Pause an app without uninstalling"],
        [
          "POST /apps/:id/setup",
          "Administrator",
          "Save connection settings and mark setup complete",
        ],
      ],
    },
    note:
      "Reading the catalogue is open to any signed-in employee; changing state requires administrator rights and every action is written to the audit log.",
  },
  {
    id: "webhooks",
    title: "Webhooks",
    body: [
      "CoDesk speaks webhooks in both directions. Outbound webhooks push CRM automation events to your endpoint; inbound webhooks let Shopify, WooCommerce, WhatsApp and custom storefronts push orders into CoDesk.",
      "Outbound deliveries carry an HMAC-SHA256 signature so your server can verify authenticity, a X-Inzeedo-Event header naming the trigger, and an 8-second timeout. Endpoints that fail 10 consecutive deliveries are auto-paused so a dead receiver never floods your queue.",
    ],
    table: {
      head: ["Event", "Fires when"],
      rows: [
        ["lead_created", "A new lead lands (form, import, API or WhatsApp)"],
        ["lead_state_changed", "A lead moves state (new → qualified → won…)"],
        ["deal_created", "A deal is created in any pipeline"],
        ["deal_stage_changed", "A deal advances or regresses a pipeline stage"],
        ["deal_status_changed", "A deal's status changes (open, won, lost…)"],
        ["quote_created", "A quotation is issued"],
        ["quote_status_changed", "A quote is accepted, rejected or expired"],
        ["webhook_test", "Manual test fired from CRM settings"],
      ],
    },
    codes: [
      {
        label: "HTTP Request · Subscribe an endpoint",
        snippet: `curl -X POST "https://pos-api-v2.inzeedo.lk/api/v1/crm/integrations/webhooks" \\
  -H "Authorization: Bearer eyJhbGciOi…" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com/hooks/codesk",
    "events": ["lead_created", "deal_stage_changed"]
  }'

# Manage it later:
#   GET    /crm/integrations/webhooks          list
#   PATCH  /crm/integrations/webhooks/:id      update url / events / is_active
#   DELETE /crm/integrations/webhooks/:id      remove
#   POST   /crm/integrations/webhooks/:id/test send a webhook_test event`,
      },
      {
        label: "Webhook Payload · deal_stage_changed",
        snippet: `POST /hooks/codesk HTTP/1.1
Content-Type: application/json
X-Inzeedo-Event: deal_stage_changed
X-Inzeedo-Signature-256: sha256=3a7f9c…   # HMAC-SHA256 of the raw body

{
  "event": "deal_stage_changed",
  "organization_id": 41,
  "triggered_at": "2026-12-06T07:45:12.411Z",
  "deal": { "id": 88, "title": "Metro Mart — 40 van units", "status": "open" },
  "from": "Negotiation",
  "to": "Closed Won"
}`,
      },
      {
        label: "Node.js · Verify the signature",
        snippet: `import crypto from "node:crypto";

export function verifyCodesk(req, rawBody, secret) {
  const expected = "sha256=" + crypto
    .createHmac("sha256", secret)
    .update(rawBody)            // raw bytes, NOT the parsed object
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(req.headers["x-inzeedo-signature-256"] || "");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`,
      },
    ],
    note:
      "The signing secret is shown once when you create the endpoint. Inbound platform webhooks (Shopify, WooCommerce, WhatsApp) are documented step-by-step on the Webhooks page.",
  },
  {
    id: "errors",
    title: "Errors & status codes",
    body: [
      "Errors always return the envelope { status: \"error\", message }. Validation failures may include an errors object listing field-level problems.",
    ],
    table: {
      head: ["Code", "Cause", "Typical message"],
      rows: [
        ["400", "Validation failed / bad payload", "A valid http(s) endpoint URL is required"],
        ["401", "No or expired credentials", "Authentication required"],
        ["403", "Permission or module denied", "Access Denied: You do not have the required authority…"],
        ["404", "Not found in your organization", "Product not found"],
        ["409", "Duplicate / conflict", "A product with this barcode already exists"],
        ["413", "Payload too large", "Webhook body exceeds 1mb"],
        ["429", "Rate limited", "Too many requests, please try again later."],
        ["500", "Server error", "Unexpected server error — contact support with the request ID"],
      ],
    },
    code: {
      label: "Idempotency & retries",
      snippet: `// Safe retry pattern for POST endpoints:
// 1. Generate an idempotency key (UUID) per logical operation.
// 2. Retry on 429 (after Retry-After) and on 5xx with exponential backoff.
// 3. On 409, treat the operation as already applied and re-GET the resource.
// Webhook deliveries from CoDesk are at-least-once — de-duplicate on
// (event, organization_id, triggered_at) or an event id in your own store.`,
    },
  },
  {
    id: "sdks",
    title: "SDKs, sandboxes & support",
    body: [
      "The API is plain REST — any HTTP client works. Below is a minimal Node example using the built-in fetch, plus how to get sandbox credentials.",
    ],
    code: {
      label: "Node.js · First request",
      snippet: `const BASE = "https://pos-api-v2.inzeedo.lk/api/v1";

async function login(email, password) {
  const res = await fetch(\`\${BASE}/auth/login\`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (json.status !== "success") throw new Error(json.message);
  return json.data.accessToken; // { accessToken, refreshToken }
}

const token = await login("ops@yourcompany.lk", "••••••••");
const products = await fetch(\`\${BASE}/products?limit=5\`, {
  headers: { Authorization: \`Bearer \${token}\` },
}).then((r) => r.json());

console.log(products.data);`,
    },
    items: [
      {
        tag: "Sandbox",
        title: "Request sandbox credentials",
        detail:
          "Email support@codesk.lk with your workspace ID to receive sandbox tokens, sample payloads and the full OpenAPI spec.",
        href: `mailto:${SITE.salesEmail}?subject=API%20Sandbox%20Access`,
      },
      {
        tag: "Webhooks",
        title: "Webhook setup guides",
        detail:
          "Shopify, WooCommerce, WhatsApp, custom storefronts and outbound CRM events — step by step.",
        href: "/docs/webhooks",
      },
      {
        tag: "Marketplace",
        title: "Apps documentation",
        detail:
          "How apps are installed, gated by plan and connected — with per-app setup walkthroughs.",
        href: "/docs/apps",
      },
      {
        tag: "Status",
        title: "System status",
        detail:
          "How to report an issue, plus offline mode and maintenance windows.",
        href: "/status",
      },
    ],
  },
];

export default function DocsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Developers"
        title="API Documentation"
        metaLabel="REST API v1 · JSON · JWT & API keys · Webhooks"
        intro="Connect custom storefronts, BI dashboards, scanners and external software directly to CoDesk inventory, sales, purchases and accounting — with the same permissions your team already uses."
        heroActions={[
          {
            label: "Request API access",
            href: `mailto:${SITE.salesEmail}?subject=API%20Sandbox%20Access`,
            primary: true,
          },
          { label: "Webhook guides", href: "/docs/webhooks" },
          { label: "Apps docs", href: "/docs/apps" },
        ]}
        sections={sections}
        contactTitle="Building an integration?"
        contactBody={
          <>
            Email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            for full OpenAPI specifications, webhook test tools and sandbox
            tokens — or browse the{" "}
            <a href="/docs/webhooks">webhook guides</a> and{" "}
            <a href="/tutorials">tutorials</a> first.
          </>
        }
      />
    </>
  );
}
