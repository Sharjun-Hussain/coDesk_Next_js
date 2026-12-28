import LiveStage from "@/components/LiveStage";
import PageHero from "@/components/PageHero";
import { PAGE_SCENES } from "@/components/PageScenes";
import { pageMeta } from "@/data/seo";
import { SITE } from "@/data/site";
import { whatsappLink } from "@/data/whatsapp";

export const metadata = pageMeta({
  title: "Careers: Software Jobs in Sri Lanka",
  description:
    "Work on CoDesk, the ERP and POS software made in Sri Lanka by Inzeedo. Send your CV and show us something you are proud of.",
  path: "/careers",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Careers", item: `${SITE.url}/careers` },
  ],
};

const MAIL = `mailto:${SITE.email}?subject=Careers%20at%20CoDesk`;

const WORK = [
  {
    scene: "shop",
    tone: "dark",
    title: "Make billing fast.",
    body: "Build the counter that cashiers use all day.",
  },
  {
    scene: "apps",
    tone: "soft",
    title: "Connect everything.",
    body: "Online stores, WhatsApp and phone apps, all in one place.",
  },
  {
    scene: "answers",
    tone: "yellow",
    title: "Help real people.",
    body: "Set up shops, train teams and answer their questions.",
  },
];

const STEPS = [
  ["Send your CV", "By email or WhatsApp."],
  ["Show your work", "Add a link to something you made or did well."],
  ["Meet us", "If it looks like a fit, we talk."],
];

export default function CareersPage() {
  return (
    <article className="mod page" style={{ "--c": "#b8400a" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero
        title="There is a place for you here."
        crumb="Careers"
        intro="Help us build the software that local shops run on."
        scene="team"
        actions={[
          { label: "Send your CV", href: MAIL },
          {
            label: "Ask on WhatsApp",
            href: whatsappLink("Hi CoDesk, I would like to work with you."),
          },
        ]}
      />

      <div className="container mod-stories">
        {WORK.map(({ scene, tone, title, body }) => {
          const Picture = PAGE_SCENES[scene];
          return (
            <section className={`mod-story is-${tone}`} key={scene}>
              <div>
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
              <LiveStage>
                <Picture />
              </LiveStage>
            </section>
          );
        })}
      </div>

      <section className="container how">
        <h2>How to join</h2>
        <ol>
          {STEPS.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <p>
          Write to <a href={MAIL}>{SITE.email}</a>
        </p>
      </section>
    </article>
  );
}
