import FooterStreet from "./FooterStreet";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { ArrowUpRight, Mail, Phone } from "./Icons";
import { SITE } from "@/data/site";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "/#platform" },
      { label: "Core modules", href: "/#modules" },
      { label: "Sales & POS", href: "/core/sales" },
      { label: "Accounting", href: "/core/accounting" },
      { label: "CRM", href: "/core/crm" },
      { label: "HRM & payroll", href: "/core/hrm" },
      { label: "Industries", href: "/#industries" },
      { label: "Marketplace", href: "/#marketplace" },
      { label: "Mobile apps", href: "/#mobile" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Why CoDesk", href: "/#why" },
      { label: "Contact", href: `mailto:${SITE.email}` },
      { label: "Careers", href: `mailto:${SITE.email}?subject=Careers%20at%20CoDesk` },
      { label: "Partner program", href: "/partners" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Help centre", href: "/help" },
      { label: "Tutorials", href: "/tutorials" },
      { label: "API documentation", href: "/docs" },
      { label: "Webhooks", href: "/docs/webhooks" },
      { label: "Apps", href: "/docs/apps" },
      { label: "Migration guide", href: "/migration" },
      { label: "System status", href: "/status" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Data processing", href: "/privacy#data" },
      { label: "Security", href: "/privacy#security" },
    ],
  },
];

const SOCIAL = [
  ["LinkedIn", SITE.social.linkedin],
  ["X", SITE.social.x],
  ["YouTube", SITE.social.youtube],
].filter(([, href]) => href);

const ROLL = ["#ffd640", "#ff8fc2", "#6ee7b7", "#a9c9ff", "#ffab70", "#c3a6ff", "#ffd640"];

/** The maker's name. Its letters roll over one after another. */
function Credit() {
  return (
    <a
      className="footer-credit"
      href="https://www.inzeedo.lk"
      rel="noopener noreferrer"
      target="_blank"
      aria-label={`A product of ${SITE.legalName}`}
    >
      <small>A product of</small>
      <span className="footer-roll" aria-hidden="true">
        {[..."Inzeedo"].map((letter, i) => (
          <span key={i} style={{ "--i": i }}>
            <i>
              <b>{letter}</b>
              <b style={{ color: ROLL[i] }}>{letter}</b>
              <b>{letter}</b>
            </i>
          </span>
        ))}
      </span>
      <span className="footer-credit-go" aria-hidden="true">
        <ArrowUpRight size={24} />
      </span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" aria-label="CoDesk - back to top">
              <Logo />
            </a>
            <p>One system for your whole business, made for Sri Lanka.</p>
            <ul className="footer-contact">
              <li>
                <a href={`tel:${SITE.phone}`}>
                  <Phone size={18} />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <Mail size={18} />
                  {SITE.email}
                </a>
              </li>
            </ul>
            <NewsletterForm />
            {SOCIAL.length > 0 && (
              <div className="footer-social">
                {SOCIAL.map(([label, href]) => (
                  <a key={label} href={href} rel="noopener noreferrer" target="_blank">
                    {label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav className="footer-columns" aria-label="Footer navigation">
            {COLUMNS.map((column) => (
              <div className="footer-column" key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <FooterStreet />

      <div className="container footer-bottom">
        <Credit />
        <div className="footer-legal">
          <div>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/privacy#cookies">Cookies</a>
            <a href="#top">Back to top</a>
          </div>
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
