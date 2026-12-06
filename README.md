# CoDesk — Marketing Site

Animated, SEO-friendly marketing site for **CoDesk**, the business operating system by Inzeedo. The site presents the real product:

- **Four core modules:** Sales, CRM, HRM, Accounting
- **Apps Marketplace:** Shopify, WooCommerce, Daraz, custom e-commerce, WhatsApp, Text.lk, Chatwoot, API & Webhooks
- **Two mobile apps:** CoDesk Sales and CoDesk DMS (distributor management)
- **Industry solutions:** pharmacy, manufacturing, distribution, retail, e-commerce and wholesale

Built with Next.js App Router, React, GSAP and Lenis. Styling is a hand-written CSS design system (no Tailwind) with self-hosted Fontsource fonts.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.2.9 (App Router, Turbopack) |
| UI | React 19.2.4 |
| Animation | GSAP 3.15 + `@gsap/react`, Lenis smooth scroll |
| Styling | Custom CSS in `styles/`, imported from `app/globals.css` |
| Fonts | `@fontsource-variable` — Space Grotesk, Manrope, JetBrains Mono |
| QA | `playwright-core` driving installed Chrome |

> This Next.js version has breaking changes. Read the bundled docs in `node_modules/next/dist/docs/` before changing framework-level code. Do **not** reintroduce `next/font/google` — it fails under Turbopack in this setup.

---

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Production build:

```bash
npm run build
npm run start
```

Requires Node `>=20.9.0`.

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run qa` | Headless screenshots + overflow/console checks (dev server must be running) |

---

## Project structure

```
app/
  layout.js          Metadata, fonts, organization/website JSON-LD, chrome
  page.js            Section order, software/FAQ/mobile-app JSON-LD
  globals.css        CSS import order
  manifest.js        PWA manifest
  opengraph-image.js Generated OG image
  robots.js          robots.txt
  sitemap.js         sitemap.xml
  privacy/, terms/   Legal pages
  not-found.js       404
components/
  Header.jsx         Sticky nav + mobile drawer
  Hero.jsx           Hero and product mockup
  Stats.jsx          Proof metrics
  Problem.jsx        "Why CoDesk" pain points
  Features.jsx       Four systems + marketplace bento
  Modules.jsx        Pinned horizontal module deck
  Workflow.jsx       Onboarding steps + Apps Marketplace panel
  MobileApps.jsx     CoDesk Sales and CoDesk DMS showcase
  Industries.jsx     Editorial industry index with expandable product sheets
  Testimonials.jsx   Customer stories
  Savings.jsx        ROI calculator
  Pricing.jsx        Plans and billing toggle
  FAQ.jsx            FAQ accordion
  FinalCTA.jsx       Closing CTA
  Footer.jsx         Footer navigation and newsletter
  DemoModal.jsx      Trial/demo dialog (front-end only)
  Motion.jsx         Scroll reveals, counters, spotlight, magnetic buttons
  SmoothScroll.jsx   Lenis setup
data/site.js         Single source of truth for all copy and links
styles/              base, hero, sections-a/b/c, industries, mobile, chrome, responsive
qa/                  Playwright QA script and screenshots
public/              Logo symbol
```

---

## Editing content

Almost everything lives in **`data/site.js`**:

- `SITE` — domain, contact details, Play Store links, social links
- `NAV` — primary navigation
- `STATS`, `PAINS`, `FEATURES`, `MODULES`, `STEPS` — page content
- `INTEGRATIONS` — marketplace/integration grid
- `MOBILE_APPS` — CoDesk Sales and CoDesk DMS cards
- `INDUSTRIES` — pharmacy, manufacturing, distribution, retail, e-commerce and wholesale panels
- `TESTIMONIALS`, `PLANS`, `FAQS`, `SAVINGS_DEFAULTS`

Section copy that is tightly coupled to layout (headings, bento card visuals) lives in the relevant component.

### Placeholders to replace before publishing

The following are illustrative and must be verified or replaced:

- Metrics: `2,400+ businesses`, `18M+ transactions`, `99.99% uptime`, `41 countries`
- Client names in `CLIENTS` and testimonial companies/people
- Testimonial quotes and result metrics
- Pricing amounts and plan limits
- Contact details: `hello@codesk.app`, `sales@codesk.app`, `+94 11 234 5678`, Orion City address
- Domain: `https://codesk.app`, `https://app.codesk.app`
- Social profile URLs
- Legal page copy (review with counsel)

### Mobile app links

Both apps point at Google Play through `SITE.playStore`:

```js
playStore: {
  sales: "https://play.google.com/store/apps/details?id=com.inzeedo.erp",
  distributor:
    "https://play.google.com/store/apps/details?id=com.inzeedo.erp.distributor",
}
```

If the listing IDs change, update them in `data/site.js` — the mobile section, JSON-LD and links follow automatically.

---

## Forms and integrations

`DemoModal` and `NewsletterForm` currently validate and show a success state **on the client only**. Before launch, connect them to one of:

- A CRM endpoint or marketing automation webhook
- A server route in `app/api/` that forwards to email/CRM
- A form provider (HubSpot, Formspree, Resend, etc.)

The demo form includes a honeypot field (`name="website"`) — keep server-side spam checks in place. Add rate limiting and a privacy-safe retention policy on the receiving end.

---

## SEO

- Per-page metadata and canonical URLs in `app/layout.js`
- `SoftwareApplication`, `FAQPage`, `Organization`, `WebSite`, `MobileApplication` and industry `ItemList` JSON-LD
- `robots.txt`, `sitemap.xml`, PWA manifest and generated Open Graph image
- Semantic section headings and descriptive anchor text
- All animations respect `prefers-reduced-motion`

When the production domain changes, update `SITE.url`; metadata, sitemap, robots and JSON-LD all derive from it.

---

## QA

Start the dev server, then:

```bash
npm run qa
```

The script checks desktop (1440×900), laptop (1366×768), tablet (834×1112) and mobile (390×844) for:

- horizontal overflow
- console/page errors
- section screenshots saved to `qa/shots/`
- a machine-readable report in `qa/report.json`

`qa/visual.mjs` captures individual components (bento grid, module deck, mobile cards, marketplace panel) for visual review.

Chrome is expected at `C:\Program Files\Google\Chrome\Application\chrome.exe`. Override the target with `QA_URL` if the site runs elsewhere.

---

## Deployment

Any Node host that supports Next.js works (Vercel, a VPS with `next start`, Docker). Before going live:

1. Replace placeholder content and contact details.
2. Wire the demo/newsletter forms.
3. Set the real domain in `SITE.url`.
4. Run `npm run build` and `npm run qa`.
5. Add analytics/consent tooling if required in your market.
6. Review the privacy policy and terms with legal counsel.
