/**
 * CoDesk marketing site — single source of content.
 *
 * Product truth: CoDesk has four core modules (Sales, CRM, HRM, Accounting),
 * an Apps Marketplace (Shopify, WooCommerce, Daraz, custom e-commerce and
 * more), and two mobile apps — CoDesk Sales and CoDesk DMS.
 *
 * NOTE: Metrics, client names and testimonials below are illustrative
 * placeholders for the demo build. Replace them with verified figures and
 * approved customer quotes before publishing.
 */

export const SITE = {
  name: "CoDesk",
  legalName: "Inzeedo (PVT) Ltd",
  url: "https://codesk.app",
  tagline: "All-in-one Cloud ERP, POS, Accounting, CRM & HR Software.",
  description:
    "All-in-one cloud ERP for growing businesses worldwide. Manage POS, sales, inventory, CRM, HR & payroll (EPF/ETF), and VAT-ready accounting—with Shopify, WooCommerce & Daraz sync.",
  appUrl: "https://app.codesk.app",
  email: "support@codesk.lk",
  salesEmail: "support@codesk.lk",
  phone: "+94785706441",
  address: "Level 12, Orion City, Colombo 09, Sri Lanka",
  playStore: {
    sales: "https://play.google.com/store/apps/details?id=com.inzeedo.erp",
    distributor:
      "https://play.google.com/store/apps/details?id=com.inzeedo.erp.distributor",
  },
  social: {
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
    youtube: "https://www.youtube.com/",
  },
};

/**
 * Core module pages — shown in the header "Core" dropdown, the footer
 * Product column and linked from the product pages themselves.
 */
export const CORE_MENU = [
  {
    id: "sales",
    label: "Sales",
    href: "/core/sales",
    blurb: "POS, orders, inventory & receipts",
  },
  {
    id: "accounting",
    label: "Accounting",
    href: "/core/accounting",
    blurb: "Auto-posting books, VAT & reports",
  },
  {
    id: "crm",
    label: "CRM",
    href: "/core/crm",
    blurb: "Leads, pipelines & quotations",
  },
  {
    id: "hrm",
    label: "HRM",
    href: "/core/hrm",
    blurb: "Attendance, shifts & EPF/ETF payroll",
  },
];

export const NAV = [
  { label: "Platform", href: "#platform" },
  { label: "Core", href: "#modules", children: CORE_MENU },
  { label: "Industries", href: "#industries" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Why CoDesk", href: "#why" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const CLIENTS = [
  "Foreign Emporium",
  "Jannah Marketing (PVT) Ltd",
  "Sunstar",
  "Zoom Max (PVT) Ltd",
  "Gro Clean",
  "Coco Tree",
];

export const STATS = [
  {
    value: 2400,
    suffix: "+",
    label: "Businesses run on CoDesk",
    detail: "Retail, distribution & manufacturing",
  },
  {
    value: 18,
    suffix: "M+",
    label: "Transactions every month",
    detail: "Processed across 41 countries",
  },
  {
    value: 99.99,
    suffix: "%",
    label: "Platform uptime",
    detail: "Measured over the last 12 months",
    decimals: 2,
  },
  {
    value: 6,
    suffix: "+",
    label: "Sales channels, one workspace",
    detail: "Counter, web, marketplace & mobile",
  },
];

export const PAINS = [
  {
    number: "01",
    problem: "Orders live in five dashboards.",
    title: "Every sale. Every channel. One view.",
    body: "Counter sales, Shopify, WooCommerce, Daraz and custom storefronts land in one order queue. Stock, payments and customer history update everywhere — without a single export.",
    stat: "6",
    statLabel: "channels, one workspace",
  },
  {
    number: "02",
    problem: "Month-end takes a week.",
    title: "Accounts that update themselves.",
    body: "Every sale, purchase and payment posts to your ledger automatically. Walk into month-end with your accounts already reconciled.",
    stat: "6 days",
    statLabel: "saved every month",
  },
  {
    number: "03",
    problem: "Customer history is scattered.",
    title: "One customer. Every conversation.",
    body: "Leads, quotes, orders, WhatsApp threads and support tickets sit on one profile — so sales and support see the same story before they reply.",
    stat: "1",
    statLabel: "profile per customer",
  },
];

export const FEATURES = [
  {
    id: "sales",
    icon: "receipt",
    tag: "Sales",
    title: "Every sale. Every channel. One queue.",
    body: "Ring up the counter, take a field order or pull in a Shopify, WooCommerce or Daraz sale — all into one order book.",
    bullets: ["POS & offline billing", "Marketplace orders", "Returns & exchanges"],
    size: "wide",
  },
  {
    id: "crm",
    icon: "users",
    tag: "CRM",
    title: "Know the customer behind every order.",
    body: "Leads, deals, quotes and conversations on one profile. Follow up before the trail goes cold.",
    bullets: ["Pipeline & leads", "WhatsApp & email", "Quotes & tickets"],
    size: "tall",
  },
  {
    id: "hrm",
    icon: "idcard",
    tag: "HRM",
    title: "From shift to payslip, without the spreadsheet.",
    body: "Attendance, leave, shifts and payroll connected to the people who earn the revenue.",
    bullets: ["Attendance & shifts", "Leave & payroll", "Performance"],
    size: "third",
  },
  {
    id: "accounting",
    icon: "chart",
    tag: "Accounting",
    title: "Books that close themselves.",
    body: "A full general ledger, tax-ready reports and cash-flow clarity without a single manual journal.",
    bullets: ["Auto-posting", "Tax ready", "Multi-currency"],
    size: "third",
  },
  {
    id: "marketplace",
    icon: "globe",
    tag: "Apps Marketplace",
    title: "Plug in the tools you already sell on.",
    body: "Shopify, WooCommerce, Daraz and custom storefronts sync products, stock and orders. One marketplace for every channel.",
    bullets: ["Shopify", "WooCommerce", "Daraz", "Custom API"],
    size: "third",
  },
  {
    id: "intelligence",
    icon: "spark",
    tag: "CoDesk Intelligence",
    title: "The next problem, spotted early.",
    body: "Demand forecasts, margin leaks and stock-out risks surfaced before they cost you a sale.",
    bullets: ["Demand forecast", "Margin alerts", "Anomaly detection"],
    size: "wide",
  },
];

export const MODULES = [
  {
    id: "sales",
    index: "01",
    label: "Sales",
    title: "Every sale. Every channel. One truth.",
    body: "Ring up the counter, take a field order or pull in a marketplace sale. Stock, payments and customer history update everywhere — instantly.",
    points: [
      "POS, quotations and invoices",
      "Shopify, WooCommerce & Daraz orders",
      "Returns and split payments",
    ],
    visual: "pos",
  },
  {
    id: "crm",
    index: "02",
    label: "CRM",
    title: "Know the customer behind every order.",
    body: "Leads, deals, quotes and conversations live on one profile, connected to the orders they actually place.",
    points: [
      "Pipelines, leads and deals",
      "Quotes, tickets and follow-ups",
      "WhatsApp, email and SMS threads",
    ],
    visual: "crm",
  },
  {
    id: "hrm",
    index: "03",
    label: "HRM",
    title: "From shift to payslip, in one system.",
    body: "Attendance, leave, shifts and payroll connected to the people behind the numbers — no spreadsheets, no re-keying.",
    points: [
      "Attendance, shifts and leave",
      "Payroll and statutory inputs",
      "Employee documents and contracts",
    ],
    visual: "people",
  },
  {
    id: "accounting",
    index: "04",
    label: "Accounting",
    title: "Close the month before it starts.",
    body: "A complete double-entry ledger that posts itself from sales, purchases and payments. Cash flow, P&L, balance sheet and tax — always current.",
    points: [
      "Automatic journals from every transaction",
      "Receivables, payables and cheques",
      "Tax-ready multi-currency reports",
    ],
    visual: "books",
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Connect your data",
    body: "Import products, customers, suppliers and opening balances from Excel or your current system. We do the heavy lifting with you.",
    meta: "Day 1",
  },
  {
    number: "02",
    title: "Configure your operation",
    body: "Set locations, taxes, roles, receipts and sales channels — Shopify, WooCommerce, Daraz or your own storefront. A specialist tailors the workspace to how you actually work.",
    meta: "20 minutes",
  },
  {
    number: "03",
    title: "Run everything",
    body: "Train your team in a live sandbox, then go live. Sales, CRM, HRM and accounting in one place from day one.",
    meta: "Go live",
  },
];

export const INTEGRATIONS = [
  { name: "Shopify", category: "Commerce" },
  { name: "WooCommerce", category: "Commerce" },
  { name: "Daraz", category: "Marketplace" },
  { name: "Custom Store", category: "Storefront" },
  { name: "WhatsApp", category: "Messaging" },
  { name: "Text.lk", category: "SMS" },
  { name: "Chatwoot", category: "Support" },
  { name: "API & Webhooks", category: "Developer" },
];

export const MOBILE_APPS = [
  {
    id: "sales",
    name: "CoDesk Sales",
    label: "Sales app",
    body: "Take orders, check stock, collect payments and follow up with customers from the floor or the road.",
    points: [
      "Offline-first POS & order booking",
      "Live stock and customer history",
      "Receipts by print, email or SMS",
    ],
    screenKicker: "Field sales · Today",
    playStore: SITE.playStore.sales,
  },
  {
    id: "dms",
    name: "CoDesk DMS",
    label: "Distributor app",
    body: "Give distributors catalog, route sales, shop orders, credit ledgers, invoices and deliveries in one app.",
    points: [
      "Route sales & van orders",
      "Shop credit ledgers",
      "Invoices, payments & delivery",
    ],
    screenKicker: "Route R1 · Colombo North",
    playStore: SITE.playStore.distributor,
  },
];

export const INDUSTRIES = [
  {
    id: "pharmacy",
    name: "Pharmacy & healthcare",
    short: "Pharmacy",
    tag: "Batch, expiry & counter control",
    icon: "pharmacy",
    number: "01",
    headline: "Counter speed, with pharmacy-grade stock control.",
    body: "Bill walk-ins and prescriptions at barcode speed while batch numbers, expiry dates and branch stock stay accurate. Near-expiry warnings and supplier returns are built into the daily workflow.",
    points: [
      "Batch, expiry & near-expiry alerts",
      "Prescription-ready counter billing",
      "Supplier returns & branch transfers",
    ],
    modules: ["Sales", "Accounting", "CRM"],
    flow: [
      { label: "Purchase", note: "Supplier orders & GRN" },
      { label: "Batch intake", note: "Batch, expiry & pricing" },
      { label: "Counter sale", note: "Barcode billing" },
      { label: "Expiry control", note: "Returns & alerts" },
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    short: "Manufacturing",
    tag: "BOM, production & batch costing",
    icon: "manufacturing",
    number: "02",
    headline: "From raw material to finished goods, in one system.",
    body: "Plan production against real stock, cost every batch from its BOM, and move finished goods to warehouses or branches without spreadsheet reconciliation.",
    points: [
      "BOMs, production orders & work-in-progress",
      "Raw material, WIP & finished goods stock",
      "Batch costing & factory-to-branch transfers",
    ],
    modules: ["Sales", "Accounting", "HRM"],
    flow: [
      { label: "BOM", note: "Recipe & costing" },
      { label: "Production", note: "Orders & work-in-progress" },
      { label: "Quality", note: "Batch checks" },
      { label: "Dispatch", note: "Warehouse transfer" },
    ],
  },
  {
    id: "distribution",
    name: "Distribution & route sales",
    short: "Distribution",
    tag: "Route sales, credit & delivery",
    icon: "distribution",
    number: "03",
    headline: "Run the depot and the route from the same numbers.",
    body: "Give distributors live van stock, route sales, shop credit limits and delivery proof, while the office sees every order, invoice and collection as it happens.",
    points: [
      "Route & van sales with CoDesk DMS",
      "Shop credit limits, aging & collections",
      "Warehouse transfers & proof of delivery",
    ],
    modules: ["Sales", "CRM", "Accounting"],
    flow: [
      { label: "Order", note: "Shop orders & credit" },
      { label: "Load van", note: "Route & van stock" },
      { label: "Deliver", note: "Proof of delivery" },
      { label: "Collect", note: "Payments & ledger" },
    ],
  },
  {
    id: "retail",
    name: "Retail & supermarkets",
    short: "Retail",
    tag: "Offline POS, stock & margin",
    icon: "retail",
    number: "04",
    headline: "Sell at counter speed — even when the internet drops.",
    body: "Offline-first POS, barcode billing, multi-branch stock and daily margin reports keep queues moving and shelves replenished across every outlet.",
    points: [
      "Offline-first POS & barcode billing",
      "Multi-branch stock & replenishment",
      "Daily sales, margin & stock reports",
    ],
    modules: ["Sales", "Accounting", "HRM"],
    flow: [
      { label: "Receive", note: "Stock intake" },
      { label: "Shelf", note: "Branch transfer" },
      { label: "Sell", note: "Offline POS" },
      { label: "Replenish", note: "Low-stock alerts" },
    ],
  },
  {
    id: "ecommerce",
    name: "E-commerce & marketplaces",
    short: "E-commerce",
    tag: "Shopify, WooCommerce & Daraz",
    icon: "ecommerce",
    number: "05",
    headline: "One order book for web, marketplace and counter.",
    body: "Connect Shopify, WooCommerce, Daraz and your own storefront. Products, prices, stock and orders sync both ways, so every channel sells the same truth.",
    points: [
      "2-way product & stock sync",
      "Unified order queue & fulfilment",
      "Returns, exchanges & channel reconciliation",
    ],
    modules: ["Sales", "CRM", "Accounting"],
    flow: [
      { label: "Sync", note: "Catalog & stock" },
      { label: "Order", note: "Channel intake" },
      { label: "Fulfil", note: "Pick, pack & ship" },
      { label: "Return", note: "Exchanges & credit" },
    ],
  },
  {
    id: "wholesale",
    name: "Wholesale & trading",
    short: "Wholesale",
    tag: "Credit limits, aging & pricing",
    icon: "wholesale",
    number: "06",
    headline: "Quote, credit and supply without the ledger drift.",
    body: "Handle price lists, credit sales, partial deliveries and receivables with a clear view of every customer, invoice and outstanding balance.",
    points: [
      "Customer price lists & quotations",
      "Credit limits, aging & statements",
      "Partial deliveries & receivable tracking",
    ],
    modules: ["Sales", "Accounting", "CRM"],
    flow: [
      { label: "Quote", note: "Price lists" },
      { label: "Credit", note: "Limit check" },
      { label: "Supply", note: "Invoice & delivery" },
      { label: "Statement", note: "Aging & collection" },
    ],
  },
];

export const TESTIMONIALS = [
  {
    sector: "Distribution",
    modules: "Sales · Accounting",
    quote:
      "We run the counter, Shopify and Daraz from one order book. For the first time, our stock report, sales report and bank balance match every evening.",
    name: "Dilshan Perera",
    role: "Chief Operating Officer",
    company: "Northline Distribution",
    initials: "DP",
    metric: "6 channels",
    metricLabel: "synced in one order book",
  },
  {
    sector: "Multi-store retail",
    modules: "Accounting · POS",
    quote:
      "Month-end reconciliation used to take our finance team six full days. Now every sale and expense posts automatically — we close in an afternoon.",
    name: "Ayesha Fernando",
    role: "Founder & Managing Director",
    company: "Metro Mart",
    initials: "AF",
    metric: "6 days",
    metricLabel: "saved every month-end",
  },
  {
    sector: "Manufacturing",
    modules: "DMS · Inventory",
    quote:
      "Sales, stores and accounts finally work from live numbers. Our field distributors book orders in CoDesk DMS and dispatch sees it the same second.",
    name: "Ravi Kumar",
    role: "Plant Director",
    company: "Vertex Manufacturing",
    initials: "RK",
    metric: "32%",
    metricLabel: "less dead stock in 90 days",
  },
];

export const PLANS = [
  {
    name: "Launch",
    kicker: "Basic POS & stock for single stores",
    monthly: 7500,
    annual: 6000,
    limits: "1 branch · 3 users included",
    extraBranch: "Rs 2,500 / extra branch",
    extraUser: "Rs 800 / extra member",
    cta: "Start free trial",
    features: [
      "1 branch · 3 team members included",
      "Basic offline-first POS & thermal receipts",
      "Single-store inventory & low-stock alerts",
      "Basic customer records & bill history",
      "Daily sales & stock summary reports",
      "Phone & email support",
    ],
  },
  {
    name: "Scale",
    kicker: "Full ERP for growing multi-branch SMEs",
    monthly: 16500,
    annual: 13200,
    limits: "3 branches · 10 users included",
    extraBranch: "Rs 2,000 / extra branch",
    extraUser: "Rs 650 / extra member",
    cta: "Start free trial",
    featured: true,
    features: [
      "Up to 3 branches · 10 team members included",
      "Advanced POS, customer display & invoice builder",
      "Delivery notes, credit notes, returns & exchanges",
      "Multi-warehouse stock, barcodes, batches & expiry",
      "Purchase orders (PO), GRN & purchase returns",
      "CRM pipelines, WhatsApp & Text.lk SMS alerts",
      "HRM attendance, shifts & EPF/ETF payroll",
      "Double-entry accounting, cheques & VAT reports",
      "Shopify, WooCommerce, Daraz & Sales App",
    ],
  },
  {
    name: "Enterprise",
    kicker: "For manufacturing, hospitality & distributors",
    monthly: null,
    annual: null,
    limits: "10+ branches · custom users",
    extraBranch: "Volume branch rates",
    extraUser: "Volume member rates",
    cta: "Talk to sales",
    features: [
      "10+ branches · custom team seats",
      "Everything in Scale",
      "Manufacturing BOM, production & wastage control",
      "Custom manufacturing dashboards & project BOQ",
      "Restaurant dining, tables, waiter & KOT kitchen",
      "CoDesk DMS route sales, van stock & credit ledgers",
      "Custom API webhooks, 99.99% SLA & onsite training",
    ],
  },
];

export const PLAN_ADDONS = [
  {
    name: "Additional branch",
    price: "Rs 2,000 – 2,500 / mo",
    detail: "Separate POS counter, warehouse stock & branch P&L",
  },
  {
    name: "Additional team member",
    price: "Rs 650 – 800 / mo",
    detail: "Full role-based access with unlimited transactions",
  },
  {
    name: "CoDesk DMS field rep",
    price: "Rs 3,500 / mo",
    detail: "Route sales, van stock, credit ledgers & digital POD app",
  },
  {
    name: "E-commerce channel sync",
    price: "Included in Scale+",
    detail: "Or Rs 1,500 / mo per store on Launch (Shopify, Woo, Daraz)",
  },
];

export const FAQS = [
  {
    q: "How long does it take to get live?",
    a: "Most teams are live in under a week, and a single store can be selling on CoDesk the same day. We import your products, customers, opening stock and chart of accounts, configure taxes and receipts, connect your sales channels, then train your team in a live sandbox before you switch over.",
  },
  {
    q: "Which sales channels can I connect?",
    a: "CoDesk connects Shopify, WooCommerce, Daraz and custom e-commerce storefronts through the Apps Marketplace. Products, stock and orders sync in both directions, so marketplace and counter sales land in the same order book. You can also sell from the CoDesk Sales mobile app.",
  },
  {
    q: "Does the POS work when the internet goes down?",
    a: "Yes. The CoDesk POS is offline-first. Sales, receipts and stock movements keep working locally, then sync automatically the moment the connection returns — with conflict handling so nothing is double-counted.",
  },
  {
    q: "Is my data secure and backed up?",
    a: "Every workspace is isolated with role-based access, encrypted in transit and at rest, and backed up continuously with point-in-time recovery. Enterprise plans add SSO, custom retention policies and a 99.99% uptime SLA.",
  },
  {
    q: "Can I migrate from my current system?",
    a: "Yes. We provide guided migration from spreadsheets, legacy ERPs and common retail platforms. Our team maps your chart of accounts, products, suppliers and opening balances, then reconciles the totals with you before go-live.",
  },
  {
    q: "Do you have mobile apps?",
    a: "Yes. The CoDesk Sales app lets your team sell, check stock and follow up from the floor or the road. CoDesk DMS gives distributors catalog, route sales, shop orders, credit ledgers, invoices and deliveries. Both are available on Google Play.",
  },
  {
    q: "Do you support distribution and manufacturing?",
    a: "Yes. CoDesk DMS is built for distributors and manufacturing businesses — route sales, shop orders, credit ledgers, invoices and deliveries. It connects to the same sales, CRM and accounting data in CoDesk, so the office and the field see the same numbers.",
  },
  {
    q: "Does CoDesk support Sri Lankan VAT, EPF/ETF payroll and local compliance?",
    a: "Yes. CoDesk is built in Colombo for Sri Lankan SMEs and regional businesses—supporting LKR and multi-currency billing, tax-ready VAT invoicing and accounting reports, plus HRM payroll inputs ready for EPF, ETF and APIT workflows alongside multi-branch POS and inventory.",
  },
  {
    q: "What happens after the 14-day trial?",
    a: "You choose a plan or walk away — no card is required to start and there is no automatic charge. If you need more time, talk to our Colombo support team and we will extend your trial while you evaluate CoDesk.",
  },
];

export const FULL_FAQS = [
  {
    category: "POS & Restaurant",
    q: "Does the POS work when the internet goes down?",
    a: "Yes. CoDesk POS is offline-first using local browser storage (IndexedDB). Cashiers can keep billing, printing receipts and recording stock movements offline, then everything syncs automatically the moment internet returns without double-counting.",
  },
  {
    category: "POS & Restaurant",
    q: "What POS printers, barcode scanners and hardware work with CoDesk?",
    a: "CoDesk works with standard 80mm and 58mm thermal receipt printers (USB, LAN, Bluetooth), USB and wireless barcode scanners, cash drawers, and dual-screen customer displays on Windows, Mac, tablets and Android.",
  },
  {
    category: "POS & Restaurant",
    q: "Does CoDesk support restaurant table management and Kitchen Order Tickets (KOT)?",
    a: "Yes. CoDesk includes dining floor and table management, split bills, waiter handheld ordering, food modifiers/add-ons, and live Kitchen Order Tickets (KOT) routed directly to kitchen stations.",
  },
  {
    category: "POS & Restaurant",
    q: "Can I create custom invoices, delivery notes, credit notes and returns?",
    a: "Yes. Scale and Enterprise plans include the Custom Invoice Builder for branded VAT/tax invoices, plus one-click delivery notes, credit notes, sales returns, item exchanges and warranty tracking.",
  },
  {
    category: "Inventory & Manufacturing",
    q: "How does multi-warehouse inventory and barcode label printing work?",
    a: "You can track live stock across unlimited shops, warehouses and containers, transfer stock between branches with full audit trails, print custom SKU barcode stickers, and receive automated low-stock alerts.",
  },
  {
    category: "Inventory & Manufacturing",
    q: "Does CoDesk track batch numbers, expiry dates and serial numbers?",
    a: "Yes. Pharmacies, supermarkets and FMCG teams can track batch numbers and upcoming expiry alerts, while electronics and appliance stores can track individual serial numbers and warranty periods.",
  },
  {
    category: "Inventory & Manufacturing",
    q: "Does CoDesk handle Purchase Orders (PO), GRN and purchase returns?",
    a: "Yes. Create Purchase Orders directly from low-stock alerts, receive stock via Goods Received Notes (GRN) with updated cost prices, record damaged/rejected purchase returns, and track supplier ledgers.",
  },
  {
    category: "Inventory & Manufacturing",
    q: "Can CoDesk manage manufacturing BOMs, production runs and wastage?",
    a: "Yes. Enterprise includes full Manufacturing with Bill of Materials (BOM), raw-material deduction, batch production runs, wastage/scrap tracking, per-unit costing, project BOQ & labour tracking, and custom manufacturing dashboards.",
  },
  {
    category: "Accounting & HRM",
    q: "Does CoDesk support Sri Lankan VAT invoicing and automated accounting?",
    a: "Yes. Built in Colombo for Sri Lankan SMEs, CoDesk supports LKR and multi-currency billing, IRD VAT-ready invoices and tax reports, and an automated double-entry general ledger where every sale, GRN and expense posts automatically.",
  },
  {
    category: "Accounting & HRM",
    q: "Can CoDesk track post-dated cheques (PDC), expenses and aging ledgers?",
    a: "Yes. The Accounting module tracks customer, supplier and distributor aging ledgers, post-dated cheques (pending, cleared, bounced), categorized expenses, bills, payments, P&L and balance sheets.",
  },
  {
    category: "Accounting & HRM",
    q: "Does CoDesk HRM calculate Sri Lankan EPF, ETF and APIT payroll?",
    a: "Yes. CoDesk HRM automates monthly salary runs, overtime, allowances, deductions, salary revisions, statutory EPF/ETF/APIT payroll inputs, payslips and final staff settlements.",
  },
  {
    category: "Accounting & HRM",
    q: "Can we manage staff attendance, shifts, leave and company assets?",
    a: "Yes. Track daily employee attendance, shift rosters, leave approvals, employee files, recruitment, appraisals, and assigned company assets, accommodation or vehicles in one HR workspace.",
  },
  {
    category: "CRM, SMS & E-Commerce",
    q: "Which e-commerce stores and marketplaces can I sync with CoDesk?",
    a: "CoDesk Apps Marketplace connects Shopify, WooCommerce, Daraz and custom storefronts with 2-way sync—so products, prices, branch stock and online orders land in the same order book.",
  },
  {
    category: "CRM, SMS & E-Commerce",
    q: "Does CoDesk send automated SMS receipts and WhatsApp alerts?",
    a: "Yes. CoDesk integrates natively with Text.lk for automated SMS receipts, payment reminders and bulk SMS campaigns, plus WhatsApp and Chatwoot for customer messaging inside CRM.",
  },
  {
    category: "CRM, SMS & E-Commerce",
    q: "How do CRM leads, pipelines and support tickets work with sales?",
    a: "Every lead, deal pipeline, quotation, support ticket, WhatsApp thread and past invoice sits on one unified customer profile so your sales and support teams never miss context.",
  },
  {
    category: "CRM, SMS & E-Commerce",
    q: "Does CoDesk support Sri Lanka Post, couriers and custom API webhooks?",
    a: "Yes. CoDesk includes courier/Post Office dispatch workflows and real-time REST APIs & webhooks to connect custom storefronts or external software.",
  },
  {
    category: "Mobile Apps & DMS",
    q: "What is the difference between CoDesk Sales and CoDesk DMS?",
    a: "CoDesk Sales is built for retail and field reps to ring up counter or mobile orders and check branch stock. CoDesk DMS is built for distributors and van sales—covering pre-loaded routes, shop orders, credit limits and proof of delivery.",
  },
  {
    category: "Mobile Apps & DMS",
    q: "Can field distributors track van stock and shop credit limits offline?",
    a: "Yes. Both Android apps work reliably on the road, syncing van inventory, shop credit limits, overdue balances and cash/cheque collections straight back to your accounting ledger.",
  },
  {
    category: "Mobile Apps & DMS",
    q: "Does CoDesk DMS capture digital Proof of Delivery (POD) and crate returns?",
    a: "Yes. Field drivers can scan delivered cartons, log empty return crates, capture GPS-tagged shopkeeper signatures and print or share instant receipts on site.",
  },
  {
    category: "Pricing & Onboarding",
    q: "How much does CoDesk cost in LKR, and what do extra branches and users cost?",
    a: "Launch starts at Rs 6,000/mo (annual) for 1 branch and 3 users (+Rs 2,500/extra branch, +Rs 800/extra member). Scale is Rs 13,200/mo (annual) for up to 3 branches and 10 users (+Rs 2,000/extra branch, +Rs 650/extra member). Enterprise plans offer custom volume pricing.",
  },
  {
    category: "Pricing & Onboarding",
    q: "How long does onboarding take, and can you migrate from Excel, Tally or QuickBooks?",
    a: "Single stores can sell the same day, and full multi-branch operations typically go live in under a week. Our Colombo team imports your products, stock balances, customers, suppliers and chart of accounts from Excel, Tally, QuickBooks or legacy systems.",
  },
  {
    category: "Pricing & Onboarding",
    q: "What happens after the 14-day free trial?",
    a: "No credit card is required to start and there is zero automatic charge. After 14 days you can pick a Launch or Scale plan in LKR, request an extension while evaluating, or export your data and walk away.",
  },
  {
    category: "Pricing & Onboarding",
    q: "Is my business data secure, isolated and backed up?",
    a: "Yes. Every organization workspace is logically isolated with role-based permissions, audit logs, TLS encryption in transit, encrypted storage at rest, and continuous daily backups with point-in-time recovery.",
  },
  {
    category: "Pricing & Onboarding",
    q: "How can accountants, POS dealers or IT agencies join the Partner Program?",
    a: "Visit our Partner Program page (/partners) to apply as a Referral Partner (20% recurring commission) or Reseller & Implementation Partner (25%–30% wholesale margin).",
  },
];

export const SAVINGS_DEFAULTS = {
  locations: 4,
  orders: 9000,
};
