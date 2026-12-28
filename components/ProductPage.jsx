import { CORE_MENU, SITE } from "@/data/site";
import AppShot from "./AppShot";
import FaqAccordion from "./FaqAccordion";
import { ArrowRight, ArrowUpRight, Chart, IdCard, Plus, Receipt, Users } from "./Icons";
import LiveStage from "./LiveStage";
import { MODULE_SCENES } from "./ModuleScenes";

/**
 * The /core/* module pages (Sales, Accounting, CRM, HRM): a hero in the
 * module's colour, three short picture stories, the real screen, and the full
 * written detail folded away below.
 *
 * stories: [{ scene, tone, title, body }]     scene names: ModuleScenes.jsx
 * sections: [{ id, title, body?, grid?, steps?, list?, table?, note? }]
 */

const ICONS = { sales: Receipt, accounting: Chart, crm: Users, hrm: IdCard };

function Scene({ name, ...props }) {
  const Picture = MODULE_SCENES[name];
  return (
    <LiveStage {...props}>
      <Picture />
    </LiveStage>
  );
}

function Detail({ section }) {
  return (
    <details className="mod-detail" id={section.id}>
      <summary>
        <h3>{section.title}</h3>
        <i aria-hidden="true">
          <Plus size={18} />
        </i>
      </summary>
      <div className="mod-detail-body">
        {section.body?.map((text) => (
          <p key={text.slice(0, 48)}>{text}</p>
        ))}
        {(section.grid ?? section.steps) && (
          <dl>
            {(section.grid ?? section.steps).map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        )}
        {section.table && (
          <div className="resource-table-wrap">
            <table className="resource-table">
              <thead>
                <tr>
                  {section.table.head.map((cell) => (
                    <th key={cell}>{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, i) => (
                      <td key={`${row[0]}-${i}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {section.list && (
          <ul>
            {section.list.map((point) => (
              <li key={point.slice(0, 48)}>{point}</li>
            ))}
          </ul>
        )}
        {section.note && <p className="mod-note">{section.note}</p>}
      </div>
    </details>
  );
}

export default function ProductPage({
  slug,
  name,
  title,
  intro,
  heroScene,
  stories,
  shot,
  sections,
  faqs,
  related,
  contactTitle,
  contactBody,
}) {
  const { color } = CORE_MENU.find((item) => item.id === slug);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Core", item: `${SITE.url}/#modules` },
      { "@type": "ListItem", position: 3, name, item: `${SITE.url}/core/${slug}` },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <article className="mod" style={{ "--c": color }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="mod-hero">
        <div className="mod-hero-text">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="mod-actions">
            <button type="button" className="mod-btn" data-demo="demo">
              Book a demo
              <ArrowUpRight size={18} />
            </button>
            <a className="mod-btn is-quiet" href="/pricing">
              See pricing
            </a>
          </div>
        </div>
        <Scene name={heroScene} eager />
      </header>

      <div className="container mod-stories">
        {stories.map((story) => (
          <section className={`mod-story is-${story.tone}`} key={story.scene}>
            <div>
              <h2>{story.title}</h2>
              <p>{story.body}</p>
            </div>
            <Scene name={story.scene} />
          </section>
        ))}
      </div>

      {shot && (
        <section className="container mod-shot">
          <h2>{shot.title}</h2>
          <AppShot name={shot.name} alt={shot.alt} url={shot.label} sizes="(max-width: 1100px) 94vw, 1100px" />
        </section>
      )}

      <div className="container mod-more">
        <section>
          <h2>Every detail</h2>
          {sections.map((section) => (
            <Detail section={section} key={section.id} />
          ))}
        </section>
        <section id="faq">
          <h2>Common questions</h2>
          <FaqAccordion items={faqs} defaultOpen={-1} />
        </section>
        <section>
          <h2>Step-by-step guides</h2>
          <div className="mod-guides">
            {related.map((item) => (
              <a key={item.href} href={item.href}>
                {item.title}
                <ArrowRight size={18} />
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="container">
        <nav className="mod-next" aria-label="Other modules">
          {CORE_MENU.filter((item) => item.id !== slug).map((item) => {
            const Icon = ICONS[item.id];
            return (
              <a key={item.id} href={item.href} style={{ "--c": item.color }}>
                <Icon size={34} />
                <span>
                  {item.label}
                  <ArrowRight size={24} />
                </span>
              </a>
            );
          })}
        </nav>

        <section className="mod-cta">
          <div>
            <h2>{contactTitle}</h2>
            <p>{contactBody}</p>
          </div>
          <button type="button" className="mod-btn" data-demo="demo">
            Book a demo
            <ArrowUpRight size={18} />
          </button>
        </section>
      </div>
    </article>
  );
}
