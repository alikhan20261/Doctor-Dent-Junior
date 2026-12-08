import CopyField from "../components/CopyField.jsx";
import { Icon } from "../components/Icons.jsx";
import { CLINIC, FACILITIES, HOURS, LANDMARKS, MAIN_BRANCH } from "../data/clinic.js";
import { tr, useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Contacts({ navigate }) {
  const { lang } = useLang();
  const t = useT();
  const c = t.contacts;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.nav.contacts}</span>
          <h1>{c.title}</h1>
          <p>{c.lead}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container branch-layout">
          <article className="branch-card">
            <div className="branch-head">
              <span className="branch-badge">
                <Icon name="pin" size={16} />
                {tr(MAIN_BRANCH.district, lang)}
              </span>
              <h2>{tr(MAIN_BRANCH.title, lang)}</h2>
              <p className="branch-sub">{tr(MAIN_BRANCH.floorNote, lang)}</p>
            </div>

            <div className="branch-fields">
              <CopyField label={c.address} value={tr(MAIN_BRANCH.address, lang)} icon="copy" />
              <CopyField
                label={c.phone}
                value={MAIN_BRANCH.phone ?? CLINIC.phonePrimary}
                href={`tel:${MAIN_BRANCH.phoneRaw ?? CLINIC.phonePrimaryRaw}`}
                icon="phone"
              />
              <CopyField
                label={t.common.whatsapp}
                value={CLINIC.whatsapp}
                href={waLink(quickMessage(lang))}
                icon="whatsapp"
              />
              <div className="branch-hours">
                <span className="copy-field-label">{c.hours}</span>
                <div className="hours-row">
                  <Icon name="clock" size={17} />
                  <strong>{tr(HOURS, lang)}</strong>
                </div>
              </div>
            </div>

            <div className="branch-actions">
              <a className="btn btn-primary" href={MAIN_BRANCH.routeUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="route" size={18} />
                {c.route}
              </a>
              <a className="btn btn-outline" href={MAIN_BRANCH.mapUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={17} />
                {c.openMap}
              </a>
              <a
                className="btn btn-whatsapp"
                href={waLink(quickMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={17} />
                {t.common.whatsapp}
              </a>
            </div>

            <div className="branch-map">
              <div className="branch-map-bg" aria-hidden="true" />
              <div className="branch-map-pin">
                <Icon name="pin" size={22} />
                <div>
                  <strong>{CLINIC.name}</strong>
                  <span>{tr(MAIN_BRANCH.address, lang)}</span>
                </div>
              </div>
              <a className="branch-map-link" href={MAIN_BRANCH.routeUrl} target="_blank" rel="noopener noreferrer">
                {c.route}
                <Icon name="arrow" size={15} />
              </a>
            </div>
          </article>

          <aside className="branch-side">
            <div className="side-card">
              <h2>{c.landmarks}</h2>
              <ul className="side-list">
                {LANDMARKS.map((item) => (
                  <li key={tr(item, lang)}>
                    <Icon name="pin" size={16} />
                    <span>{tr(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-card">
              <h2>{c.facilities}</h2>
              <ul className="side-list">
                {FACILITIES.map((item) => (
                  <li key={tr(item, lang)}>
                    <Icon name="check" size={16} />
                    <span>{tr(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-card">
              <h2>{c.social}</h2>
              <a
                className="social-row"
                href={waLink(quickMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={18} />
                <span>{CLINIC.whatsapp}</span>
                <Icon name="arrow" size={15} />
              </a>
              {CLINIC.instagramUrl ? (
                <a
                  className="social-row"
                  href={CLINIC.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="instagram" size={18} />
                  <span>@{CLINIC.instagram}</span>
                  <Icon name="arrow" size={15} />
                </a>
              ) : null}
              {CLINIC.telegramUrl ? (
                <a
                  className="social-row"
                  href={CLINIC.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="telegram" size={18} />
                  <span>Telegram</span>
                  <Icon name="arrow" size={15} />
                </a>
              ) : null}
              {CLINIC.tiktokUrl ? (
                <a
                  className="social-row"
                  href={CLINIC.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="tiktok" size={18} />
                  <span>TikTok</span>
                  <Icon name="arrow" size={15} />
                </a>
              ) : null}
              <a className="social-row" href={`tel:${CLINIC.phoneSecondRaw}`}>
                <Icon name="phone" size={18} />
                <span>{CLINIC.phoneSecond}</span>
                <Icon name="arrow" size={15} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-tinted section-tight">
        <div className="container info-grid">
          <div>
            <h2>{c.howToGet}</h2>
            <p>{c.howToGetText}</p>
          </div>
          <div className="info-card">
            <h3>{c.legal}</h3>
            <p>
              {c.legalName}: {CLINIC.legalName}
            </p>
            <p>
              {c.bin}: {CLINIC.bin}
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="cta-band">
            <div className="cta-copy">
              <h2>{c.bookingTitle}</h2>
              <p>{c.bookingText}</p>
              <div className="cta-actions">
                <button type="button" className="btn btn-white" onClick={() => navigate("/booking")}>
                  {t.common.bookFull}
                  <Icon name="arrow" size={17} />
                </button>
                <a className="btn btn-whatsapp" href={`tel:${CLINIC.phonePrimaryRaw}`}>
                  <Icon name="phone" size={17} />
                  {CLINIC.phonePrimary}
                </a>
              </div>
            </div>
            <ul className="cta-list">
              <li>
                <Icon name="clock" size={18} />
                {tr(HOURS, lang)}
              </li>
              <li>
                <Icon name="calendar" size={18} />
                {lang === "kz" ? "Демалыссыз, аптасына 7 күн" : "7 дней в неделю, без выходных"}
              </li>
              <li>
                <Icon name="pin" size={18} />
                {tr(MAIN_BRANCH.address, lang)}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
