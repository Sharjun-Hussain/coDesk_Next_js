import { CLIENTS } from "@/data/site";

export default function LogoMarquee() {
  const track = [...CLIENTS, ...CLIENTS];

  return (
    <section className="proof" aria-label="Companies running on CoDesk">
      <div className="container proof-head">
        <span className="proof-label">Trusted by growing Sri Lankan businesses</span>
        <span className="proof-meta">Retail · Distribution · FMCG · Manufacturing</span>
      </div>

      <ul className="sr-only">
        {CLIENTS.map((client) => (
          <li key={client}>{client}</li>
        ))}
      </ul>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {track.map((client, index) => (
            <span className="marquee-item" key={`${client}-${index}`}>
              <span className="marquee-star">✳</span>
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
