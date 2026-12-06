"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { ArrowUpRight } from "./Icons";

export default function LegalPage({ eyebrow, title, intro, updated, sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    if (!sections.length) return;

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -62% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <article className="legal-page">
      <div className="pricing-page-crumb">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
        </div>
      </div>

      <header className="legal-hero">
        <div className="container">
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
        </div>
      </header>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <span className="legal-toc-label">On this page</span>
          <ol>
            {sections.map((section, index) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id} className={isActive ? "is-active" : undefined}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveId(section.id);
                      document
                        .getElementById(section.id)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    <span>0{index + 1}</span>
                    {section.title}
                  </a>
                </li>
              );
            })}
          </ol>
          <a className="legal-back" href="/">
            <span aria-hidden="true">←</span> Back to Homepage
          </a>
        </aside>

        <div className="legal-body">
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
