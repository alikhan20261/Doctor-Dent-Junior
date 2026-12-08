import { useEffect } from "react";
import { Icon } from "../components/Icons.jsx";
import { SERVICES } from "../data/clinic.js";
import { tr, useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Services({ navigate, focus }) {
  const { lang } = useLang();
  const t = useT();

  useEffect(() => {
    if (!focus) return;
    const el = document.getElementById(focus);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focus]);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.nav.services}</span>
          <h1>{t.services.title}</h1>
          <p>{t.services.lead}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="price-note">
            <Icon name="shield" size={18} />
            <p>{t.services.note}</p>
          </div>

          <div className="service-list">
            {SERVICES.map((item) => (
              <article className="service-row" id={item.id} key={item.id}>
                <span className="service-row-icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <div className="service-row-main">
                  <h2>{tr(item.name, lang)}</h2>
                  <p>{tr(item.description, lang)}</p>
                  <div className="service-row-meta">
                    <span>
                      <Icon name="clock" size={15} />
                      {t.services.duration}: {tr(item.duration, lang)}
                    </span>
                    <span>
                      <Icon name="check" size={15} />
                      {lang === "kz" ? "Балаларға арналған" : "Для детей"}
                    </span>
                    {tr(item.badge, lang) ? <span className="tag">{tr(item.badge, lang)}</span> : null}
                  </div>
                </div>
                <div className="service-row-side">
                  <span className="service-row-label">{t.services.price}</span>
                  <span className="price price-lg">{tr(item.price, lang)}</span>
                  <span className="service-row-note">{tr(item.priceNote, lang)}</span>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/booking?service=${item.id}`)}
                  >
                    {t.common.book}
                    <Icon name="arrow" size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted section-tight">
        <div className="container">
          <div className="help-band">
            <div>
              <h2>{t.services.helpTitle}</h2>
              <p>{t.services.helpText}</p>
            </div>
            <a
              className="btn btn-whatsapp"
              href={waLink(quickMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} />
              {t.common.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
