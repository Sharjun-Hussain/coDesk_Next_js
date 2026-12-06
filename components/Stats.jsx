import { STATS } from "@/data/site";

export default function Stats() {
  return (
    <section className="stats" aria-label="CoDesk in numbers">
      <div className="container">
        <div className="stats-grid" data-reveal-group>
          {STATS.map((stat) => (
            <div className="stat reveal-item" key={stat.label}>
              <div className="stat-value">
                <span
                  data-count={stat.value}
                  data-decimals={stat.decimals || 0}
                >
                  {Number(stat.value).toLocaleString("en-US", {
                    minimumFractionDigits: stat.decimals || 0,
                    maximumFractionDigits: stat.decimals || 0,
                  })}
                </span>
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <p className="stat-label">{stat.label}</p>
              <span className="stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
