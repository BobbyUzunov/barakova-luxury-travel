import type { Locale } from "../../constants/content";
import {
  getMessengerAriaLabel,
  getWhatsappHref,
  viberHref,
} from "../../constants/site";

type MessengerLinksProps = {
  locale: Locale;
  className?: string;
};

function ChatIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M12 3.5c-4.7 0-8.5 3.4-8.5 7.6 0 2.3 1.1 4.3 2.9 5.7l-.6 3.7 3.6-2c.8.2 1.7.3 2.6.3 4.7 0 8.5-3.4 8.5-7.7S16.7 3.5 12 3.5Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function MessengerLinks({ locale, className }: MessengerLinksProps) {
  return (
    <div className={["messenger-links", className].filter(Boolean).join(" ")}>
      <a
        aria-label={getMessengerAriaLabel("Viber", locale)}
        className="messenger-link"
        href={viberHref}
      >
        <ChatIcon />
        Viber
      </a>
      <a
        aria-label={getMessengerAriaLabel("WhatsApp", locale)}
        className="messenger-link"
        href={getWhatsappHref(locale)}
        rel="noopener noreferrer"
        target="_blank"
      >
        <ChatIcon />
        WhatsApp
      </a>
    </div>
  );
}
