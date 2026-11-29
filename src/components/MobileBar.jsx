import { Icon } from "./Icons.jsx";
import { CLINIC } from "../data/clinic.js";
import { useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function MobileBar({ onOpenBooking }) {
  const t = useT();
  const { lang } = useLang();

  return (
    <div className="mobile-bar" aria-label={t.common.bookFull}>
      <a className="mobile-bar-icon" href={`tel:${CLINIC.phonePrimaryRaw}`} aria-label={t.common.call}>
        <Icon name="phone" size={20} />
        <span>{t.common.call}</span>
      </a>
      <a
        className="mobile-bar-icon is-wa"
        href={waLink(quickMessage(lang))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <Icon name="whatsapp" size={20} />
        <span>WhatsApp</span>
      </a>
      <button type="button" className="mobile-bar-book" onClick={onOpenBooking}>
        <Icon name="calendar" size={18} />
        {t.common.book}
      </button>
    </div>
  );
}
