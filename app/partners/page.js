import Link from "next/link";
import PartnerForm from "@/components/PartnerForm";
import { Check } from "@/components/Icons";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "ERP Partner & Reseller Program Sri Lanka",
  description:
    "Join the CoDesk Partner Program. Accountants, IT consultants and POS hardware dealers earn recurring commissions or reseller margins.",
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
    code: "01",
    name: "Referral Partner",
    reward: "20% recurring commission",
    audience: "Accountants, audit firms & business advisors",
    summary:
      "Introduce SME clients who need POS, inventory, HRM or VAT-ready accounting. Our Colombo team handles the demo, migration and ongoing support.",
    points: [
      "20% monthly recurring payout per active client",
      "Zero technical support or setup burden",
      "Dedicated partner manager in Colombo",
      "CoDesk partner badge & client sandbox access",
    ],
  },
  {
    code: "02",
    name: "Reseller & Implementation Partner",
    reward: "25%-30% partner margin",
    audience: "POS hardware dealers, IT agencies & ERP consultants",
    summary:
      "Bundle CoDesk with receipt printers, barcode scanners or setup services. You own the client relationship, training and local deployment.",
    points: [
      "25%-30% wholesale discount on all LKR plans",
      "Bundle with POS hardware & onsite training",
      "Priority partner technical escalation",
      "Multi-client partner console & billing",
    ],
  },
];

export default function PartnersPage() {
  return (
    <article className="partners-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Partner Program</span>
        </nav>

        <header className="partners-head">
          <span className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Partner Program · Worldwide
          </span>
          <h1>
            Grow with CoDesk.
            <br />
            Earn recurring revenue.
          </h1>
          <p>
            Built for accountants, IT consultants and POS hardware
            vendors. Help SMEs replace spreadsheets and legacy tools with
            CoDesk Cloud ERP - and build predictable monthly income.
          </p>
        </header>

        <section className="partners-tracks" aria-label="Partner tracks">
          {TRACKS.map((track) => (
            <div className="partner-track" key={track.code}>
              <div className="partner-track-top">
                <span className="partner-track-code">{track.code}</span>
                <span className="partner-track-reward">{track.reward}</span>
              </div>
              <h2>{track.name}</h2>
              <span className="partner-track-audience">{track.audience}</span>
              <p>{track.summary}</p>
              <ul className="partner-track-list">
                {track.points.map((point) => (
                  <li key={point}>
                    <Check size={13} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="partners-apply" id="apply">
          <div className="partners-apply-copy">
            <span className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              Apply now
            </span>
            <h2>Become a CoDesk partner.</h2>
            <p>
              Fill in your details and our Colombo partner desk will send you
              the partner rate card, demo workspace access and onboarding kit
              within one business day.
            </p>
          </div>

          <PartnerForm />
        </section>
      </div>
    </article>
  );
}

