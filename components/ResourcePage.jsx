import { SITE } from "@/data/site";
import { ArrowUpRight } from "./Icons";
import FaqAccordion from "./FaqAccordion";
import PageHero from "./PageHero";
import PageToc from "./PageToc";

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
  title,
  metaLabel,
  intro,
  heroActions,
  scene,
  color = "#6a2ff0",
  crumbs,
  small,
  sections,
  contactTitle = "Still need a hand?",
  contactBody,
}) {
  return (
    <article className="page" style={{ "--c": color }}>
      <PageHero
        crumbs={crumbs}
        title={title}
        intro={small ? undefined : intro}
        meta={metaLabel}
        actions={heroActions}
        scene={scene}
        small={small}
      />

      <div className="container page-layout">
        <PageToc items={sections.map(({ id, title: label }) => ({ id, title: label }))} />

        <div className="page-body">
          {small && <p className="page-lead">{intro}</p>}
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
                <FaqAccordion items={section.faqs} />
              )}
            </section>
          ))}

          <div className="page-contact">
            <h2>{contactTitle}</h2>
            <p>
              {contactBody || (
                <>
                  Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call{" "}
                  <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>. We reply within one
                  business day.
                </>
              )}
            </p>
            <a className="mod-btn" href={`mailto:${SITE.email}`}>
              Email us
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
