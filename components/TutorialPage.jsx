import { SITE } from "@/data/site";
import ResourcePage from "./ResourcePage";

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
      <ResourcePage {...props} />
    </>
  );
}
