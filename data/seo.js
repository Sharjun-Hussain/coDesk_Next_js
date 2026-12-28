import { SITE } from "./site";

export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "CoDesk, cloud ERP and POS software for Sri Lankan businesses",
};

/**
 * Search and link-preview tags for one page.
 * Keep titles under about 50 characters ("| CoDesk" is added) and
 * descriptions between 70 and 160.
 */
export function pageMeta({ title, description, path }) {
  const fullTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_LK",
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
