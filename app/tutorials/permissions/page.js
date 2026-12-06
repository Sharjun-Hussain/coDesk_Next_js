import ResourcePage from "@/components/ResourcePage";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Tutorial · Roles & permissions — how access really works",
  description:
    "Understand CoDesk's permission model end to end: module:action keys, wildcards, fallback permissions, branch scoping, module gates, capability checks and how the UI hides what the server rejects.",
  alternates: { canonical: "/tutorials/permissions" },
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
      name: "Roles & permissions",
      item: `${SITE.url}/tutorials/permissions`,
    },
  ],
};

const sections = [
  {
    id: "model",
    title: "The model in one screen",
    body: [
      "Access in CoDesk is decided in layers. Every action passes through all of them — the first failure wins, and the error you see tells you which layer said no:",
    ],
    steps: [
      {
        title: "1 · Login",
        detail:
          "You must be signed in. Sessions are per-app — a distributor-app login only reaches distributor screens.",
      },
      {
        title: "2 · Branch access",
        detail:
          "You can only operate on branches you're assigned to, unless your role grants cross-branch access. Failure: 'Access to this branch denied'.",
      },
      {
        title: "3 · Permission check",
        detail:
          "Does your role hold the needed key (or a wildcard/fallback that covers it)? Failure: 'Access Denied: You do not have the required authority to perform this action.'",
      },
      {
        title: "4 · Module gate (plan)",
        detail:
          "Is the feature module enabled for your organization? Failure: 'Upgrade Required: The … module is not included in your current plan.'",
      },
      {
        title: "5 · Capability / channel checks",
        detail:
          "Industry and sales-model capabilities can further restrict what's allowed — a POS-only workspace can't create B2B quotations, for example.",
      },
    ],
    note:
      "Read the error message carefully: 'Access Denied' = a role problem, 'Access to this branch denied' = a branch problem, 'Upgrade Required' = a plan problem. They are fixed in three different places.",
  },
  {
    id: "keys",
    title: "Permission keys: module:action",
    body: [
      "Every permission is a string of the form module:action. The catalogue is seeded once and shown in Settings → Roles & permissions when you build a role.",
    ],
    table: {
      head: ["Module", "Actions", "Examples"],
      rows: [
        ["product", "view · create · edit · delete · price_edit · variant_status", "Price changes have their own key, separate from general editing"],
        ["purchase / purchase_return", "view · create · edit · delete", "Purchase-return keys fall back to purchase keys"],
        ["sale / sale_return", "view · create · edit · delete", "Sale-return keys fall back to sale keys"],
        ["stock", "view · edit · adjust · transfer", "Adjust and transfer have dedicated keys with stock-edit fallback"],
        ["journal / payment / bill", "view · create · post · reverse · allocate · manage", "Accounting granularity — posting and reversing are separate rights"],
        ["crm_leads / crm_deals / …", "view · create · edit · delete · assign · import · export", "Least-privilege CRM; crm:view / crm:manage are the full-access keys"],
        ["role / user", "view · create · edit · delete", "Managing access itself"],
        ["system / settings", "settings:general:update, system:audit_log, system:maintenance", "Underscores inside the module part are normal"],
      ],
    },
    list: [
      "Wildcards: a full '*' key grants everything; 'module:*' grants every action whose key starts with 'module:' — so purchase:* covers purchase:view/create/edit/delete but NOT purchase_return:view (the module part differs).",
      "The Super Admin role bypasses permission checks entirely (and branch checks, and module gates).",
      "A special permission named 'Cross Branch Access' unlocks all branches.",
    ],
  },
  {
    id: "fallbacks",
    title: "Fallback permissions (why a 'missing' key still works)",
    body: [
      "Several screens accept a dedicated key OR a broader legacy key. This is deliberate: existing roles with broad purchase or sale rights keep working after granular keys shipped.",
    ],
    table: {
      head: ["Accepted (any of)", "Meaning"],
      rows: [
        ["purchase_return rights or purchase rights", "Returns viewable by purchase roles"],
        ["sale_return rights or sale rights", "Sales returns inherit sale rights"],
        ["adjust stock or edit stock", "Stock editors can adjust without the dedicated key"],
        ["transfer stock or edit stock", "Same for transfers"],
        ["account:view or finance:view", "Accounting reads for finance roles"],
        ["employee rights or user rights", "HR screens via either key family"],
      ],
    },
    note:
      "Rule of thumb: granting the broad legacy key makes everything underneath work. If you want separation, grant only the dedicated keys — and remember that some screens accept 'any of' two keys while others require an exact key.",
  },
  {
    id: "roles",
    title: "Build a role (the UI way)",
    body: [
      "Settings → Roles & permissions (browsing needs the view-roles right; creating needs create-roles).",
    ],
    steps: [
      {
        title: "Create the role",
        detail:
          "New role → name it, describe it, then tick the permissions from the catalogue. Start from a template if one matches and subtract what you don't want.",
      },
      {
        title: "Scope rule for non-Super-Admins",
        detail:
          "You can only assign permissions you yourself hold. Trying to grant more than you have is rejected — privilege escalation is blocked at role create and role update.",
      },
      {
        title: "Assign users",
        detail:
          "Users carry roles; permissions are the union across all of a user's roles. A user in both 'Cashier' and 'Storekeeper' gets both sets.",
      },
      {
        title: "Verify with a test login",
        detail:
          "The fastest audit: log in as the new role and click through. What the sidebar hides is what the server will also reject — the UI uses the same keys.",
      },
    ],
    note:
      "Example · Storekeeper: name it, describe it as 'Receives stock, adjusts counts, no pricing or accounting', tick view/create products, view stock, adjust stock, transfer stock, view/create purchases and purchase returns — and leave price editing, accounting, roles and settings unticked. Assign it to warehouse staff and have one of them test a login before rolling out.",
  },
  {
    id: "branch",
    title: "Branch scoping — the second axis",
    body: [
      "Permissions answer 'what'; branch access answers 'where'. Both must pass.",
    ],
    list: [
      "Every branch-scoped screen checks branch access before permissions.",
      "The branch selector names the branch you're operating on. If you don't pick one, you default to your assigned branch (or Main Branch if you have cross-branch access).",
      "Cross-branch access is granted by: Super Admin / Organization Admin role, a full wildcard permission, 'branch:*', or the 'Cross Branch Access' permission.",
      "Without it, operating on someone else's branch fails with 'Access to this branch denied' — even if your module permissions are perfect.",
      "Lists additionally filter rows to your branches, so you won't even see other branches' data.",
    ],
    note:
      "A user with no assigned branch and no cross-branch access gets 'No branch assigned to this user'. Fix it in the user record — this is configuration, not something a role can grant.",
  },
  {
    id: "frontend",
    title: "How the UI decides what to show",
    body: [
      "The interface mirrors the server's rules exactly, so screens and backend agree:",
    ],
    list: [
      "Menus, buttons and columns appear only when your effective permissions include the matching key.",
      "The same wildcard rules apply: a full-access key or a module wildcard matches everything in that module, and Super Admin matches everything.",
      "Screens that accept 'any of' two keys show if you hold either — that's why returns appear for roles that only have purchase rights.",
      "Column-level fields (cost price, margins) hide without the view-cost right.",
      "Hiding is UX, not security — the server re-checks everything, so a forced request still gets denied.",
    ],
  },
  {
    id: "deny",
    title: "Troubleshooting an 'Access Denied'",
    body: ["Work down this list — it maps to the check order:"],
    steps: [
      {
        title: "Which error exactly?",
        detail:
          "'Access Denied: You do not have the required authority…' = permission layer. 'Access to this branch denied' = branch layer. 'Upgrade Required…' = plan/module layer. 'Module Disabled: The Accounting Module is disabled…' = organization accounting toggle.",
      },
      {
        title: "Check the user's effective permissions",
        detail:
          "Union across all roles, wildcards included. A role that looks right individually may be missing the key when you inspect the user.",
      },
      {
        title: "Check the fallback direction",
        detail:
          "Dedicated key missing but broad key present? That works on the screens that accept alternatives. Broad key missing but dedicated present? Only works where the dedicated key is accepted.",
      },
      {
        title: "Check branch and module",
        detail:
          "Wrong branch or a plan-gated module produce their own errors — don't chase roles for those.",
      },
      {
        title: "Still stuck?",
        detail:
          "Audit logs record the actor and action; support can trace the exact denial with your user and screen.",
      },
    ],
    faqs: [
      {
        q: "I created a role but the user sees nothing.",
        a: "Permissions load from roles per session — make sure the user actually has the role, and that a branch is assigned. An empty sidebar usually means missing view permissions rather than a login problem.",
      },
      {
        q: "Can a non-Super-Admin create an admin role?",
        a: "No. Role create and update only allow assigning permissions the creator themselves holds — an ordinary admin can't mint a role with keys they don't have. Only Super Admin can assign anything.",
      },
      {
        q: "Do permissions apply to integrations and webhooks too?",
        a: "Yes — connected apps and integrations run under the same checks as your login. Webhook delivery itself is a separate concern (signed and verified) — see the webhooks docs.",
      },
      {
        q: "What's the difference between permission and capability?",
        a: "Permissions are role grants (you decide them). Capabilities are tenant-level features resolved from industry profile, plan and sales model (CoDesk decides them) — e.g. whether POS or B2B channels exist for your organization at all.",
      },
    ],
  },
  {
    id: "next",
    title: "What's next",
    items: [
      {
        tag: "Tutorial 04",
        title: "Inventory",
        detail: "View, adjust and transfer rights in practice.",
        href: "/tutorials/inventory",
      },
      {
        tag: "Tutorial 06",
        title: "Accounting",
        detail: "Post and reverse as separate rights.",
        href: "/tutorials/accounting",
      },
      {
        tag: "Help",
        title: "Help centre",
        detail: "Common 'permission denied' cases and fixes.",
        href: "/help",
      },
      {
        tag: "Tutorial 08",
        title: "HRM & payroll",
        detail: "Employee and user rights in the people module.",
        href: "/tutorials/hrm",
      },
    ],
  },
];

export default function PermissionsTutorial() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        eyebrow="Tutorials · 05 · Access control"
        title="Roles & permissions, fully explained"
        metaLabel="module:action keys → wildcards → fallbacks → branch → plan → capability"
        intro="One denial error, five possible causes. This tutorial walks the exact check chain CoDesk runs on every action — login, branch access, permission keys with their fallbacks, plan module gates and tenant capabilities — so you can grant the right thing the first time and diagnose denials in seconds."
        heroActions={[
          { label: "All tutorials", href: "/tutorials", primary: true },
          { label: "Next: Accounting", href: "/tutorials/accounting" },
        ]}
        sections={sections}
        contactTitle="Designing a role structure?"
        contactBody={
          <>
            We set up roles for finance, warehouse and counter staff during
            onboarding — email <a href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a>{" "}
            or work through the <a href="/tutorials">tutorials</a> in order.
          </>
        }
      />
    </>
  );
}
