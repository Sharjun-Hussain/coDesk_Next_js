import { SITE } from "@/data/site";
import { whatsappLink } from "@/data/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={whatsappLink("Hi CoDesk, I would like to know more about your system.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with CoDesk on WhatsApp, ${SITE.phoneDisplay}`}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.97L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.07.9.92-2.98-.2-.31a8.22 8.22 0 1 1 6.85 3.72Zm4.52-6.15c-.25-.13-1.47-.73-1.7-.81-.22-.09-.39-.13-.55.12-.17.25-.64.81-.78.97-.15.17-.29.19-.54.07a6.75 6.75 0 0 1-3.36-2.94c-.25-.44.25-.4.73-1.35.08-.17.04-.31-.02-.44l-.76-1.83c-.2-.48-.4-.42-.55-.42h-.47c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.16 1.75 2.67 4.24 3.74 1.58.68 2.2.74 2.99.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29Z" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
