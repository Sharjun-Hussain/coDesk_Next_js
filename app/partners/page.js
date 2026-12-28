import PageHero from "@/components/PageHero";
import Partners from "@/components/Partners";
import PartnerForm from "@/components/PartnerForm";
import { Check, Store, Users } from "@/components/Icons";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "ERP Partner & Reseller Program Sri Lanka",
  description:
    "Join the CoDesk Partner Program for accountants, IT consultants and POS hardware dealers helping SMEs move to CoDesk Cloud ERP.",
  path: "/partners",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Partner Program",
      item: `${SITE.url}/partners`,
    },
  ],
};

const TRACKS = [
  {
    name: "Referral Partner",
    icon: Users,
    tone: "is-yellow",
    audience: "For accountants, audit firms and advisors",
    summary: "Introduce your clients. We do the demo, the move and the support.",
    points: [
      "No setup or support work for you",
      "Your own partner manager in Colombo",
      "Partner badge and test workspace",
    ],
  },
  {
    name: "Reseller & Implementation Partner",
    icon: Store,
    tone: "is-dark",
    audience: "For POS hardware dealers, IT agencies and ERP consultants",
    summary: "Sell CoDesk with your printers, scanners or setup service. The client stays yours.",
    points: [
      "Bundle with POS hardware and onsite training",
      "Priority technical help",
      "One console for all your clients",
    ],
  },
];

export default function PartnersPage() {
  return (
    <article className="page" style={{ "--c": "#04724f" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero
        title="Grow with CoDesk. Partner with us."
        crumb="Partner Program"
        intro="Help local businesses leave spreadsheets behind, and grow your own business with them."
        scene="plant"
        actions={[{ label: "Apply now", href: "#apply" }]}
      />

      <section className="container tracks" aria-label="Partner tracks">
        {TRACKS.map(({ name, icon: Icon, tone, audience, summary, points }) => (
          <div className={`track ${tone}`} key={name}>
            <i aria-hidden="true">
              <Icon size={36} />
            </i>
            <h2>{name}</h2>
            <small>{audience}</small>
            <p>{summary}</p>
            <ul>
              {points.map((point) => (
                <li key={point}>
                  <Check size={20} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Partners />

      <section className="container apply" id="apply">
        <div>
          <h2>Become a CoDesk partner.</h2>
          <p>
            Tell us about you. We send the partner rate card, a demo workspace and the starter kit
            within one business day.
          </p>
        </div>
        <PartnerForm />
      </section>
    </article>
  );
}
