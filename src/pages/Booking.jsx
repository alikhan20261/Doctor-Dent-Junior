import { Icon } from "../components/Icons.jsx";
import BookingWizard from "../components/BookingWizard.jsx";
import { CLINIC, HOURS, SHORT_ADDRESS } from "../data/clinic.js";
import { tr, useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Booking({ query, navigate }) {
  const { lang } = useLang();
  const t = useT();

  return (
    <>
      <section className="page-head page-head-compact">
        <div className="container">
          <span className="eyebrow">{t.nav.booking}</span>
          <h1>{t.booking.title}</h1>
          <p>{t.booking.lead}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container booking-layout">
          <BookingWizard initialService={query.service} initialDoctor={query.doctor} />

          <aside className="booking-side">
            <div className="side-card">
              <h2>{t.contacts.branchTitle}</h2>
              <ul className="side-list">
                <li>
                  <Icon name="pin" size={17} />
                  <span>{tr(SHORT_ADDRESS, lang)}</span>
                </li>
                <li>
                  <Icon name="clock" size={17} />
                  <span>{tr(HOURS, lang)}</span>
                </li>
                <li>
                  <Icon name="phone" size={17} />
                  <a href={`tel:${CLINIC.phonePrimaryRaw}`}>{CLINIC.phonePrimary}</a>
                </li>
              </ul>
              <a
                className="btn btn-whatsapp btn-sm btn-block"
                href={waLink(quickMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={17} />
                {t.booking.quickButton}
              </a>
            </div>

            <div className="side-card side-card-muted">
              <h2>{t.booking.quickTitle}</h2>
              <p>{t.booking.quickText}</p>
              <button type="button" className="link-arrow" onClick={() => navigate("/services")}>
                {t.common.allServices}
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
