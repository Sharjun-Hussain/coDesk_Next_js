import { ArrowUpRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound-inner">
        <span className="eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          Error 404
        </span>
        <h1>
          This aisle
          <br />
          <span>is empty.</span>
        </h1>
        <p>
          The page you are looking for has moved, sold out, or never existed.
          The command center is still where you left it.
        </p>
        <div className="notfound-actions">
          <a className="btn btn-acid btn-lg" href="/">
            Back to CoDesk
            <ArrowUpRight size={18} />
          </a>
          <a className="btn btn-ghost btn-lg" href="/#pricing">
            See pricing
          </a>
        </div>
      </div>
      <span className="notfound-word" aria-hidden="true">
        404
      </span>
    </section>
  );
}
