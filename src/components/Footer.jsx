import { Icon } from "./Icons.jsx";
import { ADDRESS, CLINIC, HOURS } from "../data/clinic.js";
import { tr, useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Footer({ navigate }) {
  const t = useT();
  const { lang } = useLang();

  const links = [
    ["/", t.nav.home],
    ["/services", t.nav.services],
    ["/doctors", t.nav.doctors],
    ["/booking", t.nav.booking],
    ["/reviews", t.nav.reviews],
    ["/contacts", t.nav.contacts],
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a
            className="logo logo-light"
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            <span className="logo-mark">
              <Icon name="tooth" size={24} />
            </span>
            <span className="logo-text">
              <strong>Doctor Dent</strong>
              <span>Junior</span>
            </span>
          </a>
          <p>{t.footer.about}</p>
          <div className="footer-socials">
            <a href={`tel:${CLINIC.phonePrimaryRaw}`} aria-label={t.common.call}>
              <Icon name="phone" size={18} />
            </a>
            <a href={waLink(quickMessage(lang))} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <Icon name="whatsapp" size={18} />
            </a>
            {CLINIC.instagramUrl ? (
              <a
                href={CLINIC.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Icon name="instagram" size={18} />
              </a>
            ) : null}
            {CLINIC.telegramUrl ? (
              <a
                href={CLINIC.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
              >
                <Icon name="telegram" size={18} />
              </a>
            ) : null}
            {CLINIC.tiktokUrl ? (
              <a
                href={CLINIC.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <Icon name="tiktok" size={18} />
              </a>
            ) : null}
            <a href={CLINIC.mapUrl} target="_blank" rel="noopener noreferrer" aria-label="2GIS">
              <Icon name="pin" size={18} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>{t.footer.navTitle}</h3>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={`#${href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(href);
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>{t.footer.contactsTitle}</h3>
          <ul className="footer-contact-list">
            <li>
              <Icon name="pin" size={17} />
              <span>{tr(ADDRESS, lang)}</span>
            </li>
            <li>
              <Icon name="clock" size={17} />
              <span>{tr(HOURS, lang)}</span>
            </li>
            <li>
              <Icon name="phone" size={17} />
              <a href={`tel:${CLINIC.phonePrimaryRaw}`}>{CLINIC.phonePrimary}</a>
            </li>
            <li>
              <Icon name="whatsapp" size={17} />
              <a href={waLink(quickMessage(lang))} target="_blank" rel="noopener noreferrer">
                {CLINIC.whatsapp}
              </a>
            </li>
            {CLINIC.instagramUrl ? (
              <li>
                <Icon name="instagram" size={17} />
                <a href={CLINIC.instagramUrl} target="_blank" rel="noopener noreferrer">
                  @{CLINIC.instagram}
                </a>
              </li>
            ) : null}
            {CLINIC.telegramUrl ? (
              <li>
                <Icon name="telegram" size={17} />
                <a href={CLINIC.telegramUrl} target="_blank" rel="noopener noreferrer">
                  Telegram
                </a>
              </li>
            ) : null}
            {CLINIC.tiktokUrl ? (
              <li>
                <Icon name="tiktok" size={17} />
                <a href={CLINIC.tiktokUrl} target="_blank" rel="noopener noreferrer">
                  TikTok
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {CLINIC.name}. {t.footer.rights}
        </span>
        <span className="footer-legal">
          {CLINIC.legalName} · {t.contacts.bin} {CLINIC.bin}
        </span>
      </div>
      <div className="container footer-disclaimer">
        <p>{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
