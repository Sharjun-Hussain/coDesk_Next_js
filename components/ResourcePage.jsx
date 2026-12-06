"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { ArrowUpRight } from "./Icons";

export default function ResourcePage({
  eyebrow,
  title,
  metaLabel,
  intro,
  heroActions,
  heroStatus,
  sections,
  contactTitle = "Still need a hand?",
  contactBody,
}) {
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
          <span className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1>{title}</h1>
          {heroStatus && (
            <div className="resource-status-pill">
              <i aria-hidden="true" />
              <span>{heroStatus}</span>
            </div>
          )}
          {metaLabel && <p className="legal-updated">{metaLabel}</p>}
          <p className="legal-intro">{intro}</p>
          {heroActions && heroActions.length > 0 && (
            <div className="resource-hero-actions">
              {heroActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className={
                    action.primary ? "btn btn-primary" : "btn btn-ghost"
                  }
                >
                  {action.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <span className="legal-toc-label">On this page</span>
          <ol>
            {sections.map((section, index) => {
              const isActive = activeId === section.id;
              return (
                <li
                  key={section.id}
                  className={isActive ? "is-active" : undefined}
                >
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
            <section id={section.id} key={section.id}>
              <h2>{section.title}</h2>

              {section.body?.map((paragraph, index) => (
                <p key={`${section.id}-p-${index}`}>{paragraph}</p>
              ))}

              {section.items && section.items.length > 0 && (
                <div className="resource-grid">
                  {section.items.map((item) => {
                    const Wrapper = item.href ? "a" : "div";
                    return (
                      <Wrapper
                        key={item.title}
                        href={item.href}
                        className={`resource-card${item.href ? " is-link" : ""}`}
                      >
                        <div className="resource-card-top">
                          {item.tag && (
                            <span className="resource-tag">{item.tag}</span>
                          )}
                          {item.href && <ArrowUpRight size={15} />}
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.detail}</p>
                      </Wrapper>
                    );
                  })}
                </div>
              )}

              {section.statuses && section.statuses.length > 0 && (
                <div className="status-list">
                  {section.statuses.map((svc) => (
                    <div className="status-row" key={svc.name}>
                      <div className="status-row-main">
                        <strong>{svc.name}</strong>
                        <span>{svc.detail}</span>
                      </div>
                      <div className="status-row-meta">
                        <span className="status-uptime">{svc.uptime}</span>
                        <span className="status-badge">
                          <i aria-hidden="true" />
                          {svc.state}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.code && (
                <div className="resource-code">
                  <div className="resource-code-head">
                    <span>{section.code.label}</span>
                  </div>
                  <pre>
                    <code>{section.code.snippet}</code>
                  </pre>
                </div>
              )}
            </section>
          ))}

          <div className="legal-contact">
            <h2>{contactTitle}</h2>
            <p>
              {contactBody || (
                <>
                  Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or
                  call {SITE.phone} and our Colombo team will reply within one
                  business day.
                </>
              )}
            </p>
            <a className="link-arrow" href={`mailto:${SITE.email}`}>
              Contact CoDesk Support
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

