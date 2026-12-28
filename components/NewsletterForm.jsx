import { ArrowUpRight } from "./Icons";
import { whatsappLink } from "@/data/whatsapp";

export default function NewsletterForm() {
  return (
    <div className="newsletter">
      <a
        className="btn btn-acid"
        href={whatsappLink("Hi CoDesk, please send me your product updates.")}
        target="_blank"
        rel="noopener noreferrer"
      >
        Get updates on WhatsApp
        <ArrowUpRight size={18} />
      </a>
      <p className="newsletter-note">
        Opens WhatsApp with a ready message. Just press send.
      </p>
    </div>
  );
}
