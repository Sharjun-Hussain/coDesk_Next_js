import { Fragment } from "react";
import { ArrowUpRight } from "./Icons";
import LiveStage from "./LiveStage";
import { PAGE_SCENES } from "./PageScenes";

/** The coloured opening of every page: words on one side, a moving picture on
    the other. An action with `demo` opens the demo form, the rest are links. */
export default function PageHero({
  crumbs = [],
  crumb,
  title,
  intro,
  meta,
  actions = [],
  scene,
  small = false,
  children,
}) {
  const Picture = PAGE_SCENES[scene];
  return (
    <header className={`mod-hero${small ? " is-small" : ""}`}>
      <div className="mod-hero-text">
        <nav aria-label="Breadcrumb">
          <a href="/">Home</a>
          {crumbs.map((item) => (
            <Fragment key={item.href}>
              <span aria-hidden="true">/</span>
              <a href={item.href}>{item.label}</a>
            </Fragment>
          ))}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb ?? title}</span>
        </nav>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {meta && <p className="mod-hero-meta">{meta}</p>}
        {actions.length > 0 && (
          <div className="mod-actions">
            {actions.map((action, i) => {
              const props = {
                className: `mod-btn${i ? " is-quiet" : ""}`,
                children: (
                  <>
                    {action.label}
                    {i === 0 && <ArrowUpRight size={18} />}
                  </>
                ),
              };
              return action.demo ? (
                <button key={action.label} type="button" data-demo={action.demo} {...props} />
              ) : (
                <a key={action.label} href={action.href} {...props} />
              );
            })}
          </div>
        )}
        {children}
      </div>
      <LiveStage eager>
        <Picture />
      </LiveStage>
    </header>
  );
}
