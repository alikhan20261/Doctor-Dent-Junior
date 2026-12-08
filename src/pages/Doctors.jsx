import { Icon } from "../components/Icons.jsx";
import { CLINIC, DOCTORS } from "../data/clinic.js";
import { tr, useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Doctors({ navigate }) {
  const { lang } = useLang();
  const t = useT();

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.nav.doctors}</span>
          <h1>{t.doctors.title}</h1>
          <p>{t.doctors.lead}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="doctor-page-grid">
            {DOCTORS.map((doctor) => (
              <article className="doctor-page-card" key={doctor.id}>
                <div className="doctor-page-top">
                  <span className="avatar avatar-xl">
                    {doctor.photo ? (
                      <img src={doctor.photo} alt={doctor.name} loading="lazy" />
                    ) : (
                      doctor.initials
                    )}
                  </span>
                  <div>
                    <h2>{doctor.name}</h2>
                    <p className="doctor-role">{tr(doctor.role, lang)}</p>
                    <p className="doctor-exp">
                      {t.doctors.experience}: {tr(doctor.experience, lang)}
                    </p>
                  </div>
                </div>
                <p className="doctor-about">{tr(doctor.about, lang)}</p>
                <div className="tag-row">
                  {doctor.tags.map((tag) => (
                    <span className="tag" key={tr(tag, lang)}>
                      {tr(tag, lang)}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => navigate(`/booking?doctor=${doctor.id}`)}
                >
                  {t.doctors.bookDoctor}
                  <Icon name="arrow" size={15} />
                </button>
              </article>
            ))}
          </div>
          <p className="page-note">{t.doctors.note}</p>
        </div>
      </section>

      <section className="section section-tinted section-tight">
        <div className="container">
          <div className="help-band">
            <div>
              <h2>{t.booking.quickTitle}</h2>
              <p>{t.booking.quickText}</p>
              <p className="help-band-meta">
                {CLINIC.rating} ★ · 2GIS · {CLINIC.reviewsCount} {t.common.reviewsWord}
              </p>
            </div>
            <a
              className="btn btn-whatsapp"
              href={waLink(quickMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} />
              {t.booking.quickButton}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
