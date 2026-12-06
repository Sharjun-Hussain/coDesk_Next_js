"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { ArrowUpRight } from "./Icons";

/*
 * Media support (add screenshots/video to any section):
 *
 *   section.media   = { src, alt, caption }            full-width screenshot
 *   section.video   = { src, caption, poster }         YouTube/Vimeo URL or .mp4
 *   section.gallery = [{ src, alt, caption }, ...]     2-3 side-by-side shots
 *   section.steps[] = { title, detail, shot: { src, alt, caption } }
 *
 * Images live at /images/tutorials/<page-slug>/step-N.png (public dir).
 * Sections render text-only until a src is provided, so pages written
 * before screenshots exist are unaffected.
 */

function videoEmbed(src) {
  if (!src) return null;
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(src)) return { type: "file", src };
  const yt = src.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/
  );
  if (yt) return { type: "iframe", src: `https://www.youtube.com/embed/${yt[1]}` };
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { type: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}` };
  return { type: "iframe", src };
}

function VideoBlock({ video }) {
  const embed = videoEmbed(video.src);
  if (!embed) return null;
  return (
    <figure className="resource-video">
      {embed.type === "file" ? (
        <video controls preload="metadata" poster={video.poster} src={embed.src} />
      ) : (
        <iframe
          src={embed.src}
          title={video.title || video.caption || "Tutorial video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
      {(video.caption || video.title) && (
        <figcaption>{video.caption || video.title}</figcaption>
      )}
    </figure>
  );
}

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
                    <span>{String(index + 1).padStart(2, "0")}</span>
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

              {section.media && section.media.src && (
                <figure className="resource-media">
                  <img
                    src={section.media.src}
                    alt={section.media.alt || section.title}
                    loading="lazy"
                  />
                  {section.media.caption && (
                    <figcaption>{section.media.caption}</figcaption>
                  )}
                </figure>
              )}

              {section.video && section.video.src && (
                <VideoBlock video={section.video} />
              )}

              {section.note && (
                <div className="resource-note" role="note">
                  <span className="resource-note-mark" aria-hidden="true">
                    !
                  </span>
                  <p>{section.note}</p>
                </div>
              )}

              {section.list && section.list.length > 0 && (
                <ul className="resource-list">
                  {section.list.map((entry, index) => (
                    <li key={`${section.id}-li-${index}`}>{entry}</li>
                  ))}
                </ul>
              )}

              {section.steps && section.steps.length > 0 && (
                <ol className="resource-steps">
                  {section.steps.map((step, index) => (
                    <li key={`${section.id}-step-${index}`}>
                      <strong>{step.title}</strong>
                      <span>{step.detail}</span>
                      {step.shot && step.shot.src && (
                        <figure className="resource-shot">
                          <img
                            src={step.shot.src}
                            alt={step.shot.alt || step.title}
                            loading="lazy"
                          />
                          {step.shot.caption && (
                            <figcaption>{step.shot.caption}</figcaption>
                          )}
                        </figure>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              {section.gallery && section.gallery.length > 0 && (
                <div className="resource-gallery">
                  {section.gallery
                    .filter((item) => item.src)
                    .map((item, index) => (
                      <figure key={`${section.id}-gal-${index}`}>
                        <img
                          src={item.src}
                          alt={item.alt || item.caption || ""}
                          loading="lazy"
                        />
                        {item.caption && <figcaption>{item.caption}</figcaption>}
                      </figure>
                    ))}
                </div>
              )}

              {section.table && (
                <div className="resource-table-wrap">
                  <table className="resource-table">
                    {section.table.head && (
                      <thead>
                        <tr>
                          {section.table.head.map((cell) => (
                            <th key={cell} scope="col">
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody>
                      {section.table.rows.map((row, rowIndex) => (
                        <tr key={`${section.id}-tr-${rowIndex}`}>
                          {row.map((cell, cellIndex) => (
                            <td key={`${section.id}-td-${rowIndex}-${cellIndex}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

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
                      <div className="status-row-top">
                        <div className="status-row-main">
                          <strong>{svc.name}</strong>
                          <span>{svc.detail}</span>
                        </div>
                        <span className="status-badge">
                          <i aria-hidden="true" />
                          {svc.state}
                        </span>
                      </div>
                      <div
                        className="status-bars"
                        aria-label={`${svc.name} 90-day uptime history`}
                      >
                        {Array.from({ length: 45 }).map((_, idx) => (
                          <span key={idx} className="status-bar" />
                        ))}
                      </div>
                      <div className="status-row-foot">
                        <span>90 days ago</span>
                        <span className="status-uptime">{svc.uptime}</span>
                        <span>Today</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {(section.codes || (section.code ? [section.code] : [])).map(
                (snippet, index) => (
                  <div
                    className="resource-code"
                    key={`${section.id}-code-${index}`}
                  >
                    <div className="resource-code-head">
                      <span>{snippet.label}</span>
                    </div>
                    <pre>
                      <code>{snippet.snippet}</code>
                    </pre>
                  </div>
                )
              )}

              {section.faqs && section.faqs.length > 0 && (
                <div className="resource-faq">
                  {section.faqs.map((faq, index) => (
                    <details key={`${section.id}-faq-${index}`}>
                      <summary>{faq.q}</summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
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

