import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Help Centre: POS, Printer & Stock Support",
  description:
    "Fix POS printer and receipt issues, stock differences, permission errors and offline sync, or reach the CoDesk support team directly.",
  path: "/help",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Help Centre",
      item: `${SITE.url}/help`,
    },
  ],
};

const sections = [
  {
    id: "getting-started",
    title: "Getting started",
    body: [
      "Every new CoDesk workspace includes guided setup for branches, tax rules, user roles and opening stock. Most teams go live within 48 hours.",
    ],
    items: [
      {
        tag: "01 · Setup",
        title: "Workspace & branch setup",
        detail:
          "Configure company details, LKR currency, VAT/SSCL settings and branch warehouses.",
        href: "/migration",
      },
      {
        tag: "02 · Learn",
        title: "Step-by-step tutorials",
        detail:
          "Eight guided walkthroughs: products, purchases, POS, inventory, permissions, accounting, CRM and payroll.",
        href: "/tutorials",
      },
      {
        tag: "03 · Import",
        title: "Products, customers & opening balances",
        detail:
          "Upload your Excel/CSV catalog or follow our structured Migration Guide.",
        href: "/migration",
      },
      {
        tag: "04 · Team",
        title: "Staff roles & permissions",
        detail:
          "Assign cashier, storekeeper, accountant and branch manager access in minutes.",
        href: "/tutorials/permissions",
      },
    ],
  },
  {
    id: "pos-trouble",
    title: "Sales & POS problems",
    body: ["The counter issues we hear most, and what actually fixes them."],
    faqs: [
      {
        q: "The receipt printer prints nothing (or garbage).",
        a: "Work outward from the hardware: print a test page from the OS first - if that fails, it's the driver/connection, not CoDesk. Then confirm the paper width matches the layout (80mm printers need the 80mm template in Report Layout settings), select the printer as the browser default, and allow the print popup for the CoDesk tab. A printer that prints the test page but not receipts is almost always a blocked popup or a wrong-width template.",
      },
      {
        q: "The barcode scanner doesn't find the product.",
        a: "Three checks: the barcode must be unique across the workspace and typed with no trailing spaces; the product must be active; and the POS must be on the branch holding the stock. If scanning works from the keyboard but not the scanner, the scanner is sending an extra terminator - switch it to send no terminator (or enable trim-on-input) so the search isn't left waiting for a character that never arrives.",
      },
      {
        q: "I need to reprint or email yesterday's receipt.",
        a: "Sales history → open the invoice → print or share. The invoice number is permanent and a reprint never creates a new sale. Thermal and A4 formats both follow your Report Layout settings.",
      },
      {
        q: "The shift won't close / the cash doesn't match.",
        a: "Closing a shift needs shift-management rights. Count the drawer again and enter the actual cash - the Z-report shows expected vs actual and records the variance. Your workspace may require a remark on any variance; enter the reason (till float short, change given in error) and retry. An unexplained variance is the thing to chase; a noted one is just bookkeeping.",
      },
      {
        q: "The internet dropped mid-bill. Did the sale go through?",
        a: "The POS is offline-first: billing continues locally and syncs when the connection returns, with conflict handling so stock isn't double-counted. After reconnection, check Sales history for the invoice and Inventory for the quantity - if something looks doubled, stop and raise a ticket before adjusting anything.",
      },
      {
        q: "The POS says 'Access Denied' when I try to bill.",
        a: "You need sale-create rights AND the POS access right, plus the POS module on your plan. Quotations and invoices are a separate module (B2B sales) - check both if office documents also fail. See the permissions tutorial for how keys and fallbacks work.",
      },
      {
        q: "I sold at the wrong price - can I edit the invoice?",
        a: "No. After payment, history is fixed: run a sales return against the invoice (refund, credit or exchange) instead of editing. Before payment, price edits need the price-edit right, which cashiers deliberately don't get by default.",
      },
    ],
  },
  {
    id: "stock-trouble",
    title: "Inventory & stock problems",
    body: ["Stock discrepancies are almost always one of these four causes."],
    faqs: [
      {
        q: "Why is my stock quantity wrong?",
        a: "Start with the branch - quantities are branch-specific, and the footer selector decides which branch you're looking at. Then check three places in order: unreceived or wrong-branch transfers, recent adjustments (each has a reason in the audit trail), and returns (sales returns add stock back to the sale's branch, not necessarily where you're standing). Only after those are clean should you correct with a stock adjustment - and always with a reason.",
      },
      {
        q: "The product shows stock but the POS says none.",
        a: "You're on a different branch than the stock sits in. Open Inventory → Stock and pick the branch holding the quantity, then transfer it to the counter's branch if needed (transfers module required).",
      },
      {
        q: "The transfer screen says the module isn't available.",
        a: "Transfers are gated by a plan module. Adjustments, batch edits and the stock list still work - contact support if you believe your plan includes transfers.",
      },
      {
        q: "A return says 'Insufficient stock in Batch …'.",
        a: "The batch you named holds less than you're returning - the error shows the batch, product and both quantities. Fix the quantity or pick the batch the goods actually came from. Returns can never drive stock negative; that's the guard working.",
      },
      {
        q: "The total and the batch sum disagree.",
        a: "They shouldn't - every CoDesk operation moves the aggregate and batches together. Raise a support ticket with the product and branch; do not hand-edit either layer.",
      },
    ],
  },
  {
    id: "access-trouble",
    title: "Login, users & permissions",
    body: ["Denial errors name the layer that failed - match the message to the fix."],
    faqs: [
      {
        q: "How do I reset my password?",
        a: "Use 'Forgot password' on the login screen. If you can't access your email, ask your organization admin to reset it from Users.",
      },
      {
        q: "I get 'Access Denied: You do not have the required authority…'.",
        a: "That's the permission layer: your role is missing the key for that action. Check whether a fallback key would cover it (e.g. broad purchase rights cover purchase returns), or ask an admin to grant the dedicated key. 'Access to this branch denied' is a different layer - you're operating on a branch you're not assigned to. 'Upgrade Required…' is the plan layer. Full walkthrough in the permissions tutorial.",
      },
      {
        q: "How do I switch branches?",
        a: "Your active branch is saved per device. Open any branch-scoped page (e.g. Inventory) and pick the branch from the selector - the footer always shows your current branch.",
      },
      {
        q: "How do I add a new user or change permissions?",
        a: "Go to Users, invite the member, assign branches and pick a role. Sensitive actions like role editing need an admin. Note: an admin can only grant permissions they hold themselves - privilege escalation is blocked by design.",
      },
      {
        q: "A user's sidebar is almost empty.",
        a: "They have a role without view permissions, or no branch assigned. Check both on the user record - an empty sidebar is configuration, not a broken login.",
      },
    ],
  },
  {
    id: "finance-trouble",
    title: "Accounting & payroll problems",
    faqs: [
      {
        q: "The ledger shows entries I didn't make.",
        a: "They're automatic: GRNs, sales, returns and payments post themselves. The source document (GRN number, sale number, payment reference) is on the entry - trace it back there rather than deleting anything.",
      },
      {
        q: "A journal entry won't save - balance or line errors.",
        a: "The entry must balance, with at least one debit and one credit; no line can carry both sides, a negative amount (flip to the opposite side) or a zero amount; and every account must be active and belong to your organization. The message names the exact line to fix, and nothing is written until it passes.",
      },
      {
        q: "Screens say 'Module Disabled: The Accounting Module is disabled…'.",
        a: "The organization-level accounting toggle is off. An admin enables it in organization settings - it's not a permissions problem.",
      },
      {
        q: "The payroll run is missing an employee.",
        a: "Only active employees with an assigned salary structure are pulled into a run. Fix the record, then recreate the run - runs are batches, not live queries.",
      },
      {
        q: "A posted journal is wrong.",
        a: "Reverse it and post a corrected entry - posted entries are never edited or deleted. Drafts, on the other hand, can be freely changed or removed.",
      },
    ],
  },
  {
    id: "integration-trouble",
    title: "Apps, webhooks & sync",
    faqs: [
      {
        q: "My webhook stopped delivering.",
        a: "Repeated failures pause a webhook automatically so a dead endpoint doesn't pile up errors. Fix the endpoint (it should return success quickly), then re-enable it from Integrations → Webhooks and send a test delivery.",
      },
      {
        q: "How do I verify a delivery is really from CoDesk?",
        a: "Every delivery is signed with your webhook's secret - shown once at creation. Verify the signature on your endpoint before trusting the payload; full instructions are in the webhook documentation.",
      },
      {
        q: "A Shopify/WooCommerce order didn't sync.",
        a: "Check the app connection first (Apps screen - reconnect if the store's credentials expired), then whether the order's status is one the integration maps. Failed inbound webhooks are logged with their reason; support can read the log for your store.",
      },
      {
        q: "Duplicate orders after reconnecting the store.",
        a: "Stop and raise a ticket before deleting anything - order references are matched to prevent double-counting, and hand-deletion breaks the match. Support will tell you which orders are safe to remove.",
      },
      {
        q: "Do integrations need special permissions?",
        a: "Connected apps run under the same checks as your login, and CRM webhook/API management needs the CRM manage right. See the permissions tutorial.",
      },
    ],
  },
  {
    id: "reporting-a-bug",
    title: "Reporting a bug or asking for help",
    body: [
      "Fastest first: the in-app ticket widget - submit from any page with screenshots, and replies land back in the app and your notifications.",
      `General & technical support: ${SITE.email} · Phone: ${SITE.phone} (Monday to Saturday, 8:30 AM - 6:30 PM IST).`,
      "Priority WhatsApp and dedicated account managers are included on Scale and Enterprise plans.",
    ],
    list: [
      "Your business name and the branch it happens on.",
      "What you clicked, in order, and what you expected vs what happened.",
      "The exact error message - copy it, don't paraphrase.",
      "A screenshot (or the page URL) and roughly what time it occurred.",
      "For tickets: pick the category (Bug, Sales & POS, Inventory, Accounting, Users & permissions, Slow/performance) and a priority - urgent is for counters that can't bill.",
    ],
    note:
      "Bug reports with a URL, reproduction steps and a screenshot resolve roughly twice as fast - the audit log tells us who did what, but only you can tell us what you were trying to do.",
  },
  {
    id: "resources",
    title: "Related resources",
    items: [
      {
        tag: "Learn",
        title: "Tutorials",
        detail: "Eight guided walkthroughs of real workflows, step by step.",
        href: "/tutorials",
      },
      {
        tag: "Answers",
        title: "Frequently Asked Questions",
        detail:
          "Detailed answers covering offline POS, hardware, VAT, EPF/ETF and LKR pricing.",
        href: "/faq",
      },
      {
        tag: "Onboarding",
        title: "Migration guide",
        detail:
          "Templates, validation and opening balances for moving from your old system.",
        href: "/migration",
      },
      {
        tag: "Developers",
        title: "Webhook & app docs",
        detail:
          "Connect custom storefronts, ERPs and automation tools.",
        href: "/docs/webhooks",
      },
    ],
  },
];

export default function HelpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Resources · Help Centre"
        title="Help Centre"
        metaLabel="Colombo support · Mon-Sat 8:30 AM - 6:30 PM IST"
        intro="Everything you need to set up CoDesk, train your branch staff, and fix what went wrong - real troubleshooting for the POS, stock, permissions, accounting and integrations, plus direct channels to a human in Colombo."
        heroActions={[
          { label: "Browse FAQ", href: "/faq", primary: true },
          { label: "Tutorials", href: "/tutorials" },
          { label: "Migration guide", href: "/migration" },
        ]}
        sections={sections}
      />
    </>
  );
}
