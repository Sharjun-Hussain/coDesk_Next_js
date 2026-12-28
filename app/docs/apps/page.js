import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Shopify, WooCommerce & Daraz Setup Docs",
  description:
    "Step-by-step setup for Shopify, WooCommerce, Daraz, WhatsApp, Text.lk and API apps in the CoDesk Apps Marketplace, including plans and connections.",
  path: "/docs/apps",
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
      name: "Apps",
      item: `${SITE.url}/docs/apps`,
    },
  ],
};

const sections = [
  {
    id: "overview",
    title: "What apps are",
    body: [
      "Apps are utilities and integrations that plug into a workspace - they are not the workspace itself. Shopify, WooCommerce, Daraz, WhatsApp, Text.lk, Chatwoot, web forms, live chat and the API & Webhooks layer are all apps.",
      "App definitions live in code (so shipping a new app needs no migration), while your install/setup state lives per organization. Each app declares which workspaces it appears in, which other apps it depends on, whether setup is required, and whether it supports single or multiple connections (two Shopify stores, three WhatsApp numbers).",
    ],
    table: {
      head: ["Field", "Meaning"],
      rows: [
        [
          "workspaces",
          "Where the app is discoverable - sales, inventory, crm, hrm, accounting",
        ],
        [
          "requiresWorkspaces",
          "ALL of these workspaces must be active for the app to install",
        ],
        [
          "requiresAnyWorkspace",
          "At least ONE of these must be active",
        ],
        ["requiresApps", "Other apps that must be installed first"],
        [
          "setup",
          "'required' means credentials must be verified; 'none' means it works as soon as it is on",
        ],
        ["connections", "'single' or 'multiple' configured accounts"],
        ["status", "'live' apps install today; 'coming_soon' are announced only"],
      ],
    },
  },
  {
    id: "lifecycle",
    title: "Install lifecycle",
    body: [
      "Reading the catalogue is open to every signed-in employee. Changing state requires administrator rights, and every action is audit-logged.",
    ],
    steps: [
      {
        title: "Discover",
        detail:
          "GET /api/v1/apps returns the full catalogue with your workspace's install state, or open Apps Marketplace in the sidebar.",
      },
      {
        title: "Install",
        detail:
          "POST /api/v1/apps/:id/install. The app's requirements are checked first - required workspaces active, prerequisite apps installed, plan features present. Long-standing customers keep working through legacy feature flags that derive install state without a reinstall.",
      },
      {
        title: "Setup",
        detail:
          "POST /api/v1/apps/:id/setup saves non-secret configuration and, where the app demands it, verifies credentials before marking setup complete.",
      },
      {
        title: "Enable / Disable",
        detail:
          "POST /api/v1/apps/:id/disable pauses the app without uninstalling; /enable brings it back. Changes propagate immediately to sidebar code, route guards and webhook handlers.",
      },
    ],
    codes: [
      {
        label: "HTTP Request · Browse and install",
        snippet: `# Catalogue (any signed-in employee)
curl "https://pos-api-v2.inzeedo.lk/api/v1/apps" \\
  -H "Authorization: Bearer eyJhbGciOi…"

# One app with your state
curl "https://pos-api-v2.inzeedo.lk/api/v1/apps/shopify" \\
  -H "Authorization: Bearer eyJhbGciOi…"

# Install / enable / disable / setup (administrator only, audit-logged)
curl -X POST "https://pos-api-v2.inzeedo.lk/api/v1/apps/shopify/install" \\
  -H "Authorization: Bearer eyJhbGciOi…"
curl -X POST "https://pos-api-v2.inzeedo.lk/api/v1/apps/shopify/setup" \\
  -H "Authorization: Bearer eyJhbGciOi…" \\
  -H "Content-Type: application/json" \\
  -d '{"store_domain":"your-store.myshopify.com","api_key":"…","api_secret":"…"}'`,
      },
      {
        label: "Response · GET /apps",
        snippet: `{
  "status": "success",
  "data": [
    {
      "id": "shopify",
      "name": "Shopify",
      "tagline": "Your store, connected.",
      "category": "commerce",
      "workspaces": ["sales", "inventory"],
      "setup": "required",
      "connections": "multiple",
      "status": "live",
      "features": [
        "Store connection and credentials",
        "Product and stock synchronisation",
        "Online order import",
        "Refund and cancellation sync"
      ]
    }
  ]
}`,
      },
    ],
    note:
      "Legacy migration: existing customers' organization flags (shopify_enabled, daraz_enabled, whatsapp_enabled, textlk_enabled…) are read as install state, so nothing needs a reinstall after an upgrade.",
  },
  {
    id: "catalogue",
    title: "The catalogue",
    body: [
      "Live apps you can install today, grouped by category.",
    ],
    table: {
      head: ["App", "Category", "What it does"],
      rows: [
        [
          "Shopify",
          "Sales channels",
          "Catalogue, stock and online orders synced both ways; refunds and cancellations included",
        ],
        [
          "WooCommerce",
          "Sales channels",
          "WordPress store connection with product/stock sync and order import",
        ],
        [
          "Daraz",
          "Sales channels",
          "Multiple Daraz stores with order and stock sync",
        ],
        [
          "Custom E-commerce",
          "Sales channels",
          "Your storefront via REST API keys and webhook endpoints",
        ],
        [
          "Postal & Dispatch",
          "Logistics",
          "Postal dispatch, shipping manifests and barcodes",
        ],
        [
          "WhatsApp Business",
          "Communication",
          "Receipts, order updates and a shared conversation inbox on your own number",
        ],
        [
          "Email",
          "Communication",
          "SMTP, Brevo, SendGrid, Amazon SES or Mailgun senders for invoices and campaigns",
        ],
        [
          "Text.lk",
          "Communication",
          "Sri Lankan SMS gateway: receipts, alerts, bulk campaigns, delivery reports",
        ],
        [
          "Chatwoot",
          "Communication",
          "Single sign-on into your shared support inbox",
        ],
        [
          "Google Calendar",
          "CRM",
          "Push CRM activities to a calendar, pull availability into the pipeline",
        ],
        [
          "LinkedIn",
          "CRM",
          "Import connections and keep social leads with the pipeline",
        ],
        [
          "Web Forms",
          "CRM",
          "Hosted forms that drop leads straight into the CRM inbox",
        ],
        [
          "Live Chat",
          "CRM",
          "Website chat widget converting visitors to leads",
        ],
        [
          "Web Visitors",
          "CRM",
          "First-party tracking snippet and known-visitor timelines",
        ],
        [
          "API & Webhooks",
          "Developer",
          "API keys, outbound webhooks and event subscriptions",
        ],
      ],
    },
    list: [
      "Coming soon (announced, not installable): Meta Lead Ads, Payment Gateway (PayHere/Stripe), Biometric Attendance, Payroll Bank File, E-Signature, Job Boards and Bank Feed.",
    ],
  },
  {
    id: "shopify-setup",
    title: "Setup · Shopify",
    body: ["Connect a Shopify store so products, stock and orders sync both ways."],
    steps: [
      {
        title: "Install the app",
        detail:
          "Apps Marketplace → Shopify → Install (requires sales and inventory workspaces).",
      },
      {
        title: "Enter store credentials",
        detail:
          "Setup needs your store domain (your-store.myshopify.com) plus an Admin API key/secret pair created in Shopify → Settings → Apps → Develop apps.",
      },
      {
        title: "Grant the scopes",
        detail:
          "The custom app needs read_products, write_products, read_inventory, read_orders and write_orders scopes.",
      },
      {
        title: "Subscribe the webhooks",
        detail:
          "Point orders/create, orders/paid, refunds/create and the returns/* topics at https://your-erp-domain/api/v1/webhooks/shopify - full details on the Webhooks page.",
      },
      {
        title: "Run the first sync",
        detail:
          "Products and stock pull in on connect; online orders from that moment land in the unified order book. Use Shopify → Sync to backfill.",
      },
    ],
    note:
      "Permissions required: shopify:view to read, shopify:configure to connect, shopify:sync to run syncs, shopify:orders:import to backfill orders.",
  },
  {
    id: "woocommerce-setup",
    title: "Setup · WooCommerce",
    body: ["Connect a WordPress/WooCommerce storefront without installing a plugin."],
    steps: [
      {
        title: "Install the app",
        detail:
          "Apps Marketplace → WooCommerce → Install (requires sales and inventory workspaces).",
      },
      {
        title: "Create REST credentials",
        detail:
          "WooCommerce → Settings → Advanced → REST API → Add key with Read/Write access to Orders, Products and Customers. Copy the consumer key and secret.",
      },
      {
        title: "Save the connection",
        detail:
          "Enter the store URL and the consumer key/secret in the WooCommerce integration page.",
      },
      {
        title: "Add the inbound webhook",
        detail:
          "WooCommerce → Settings → Advanced → Webhooks → Add: Topic 'Order created', delivery URL https://your-erp-domain/api/v1/webhooks/woocommerce, secret matching the one saved in CoDesk.",
      },
      {
        title: "Test with a real order",
        detail:
          "Place a test order in the store - it should appear in the CoDesk order book within seconds, with stock decremented.",
      },
    ],
  },
  {
    id: "daraz-setup",
    title: "Setup · Daraz",
    body: [
      "Daraz sells are signed with HMAC-SHA256 request signing (app_key, app_secret, timestamp, sign_method=sha256), so the connection needs three credentials from the Daraz Open Platform.",
    ],
    steps: [
      {
        title: "Register on Daraz Open Platform",
        detail:
          "Create a partner app to receive your app_key and app_secret, then generate an access token for the seller account.",
      },
      {
        title: "Install Daraz in CoDesk",
        detail:
          "Apps Marketplace → Daraz → Install. Multiple stores are supported - each connection is one Daraz seller account.",
      },
      {
        title: "Authorise the callback",
        detail:
          "Complete the OAuth callback (the Daraz connection page handles /integrations/daraz-v2/callback) so the access token is stored against your workspace.",
      },
      {
        title: "Sync products and enable order import",
        detail:
          "Push your catalogue to Daraz and subscribe to order events - marketplace orders land in the same order book as counter sales.",
      },
    ],
  },
  {
    id: "whatsapp-setup",
    title: "Setup · WhatsApp Business",
    body: [
      "WhatsApp runs on the Meta Cloud API. CoDesk stores the number, access token, verify token and app secret per workspace, and exposes the webhook at /api/v1/webhooks/whatsapp.",
    ],
    steps: [
      {
        title: "Create the Meta app",
        detail:
          "developers.facebook.com → Create app → Business type → add the WhatsApp product. Note the app ID, app secret and the temporary access token.",
      },
      {
        title: "Get a phone number",
        detail:
          "From the WhatsApp → API Setup panel, add your business number and the 6-digit code. The phone number ID becomes part of the configuration.",
      },
      {
        title: "Configure CoDesk",
        detail:
          "CRM → WhatsApp → Settings: paste the phone number ID, access token, your chosen verify token and the app secret. The connected-apps panel shows 'Connected' once the number is verified.",
      },
      {
        title: "Register the webhook",
        detail:
          "Meta → WhatsApp → Configuration → Webhook: callback URL https://your-erp-domain/api/v1/webhooks/whatsapp, verify token = the one you set above, subscribe to messages.",
      },
      {
        title: "Send a template message",
        detail:
          "Approve at least one message template in Meta, then send a receipt or order update from a customer profile to confirm end-to-end delivery.",
      },
    ],
    note:
      "The webhook handshake is GET verification first, then signed POSTs - X-Hub-Signature-256 is verified against your app secret on every delivery.",
  },
  {
    id: "textlk-setup",
    title: "Setup · Text.lk SMS",
    body: [
      "Text.lk is the Sri Lankan SMS gateway used for receipts, payment reminders and bulk campaigns.",
    ],
    steps: [
      {
        title: "Enable the app",
        detail:
          "Apps Marketplace → Text.lk → Install, then open Apps → Text.lk → Settings.",
      },
      {
        title: "Add your API token",
        detail:
          "Create an API token in your Text.lk account and paste it in - the connected-apps panel distinguishes 'Connected' from 'Enabled, API key missing'.",
      },
      {
        title: "Set the sender ID and contacts",
        detail:
          "Configure the sender ID, then sync contact groups so customers and leads are mailable.",
      },
      {
        title: "Send and measure",
        detail:
          "Use direct SMS for one-off receipts or bulk campaigns for promotions; delivery status reports stream back into the same screen.",
      },
    ],
  },
  {
    id: "custom-ecommerce-setup",
    title: "Setup · Custom E-commerce & API keys",
    body: [
      "The Custom E-commerce app and the API & Webhooks app are the developer-facing pair: one connects your storefront, the other issues credentials and event subscriptions.",
    ],
    steps: [
      {
        title: "Install API & Webhooks",
        detail:
          "Apps Marketplace → API & Webhooks → Install. It appears in any of sales, inventory, accounting or crm workspaces.",
      },
      {
        title: "Issue an API key",
        detail:
          "CRM → Settings → Integrations → API keys → Create. The crm_live_… secret is shown exactly once; only its SHA-256 hash is stored. Keys inherit the creator's live permissions.",
      },
      {
        title: "Subscribe webhook events",
        detail:
          "In the same screen add your endpoint URL and pick events - full guide on the Webhooks page.",
      },
      {
        title: "Install Custom E-commerce",
        detail:
          "Enter your storefront's api_url and the shared webhook token. CoDesk verifies incoming orders against it and pushes inventory back to your /api/webhooks/pos-inventory-sync endpoint.",
      },
      {
        title: "Push your first order",
        detail:
          "POST to /api/v1/webhooks/custom-ecommerce/order-created with the store token - the order, customer and ledger entries are created exactly like a POS sale.",
      },
    ],
    note:
      "Outbound webhook URLs are SSRF-guarded at create time AND at send time: private ranges, loopback, link-local addresses, blocked ports and credentials-in-URL are rejected.",
  },
  {
    id: "apps-api",
    title: "Apps API reference",
    body: [
      "All paths relative to https://pos-api-v2.inzeedo.lk/api/v1. The catalogue is read-only for regular employees; state changes require an administrator.",
    ],
    table: {
      head: ["Method & path", "Access", "Purpose"],
      rows: [
        ["GET /apps", "Any signed-in employee", "Full catalogue with install/setup state"],
        ["GET /apps/:id", "Any signed-in employee", "One app definition + your state"],
        [
          "GET /apps/workspaces",
          "Any signed-in employee",
          "Active workspaces and capability flags",
        ],
        ["POST /apps/:id/install", "Administrator", "Install (requirements checked, audit-logged)"],
        ["POST /apps/:id/enable", "Administrator", "Re-enable a disabled app"],
        ["POST /apps/:id/disable", "Administrator", "Pause without uninstalling"],
        ["POST /apps/:id/setup", "Administrator", "Save config, verify credentials, mark complete"],
        [
          "GET /crm/integrations/connected",
          "crm:view",
          "Live inventory of connected surfaces (WhatsApp, senders, forms, keys…)",
        ],
      ],
    },
  },
  {
    id: "more",
    title: "Related resources",
    items: [
      {
        tag: "Reference",
        title: "REST API documentation",
        detail: "Auth, rate limits, endpoint tables, errors and SDK examples.",
        href: "/docs",
      },
      {
        tag: "Developers",
        title: "Webhook documentation",
        detail:
          "Outbound event subscriptions plus Shopify, WooCommerce, WhatsApp and lead-capture setup.",
        href: "/docs/webhooks",
      },
      {
        tag: "Tutorials",
        title: "Step-by-step tutorials",
        detail: "Create products, purchases, returns and configure permissions.",
        href: "/tutorials",
      },
      {
        tag: "Help",
        title: "Help Centre",
        detail: "Common issues, troubleshooting and direct support channels.",
        href: "/help",
      },
    ],
  },
];

export default function AppsDocPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Developers · Apps"
        title="Apps Documentation"
        metaLabel="Marketplace lifecycle · Shopify · WooCommerce · Daraz · WhatsApp · Text.lk"
        intro="How apps install, gate by plan and connect to your workspace - with step-by-step setup for every live integration in the marketplace."
        heroActions={[
          { label: "API reference", href: "/docs", primary: true },
          { label: "Webhook guides", href: "/docs/webhooks" },
          { label: "Help Centre", href: "/help" },
        ]}
        sections={sections}
        contactTitle="Need an app configured?"
        contactBody={
          <>
            Our Colombo team connects stores and gateways as part of onboarding -
            email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            or start with the <a href="/tutorials">tutorials</a>.
          </>
        }
      />
    </>
  );
}
