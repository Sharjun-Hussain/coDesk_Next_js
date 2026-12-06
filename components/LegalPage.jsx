import { SITE } from "@/data/site";
import { ArrowUpRight } from "./Icons";

export default function LegalPage({ eyebrow, title, intro, updated, sections }) {
  return (
    <article className="legal-page">
      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <span className="legal-toc-label">On this page</span>
          <ol>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>0{index + 1}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
          <a className="legal-back" href="/">
            <span aria-hidden="true">←</span> Back to CoDesk
          </a>
        </aside>

        <div className="legal-body">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <span className="eyebrow" data-reveal>
            <span className="eyebrow-mark" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 data-reveal>{title}</h1>
          <p className="legal-updated" data-reveal>
            Last updated {updated}
          </p>
          <p className="legal-intro" data-reveal>
            {intro}
          </p>

          {sections.map((section) => (
            <section id={section.id} key={section.id} data-reveal>
              <h2>{section.title}</h2>
              {section.body.map((paragraph, index) => (
                <p key={`${section.id}-${index}`}>{paragraph}</p>
              ))}
            </section>
          ))}

          <div className="legal-contact" data-reveal>
            <h2>Still have questions?</h2>
            <p>
              Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and a human
              on our team will reply within one business day.
            </p>
            <a className="link-arrow" href={`mailto:${SITE.email}`}>
              Contact CoDesk
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
