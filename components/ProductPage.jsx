import { SITE } from "@/data/site";
import FaqAccordion from "./FaqAccordion";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Bolt,
  Cart,
  Chart,
  Check,
  Factory,
  Globe,
  IdCard,
  Pharmacy,
  Pin,
  Receipt,
  Shield,
  Spark,
  Store,
  Truck,
  Users,
  Warehouse,
} from "./Icons";

/**
 * Shared wrapper for the /core/* product pages (Sales, Accounting, CRM, HRM).
 *
 * Renders breadcrumb + FAQ JSON-LD and a marketing-style layout:
 * hero with stat chips, media-ready screenshot slots, feature grids,
 * steps, tables, notes, FAQ and a closing CTA — all built from the
 * same section schema so each page file only contains its content.
 *
 * Section schema:
 *   {
 *     id, index, title, body?: string[],
 *     grid?: [{ icon, tag?, title, detail }],
 *     steps?: [{ title, detail }],
 *     list?: string[],
 *     table?: { head, rows },
 *     media?: { src?, caption, label },
 *     note?: string,
 *     items?: [{ tag?, title, detail, href }]   // linked cards
 *   }
 */

const ICONS = {
  receipt: Receipt,
  chart: Chart,
  users: Users,
  idcard: IdCard,
  box: Box,
  shield: Shield,
  bolt: Bolt,
  globe: Globe,
  truck: Truck,
  store: Store,
  cart: Cart,
  warehouse: Warehouse,
  pin: Pin,
  factory: Factory,
  pharmacy: Pharmacy,
  spark: Spark,
  check: Check,
};

function HeroAction({ action }) {
  const className = `btn ${action.primary ? "btn-acid" : "btn-ghost"}`;
  if (action.demo) {
    return (
      <button type="button" className={className} data-demo="demo" data-magnetic>
        {action.label}
        <ArrowUpRight size={16} />
      </button>
    );
  }
  return (
    <a href={action.href} className={className}>
      {action.label}
      <ArrowUpRight size={16} />
    </a>
  );
}

export default function ProductPage({
  slug,
  name,
  eyebrow,
  title,
  intro,
  heroPoints = [],
  stats = [],
  heroActions = [],
  sections = [],
  faqs = [],
  related = [],
  contactTitle,
  contactBody,
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "CoDesk", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Core",
        item: `${SITE.url}/#modules`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name,
        item: `${SITE.url}/core/${slug}`,
      },
    ],
  };

  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <article className="legal-page product-page">
        <div className="pricing-page-crumb">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/#modules">Core</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{name}</span>
            </nav>
          </div>
        </div>

        <header className="legal-hero product-hero">
          <div className="container">
            <span className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              {eyebrow}
            </span>

            <div className="product-hero-grid">
              <div className="product-hero-lead">
                <h1>{title}</h1>
                <p className="product-hero-intro">{intro}</p>
                {heroActions.length > 0 && (
                  <div className="product-hero-actions">
                    {heroActions.map((action) => (
                      <HeroAction key={action.label} action={action} />
                    ))}
                  </div>
                )}
              </div>

              {heroPoints.length > 0 && (
                <aside className="product-hero-panel">
                  <span className="product-hero-panel-label">What you get</span>
                  <ul className="product-hero-points">
                    {heroPoints.map((point) => (
                      <li key={point}>
                        <Check size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>

            {stats.length > 0 && (
              <div className="product-stats">
                {stats.map((stat) => (
                  <div className="product-stat" key={stat.label}>
                    <b className={stat.value.length > 4 ? "is-long" : undefined}>
                      {stat.value}
                    </b>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="container legal-body product-body">
          {sections.map((section) => (
            <section key={section.id} id={section.id}>
              <div className="product-section-head">
                {section.index && (
                  <span className="product-section-index" aria-hidden="true">
                    {section.index}
                  </span>
                )}
                <h2>{section.title}</h2>
              </div>

              {section.body?.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}

              {section.grid && section.grid.length > 0 && (
                <div className="resource-grid">
                  {section.grid.map((item) => {
                    const Icon = ICONS[item.icon] ?? Spark;
                    return (
                      <article className="resource-card" key={item.title}>
                        <span className="product-feature-icon" aria-hidden="true">
                          <Icon size={19} />
                        </span>
                        {item.tag && (
                          <div className="resource-card-top">
                            <span className="resource-tag">{item.tag}</span>
                          </div>
                        )}
                        <h3>{item.title}</h3>
                        <p>{item.detail}</p>
                      </article>
                    );
                  })}
                </div>
              )}

              {section.items && section.items.length > 0 && (
                <div className="resource-grid">
                  {section.items.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="resource-card is-link"
                    >
                      <div className="resource-card-top">
                        {item.tag && (
                          <span className="resource-tag">{item.tag}</span>
                        )}
                        <ArrowUpRight size={15} />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </a>
                  ))}
                </div>
              )}

              {section.media && (
                <figure className="product-shot">
                  {section.media.src ? (
                    <img
                      src={section.media.src}
                      alt={section.media.caption || title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="product-shot-frame">
                      <span>{section.media.label ?? "Screenshot"}</span>
                    </div>
                  )}
                  {section.media.caption && (
                    <figcaption>{section.media.caption}</figcaption>
                  )}
                </figure>
              )}

              {section.steps && section.steps.length > 0 && (
                <ol className="resource-steps">
                  {section.steps.map((step) => (
                    <li key={step.title}>
                      <strong>{step.title}</strong>
                      <span>{step.detail}</span>
                    </li>
                  ))}
                </ol>
              )}

              {section.list && section.list.length > 0 && (
                <ul className="resource-list">
                  {section.list.map((point) => (
                    <li key={point.slice(0, 48)}>{point}</li>
                  ))}
                </ul>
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
                          {row.map((cell, cellIndex) => (
                            <td key={`${row[0]}-${cellIndex}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.note && (
                <div className="resource-note" role="note">
                  <span className="resource-note-mark" aria-hidden="true" />
                  <p>{section.note}</p>
                </div>
              )}
            </section>
          ))}

          {faqs.length > 0 && (
            <section id="faq" className="product-faq">
              <div className="product-section-head">
                <span className="product-section-index" aria-hidden="true">
                  FAQ
                </span>
                <h2>Common questions</h2>
              </div>
              <FaqAccordion items={faqs} />
            </section>
          )}

          {related.length > 0 && (
            <section id="next">
              <div className="product-section-head">
                <span className="product-section-index" aria-hidden="true">
                  Next
                </span>
                <h2>Keep going</h2>
              </div>
              <div className="resource-grid">
                {related.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="resource-card is-link"
                  >
                    <div className="resource-card-top">
                      {item.tag && (
                        <span className="resource-tag">{item.tag}</span>
                      )}
                      <ArrowUpRight size={15} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="container">
          <div className="product-cta">
            <div className="product-cta-copy">
              <h2>{contactTitle}</h2>
              <p>{contactBody}</p>
            </div>
            <div className="product-cta-actions">
              <button
                type="button"
                className="btn btn-acid"
                data-demo="demo"
                data-magnetic
              >
                Book a demo
                <ArrowUpRight size={16} />
              </button>
              <a className="btn btn-ghost" href="/pricing">
                See pricing
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
