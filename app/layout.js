import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/noto-sans-tamil";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientLinks from "@/components/ClientLinks";
import Motion from "@/components/Motion";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppButton from "@/components/WhatsAppButton";
import DemoModal from "@/components/DemoModal";
import { OG_IMAGE } from "@/data/seo";
import { SITE } from "@/data/site";

const HOME_TITLE = "Cloud ERP & POS Software Sri Lanka | CoDesk";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: HOME_TITLE, template: "%s | CoDesk" },
  description: SITE.description,
  applicationName: "CoDesk",
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: "Business Software",
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: SITE.name,
    url: "/",
    title: HOME_TITLE,
    description: SITE.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SITE.description,
    images: [OG_IMAGE.url],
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
  themeColor: "#ffffff",
  colorScheme: "light",
};

const SOCIAL_LINKS = Object.values(SITE.social).filter(Boolean);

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
  areaServed: { "@type": "Country", name: "Sri Lanka" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    email: SITE.email,
    contactType: "sales",
    areaServed: "LK",
    availableLanguage: ["English", "Sinhala", "Tamil"],
  },
  ...(SOCIAL_LINKS.length ? { sameAs: SOCIAL_LINKS } : {}),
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

/* Runs before the first paint. A refresh inside the home hero starts again from
   the top, so the opening plays under a clean header. A refresh further down
   keeps its place: the small menu bar is drawn at once and the opening skipped. */
const RESTORE_SCRIPT = `(function(){try{var c=document.documentElement.classList,n=performance.getEntriesByType("navigation")[0],t=n?n.type:"navigate",y=+sessionStorage.getItem("y:"+location.pathname)||0,h=location.hash.length>1;if(t==="reload"&&!h&&location.pathname==="/"&&y<innerHeight*.9){y=0;history.scrollRestoration="manual";var f=function(){if(scrollY)scrollTo({top:0,behavior:"instant"})};addEventListener("scroll",f);["wheel","touchstart","keydown","pointerdown"].forEach(function(e){addEventListener(e,function(){removeEventListener("scroll",f)},{once:true,passive:true})});addEventListener("load",function(){setTimeout(function(){f();removeEventListener("scroll",f)},100)})}addEventListener("pageshow",function(){setTimeout(function(){history.scrollRestoration="auto"},300)});if(h||(t!=="navigate"&&y>24))c.add("restored","at-scroll");addEventListener("pagehide",function(){sessionStorage.setItem("y:"+location.pathname,Math.round(scrollY));if(location.pathname==="/"&&scrollY<innerHeight*.9)history.scrollRestoration="manual"})}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: RESTORE_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <Motion />
        <SmoothScroll />
        <ClientLinks />

        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <DemoModal />
      </body>
    </html>
  );
}
