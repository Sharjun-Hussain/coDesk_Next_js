import ResourcePage from "@/components/ResourcePage";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Privacy Policy & Data Protection",
  description:
    "How CoDesk collects, uses, protects and shares your business and personal data, explained in plain language.",
  path: "/privacy",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Policy",
      item: `${SITE.url}/privacy`,
    },
  ],
};

const sections = [
  {
    id: "overview",
    title: "Overview",
    body: [
      "CoDesk is a cloud ERP platform operated by Inzeedo (PVT) Ltd. This policy explains what information we collect when you visit our website, create a workspace or use the CoDesk platform, and how we protect it.",
      "We keep this page in plain language on purpose. If anything is unclear, email us and we will explain it.",
    ],
  },
  {
    id: "collect",
    title: "Information we collect",
    body: [
      "Account information: your name, work email, company name, role, location count and billing details when you create a workspace or request a demo.",
      "Demo and trial requests: the answers you give in the form, such as your name, phone number, business and what you need. We save them in our own CoDesk CRM when you press \"Send on WhatsApp\", even if you do not send the WhatsApp message, so we can call you back.",
      "Business data: the products, customers, suppliers, transactions, employees and records you choose to store in CoDesk. You own this data; we process it on your behalf.",
      "Usage data: device type, browser, IP address, pages visited and product interactions, used to keep the service secure and improve it.",
      "Communications: messages you send to our sales, support or onboarding teams.",
    ],
  },
  {
    id: "use",
    title: "How we use information",
    body: [
      "To provide, secure and support the CoDesk platform, including authentication, backups and integrations you enable.",
      "To respond to demo requests, onboard your team and provide customer support.",
      "To send product updates and operational notices. Marketing emails are opt-in and can be unsubscribed at any time.",
      "To meet legal, tax and accounting obligations, and to detect fraud or abuse.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing and sub-processors",
    body: [
      "We do not sell your data. We share it only with vetted service providers that help us run CoDesk - for example cloud hosting, payments, email delivery and error monitoring - under contracts that limit their use of your data.",
      "We may disclose information if required by law, or in connection with a merger or acquisition, with notice to affected customers where legally permitted.",
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "Data is encrypted in transit and at rest. Workspaces are logically isolated, access is role-based, and administrative actions are logged.",
      "We run continuous backups with point-in-time recovery, perform regular vulnerability reviews and restrict production access to a small, audited group of engineers.",
      "No system is perfectly secure. If you believe you have found a vulnerability, contact support@codesk.lk and we will respond quickly.",
    ],
  },
  {
    id: "data",
    title: "Data location and retention",
    body: [
      "CoDesk is hosted in secure cloud regions with redundancy across availability zones. Enterprise customers can request a specific hosting region and a custom data residency agreement.",
      "We retain account data for as long as your workspace is active. After cancellation, you can export your data for 30 days, after which it is deleted from active systems and expires from backups on our standard schedule.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, export or delete your personal data, object to certain processing, or withdraw consent.",
      "Workspace administrators can export or delete most data directly from CoDesk settings. For anything else, email support@codesk.lk and we will verify and action your request within the timeframe required by law.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    body: [
      "We use essential cookies to keep you signed in and protect your session. We use privacy-friendly analytics to understand which pages are useful; these do not sell your data or follow you across unrelated sites.",
      "You can block cookies in your browser, but essential features such as sign-in may stop working.",
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    body: [
      "Inzeedo (PVT) Ltd, Level 12, Orion City, Colombo 09, Sri Lanka. Email support@codesk.lk for privacy requests or anything else.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ResourcePage
        scene="guard"
        color="#0a62c4"
        title="Privacy Policy"
        metaLabel="Last updated 29 December 2026"
        intro="Your business data is yours. We do not sell it."
        sections={sections}
        contactTitle="Still have questions?"
      />
    </>
  );
}
