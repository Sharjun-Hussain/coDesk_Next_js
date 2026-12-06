import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import RouteTransition from "@/components/RouteTransition";
import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import DemoModal from "@/components/DemoModal";
import { SITE } from "@/data/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "CoDesk | Cloud ERP, POS, Accounting, CRM & HR Software Sri Lanka",
    template: "%s | CoDesk",
  },
  description: SITE.description,
  applicationName: "CoDesk ERP",
  keywords: [
    "ERP software Sri Lanka",
    "ERP pricing Sri Lanka",
    "cloud ERP Sri Lanka",
    "POS software Sri Lanka",
    "POS system price Sri Lanka",
    "accounting software Sri Lanka",
    "inventory management software Sri Lanka",
    "HR and payroll software Sri Lanka",
    "EPF ETF payroll software",
    "CRM software for SMEs",
    "retail POS system Colombo",
    "pharmacy software Sri Lanka",
    "manufacturing ERP Sri Lanka",
    "distribution software Sri Lanka",
    "wholesale ERP software",
    "distributor management software Sri Lanka",
    "CoDesk DMS",
    "Shopify WooCommerce Daraz ERP sync",
    "multi-branch POS software",
    "all-in-one business software",
    "CoDesk ERP",
  ],
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: "Business Software",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    alternateLocale: ["en_US", "en_GB"],
    url: "/",
    siteName: "CoDesk",
    title: "CoDesk — Cloud ERP, POS, Accounting, CRM & HR Software for SMEs",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "CoDesk — Cloud ERP, POS, Accounting, CRM & HR Software",
    description: SITE.description,
    creator: "@codesk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
    { media: "(prefers-color-scheme: light)", color: "#08090a" },
  ],
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: "CoDesk",
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/codesk-symbol.png`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Level 12, Orion City",
    addressLocality: "Colombo",
    postalCode: "00900",
    addressCountry: "LK",
  },
  areaServed: [
    { "@type": "Country", name: "Sri Lanka" },
    { "@type": "Place", name: "Global" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    email: SITE.email,
    contactType: "sales",
    areaServed: "LK",
    availableLanguage: ["English", "Sinhala", "Tamil"],
  },
  sameAs: [SITE.social.linkedin, SITE.social.x, SITE.social.youtube],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: "CoDesk",
  description: SITE.description,
  publisher: { "@id": `${SITE.url}/#organization` },
  inLanguage: "en",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <SmoothScroll />
        <Motion />
        <Preloader />
        <RouteTransition />

        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />
        <main id="main">{children}</main>
        <Footer />
        <DemoModal />
      </body>
    </html>
  );
}
