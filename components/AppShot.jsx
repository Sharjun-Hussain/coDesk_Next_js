/* Heights of the 780px-wide close-ups, so the page does not jump on load. */
const CLOSE_HEIGHT = {
  dashboard: 710,
  pos: 1008,
  stock: 750,
  accounting: 749,
  ledger: 707,
  crm: 672,
};

/** Real CoDesk screen in a browser frame. Phones get a readable close-up. */
export default function AppShot({ name, alt, url, priority = false, sizes, blur }) {
  const base = `/app/${name}`;
  return (
    <div className="shot">
      <div className="shot-bar" aria-hidden="true">
        <span className="shot-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="shot-url">{url}</span>
      </div>
      <picture>
        <source
          media="(max-width: 640px)"
          srcSet={`${base}-close.webp`}
          width={780}
          height={CLOSE_HEIGHT[name]}
        />
        <img
          src={`${base}-1920.webp`}
          srcSet={`${base}-960.webp 960w, ${base}-1920.webp 1920w`}
          sizes={sizes}
          width={1920}
          height={1153}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          style={blur ? { backgroundImage: `url(${blur})`, backgroundSize: "cover" } : undefined}
        />
      </picture>
    </div>
  );
}
