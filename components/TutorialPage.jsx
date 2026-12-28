import { SITE } from "@/data/site";
import ResourcePage from "./ResourcePage";

/* The moving picture and the colour of each tutorial. */
const SALES = "#6a2ff0";
const STOCK = "#0b7285";
const MAKING = "#364fc7";
const BOOKS = "#04724f";
const PEOPLE = "#0a62c4";
const GROWTH = "#b8106f";
const FOOD = "#b8400a";

const TUTORIALS = {
  index: { scene: "lesson", color: SALES },
  "create-product": { scene: "product", color: SALES },
  masters: { scene: "stock", color: STOCK },
  pricing: { scene: "newprice", color: GROWTH },
  barcodes: { scene: "product", color: STOCK },
  "serials-warranty": { scene: "warranty", color: MAKING },
  "batch-expiry": { scene: "batches", color: BOOKS },
  purchases: { scene: "buying", color: FOOD },
  "sales-pos": { scene: "shop", color: SALES },
  "pos-layouts": { scene: "lesson", color: GROWTH },
  "payments-offline": { scene: "offline", color: "#2b2059" },
  receipts: { scene: "printer", color: SALES },
  promotions: { scene: "offer", color: GROWTH },
  "b2b-sales": { scene: "chain", color: SALES },
  "returns-exchanges": { scene: "shop", color: GROWTH },
  "kot-dining": { scene: "restaurant", color: FOOD },
  inventory: { scene: "stock", color: STOCK },
  "stock-alerts": { scene: "stock", color: FOOD },
  recipes: { scene: "factory", color: MAKING },
  "production-orders": { scene: "factory", color: STOCK },
  "wastage-reports": { scene: "report", color: MAKING },
  accounting: { scene: "journal", color: BOOKS },
  "chart-of-accounts": { scene: "twice", color: "#0f5c46" },
  "payments-aging": { scene: "aging", color: BOOKS },
  "expenses-cheques": { scene: "journal", color: FOOD },
  "financial-reports": { scene: "report", color: BOOKS },
  permissions: { scene: "guard", color: PEOPLE },
  hrm: { scene: "payday", color: PEOPLE },
  crm: { scene: "pipeline", color: GROWTH },
  apps: { scene: "apps", color: SALES },
  "hardware-printers": { scene: "printer", color: PEOPLE },
};

/**
 * Shared wrapper for tutorial pages.
 *
 * Renders the tutorial breadcrumb JSON-LD (Home → Tutorials → page) and
 * delegates all rendering to ResourcePage, so individual tutorial files
 * only contain their unique `sections` content.
 *
 * @param slug - URL slug under /tutorials (omit for the /tutorials index,
 *               which renders a two-level Home → Tutorials breadcrumb)
 * @param name - Short breadcrumb label for this page
 */
export default function TutorialPage({ slug, name, ...props }) {
  const itemListElement = [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
  ];

  if (slug) {
    itemListElement.push(
      {
        "@type": "ListItem",
        position: 2,
        name: "Tutorials",
        item: `${SITE.url}/tutorials`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name,
        item: `${SITE.url}/tutorials/${slug}`,
      }
    );
  } else {
    itemListElement.push({
      "@type": "ListItem",
      position: 2,
      name,
      item: `${SITE.url}/tutorials`,
    });
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        {...TUTORIALS[slug ?? "index"]}
        crumbs={slug ? [{ label: "Tutorials", href: "/tutorials" }] : undefined}
        small={Boolean(slug)}
        {...props}
      />
    </>
  );
}
