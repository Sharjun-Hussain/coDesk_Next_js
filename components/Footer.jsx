import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { ArrowUpRight } from "./Icons";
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
      { label: "Customers", href: "/#customers" },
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

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" aria-label="CoDesk — back to top">
              <Logo />
            </a>
            <p>
              All-in-one cloud ERP for growing businesses worldwide —
              uniting POS, sales, inventory, CRM, HRM and accounting.
            </p>
            <a className="footer-status" href="/status">
              <i aria-hidden="true" /> All systems operational
            </a>
            <div className="footer-social">
              <a href={SITE.social.linkedin} rel="noopener noreferrer" target="_blank">
                LinkedIn
              </a>
              <a href={SITE.social.x} rel="noopener noreferrer" target="_blank">
                X
              </a>
              <a href={SITE.social.youtube} rel="noopener noreferrer" target="_blank">
                YouTube
              </a>
            </div>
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

        <div className="footer-newsletter">
          <div>
            <span className="footer-newsletter-kicker">Field notes</span>
            <h3>One useful idea for operators, every month.</h3>
          </div>
          <NewsletterForm />
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} CoDesk. A product of{" "}
            <a
              href="https://www.inzeedo.lk"
              rel="noopener noreferrer"
              target="_blank"
            >
              {SITE.legalName}
            </a>
            . All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/privacy#cookies">Cookies</a>
          </div>
          <a className="footer-top-link" href="#top">
            Back to top
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        CODESK
      </div>
    </footer>
  );
}
