import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Terms of Service",
  description:
    "The terms that govern your use of CoDesk Cloud ERP: trials, subscriptions, data ownership, availability and fair use.",
  path: "/terms",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Terms of Service",
      item: `${SITE.url}/terms`,
    },
  ],
};

const sections = [
  {
    id: "acceptance",
    title: "Acceptance",
    body: [
      "These terms govern your access to CoDesk, provided by Inzeedo (PVT) Ltd. By creating a workspace, starting a trial or using the platform, you agree to these terms on behalf of yourself and the organisation you represent.",
      "If you do not have authority to bind your organisation, or you do not agree with these terms, do not use the service.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts and access",
    body: [
      "You are responsible for the accuracy of your account information, the security of your credentials and all activity under your workspace. Invite only people you trust and remove access promptly when roles change.",
      "You must be at least 18 years old to create a workspace. You are responsible for your users' compliance with these terms.",
    ],
  },
  {
    id: "trial",
    title: "Free trial",
    body: [
      "Trials last 14 days unless extended in writing. No credit card is required to start, and we will not charge you automatically when the trial ends.",
      "Trial workspaces may be subject to reasonable usage limits. Data you enter during a trial is retained if you convert to a paid plan within 30 days.",
    ],
  },
  {
    id: "billing",
    title: "Subscriptions and billing",
    body: [
      "Paid plans are billed in advance, monthly or annually, in US dollars unless your order form states otherwise. Prices exclude applicable taxes.",
      "Annual plans renew automatically unless cancelled before the renewal date. Monthly plans can be cancelled at any time and remain active until the end of the paid period. We do not provide refunds for partial periods except where required by law.",
      "We may change prices with at least 30 days' notice before your next renewal. Increases do not apply to the period you have already paid for.",
    ],
  },
  {
    id: "use",
    title: "Acceptable use",
    body: [
      "Do not use CoDesk to break the law, infringe intellectual property, distribute malware, attempt unauthorised access, overload the service, or resell access without a written partnership agreement.",
      "You are responsible for the content and legality of the data you store, including customer consent for messaging and marketing features.",
    ],
  },
  {
    id: "data",
    title: "Your data and our intellectual property",
    body: [
      "You own your business data. You grant us a limited licence to host, process, back up and display it solely to provide the service and as described in our Privacy Policy.",
      "CoDesk, its software, design, documentation and trademarks remain our property. Feedback you send us may be used to improve the product without obligation to you.",
    ],
  },
  {
    id: "availability",
    title: "Availability and support",
    body: [
      "We aim for 99.9% monthly availability on standard plans and 99.99% on Enterprise plans with an SLA. Scheduled maintenance is announced in advance where practical.",
      "Support is provided by email and chat during business hours, with priority 24/7 coverage on Scale and Enterprise plans. Response targets are not a guarantee of resolution time.",
    ],
  },
  {
    id: "liability",
    title: "Liability",
    body: [
      "To the maximum extent permitted by law, neither party is liable for indirect, incidental or consequential losses, or for lost profits or lost data, except where caused by gross negligence or wilful misconduct.",
      "Our aggregate liability for any claim is limited to the fees you paid for CoDesk in the 12 months before the claim. Nothing in these terms limits liability that cannot legally be limited.",
    ],
  },
  {
    id: "termination",
    title: "Termination",
    body: [
      "You may cancel at any time from your workspace settings. We may suspend or terminate access for material breach, non-payment or illegal use, with notice where reasonably possible.",
      "After termination you have 30 days to export your data. We then delete it from active systems in line with our retention schedule.",
    ],
  },
  {
    id: "law",
    title: "Governing law and changes",
    body: [
      "These terms are governed by the laws of Sri Lanka, and the courts of Colombo have exclusive jurisdiction, unless a separate enterprise agreement says otherwise.",
      "We may update these terms from time to time. Material changes will be communicated by email or in-product at least 30 days before they take effect. Continued use after that date means acceptance.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        scene="sign"
        color="#6a2ff0"
        title="Terms of Service"
        metaLabel="Last updated 1 December 2026"
        intro="Clear rules for using CoDesk. You keep your data and we keep the platform running."
        sections={sections}
        contactTitle="Still have questions?"
      />
    </>
  );
}
