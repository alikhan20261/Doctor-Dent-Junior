import { Icon } from "../components/Icons.jsx";
import { CLINIC, REVIEWS, SERVICES, DOCTORS, HOURS } from "../data/clinic.js";
import { tr, useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Home({ navigate }) {
  const { lang } = useLang();
  const t = useT();
  const h = t.home;

  const featured = SERVICES.filter((item) => item.featured).slice(0, 4);
  const doctors = DOCTORS.slice(0, 4);
  const reviews = REVIEWS.slice(0, 3);

  const goBooking = () => navigate("/booking");

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img src="/images/hero.jpg" alt="" width="1392" height="752" />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">{h.kicker}</span>
            <h1>{h.title}</h1>
            <p>{h.text}</p>
            <div className="hero-actions">
              <button type="button" className="btn btn-white" onClick={goBooking}>
                {t.common.bookFull}
                <Icon name="arrow" size={17} />
              </button>
              <a className="hero-phone" href={`tel:${CLINIC.phonePrimaryRaw}`}>
                <span>{h.orCall}</span>
                <strong>{CLINIC.phonePrimary}</strong>
              </a>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-stat">
              <strong>{h.stat1Value}</strong>
              <span>{h.stat1Label}</span>
            </div>
            <div className="hero-badge">
              <Icon name="star" size={16} />
              <span>
                <strong>{CLINIC.rating}</strong> — {h.stat2Label}
              </span>
            </div>
          </div>
        </div>
        <div className="hero-strip container">
          <div>
            <Icon name="clock" size={18} />
            <span>{tr(HOURS, lang)}</span>
          </div>
          <div>
            <Icon name="pin" size={18} />
            <span>ул. Туркестан, 8 · «Олимп палас»</span>
          </div>
          <div>
            <Icon name="shield" size={18} />
            <span>{lang === "kz" ? "Анестезиолог бақылауы" : "Наблюдение анестезиолога"}</span>
          </div>
        </div>
      </section>

      <section className="section about">
        <div className="container about-grid">
          <div className="about-collage" aria-hidden="true">
            <figure className="collage-item collage-1">
              <img src="/images/about-model.jpg" alt="" width="1184" height="880" loading="lazy" />
            </figure>
            <figure className="collage-item collage-2">
              <img src="/images/about-room.jpg" alt="" width="1184" height="880" loading="lazy" />
            </figure>
            <figure className="collage-item collage-3">
              <img src="/images/about-girl.jpg" alt="" width="1024" height="1024" loading="lazy" />
            </figure>
            <div className="collage-note">
              <strong>{lang === "kz" ? "2 жастан" : "С 2 лет"}</strong>
              <span>{lang === "kz" ? "қабылдаймыз" : "принимаем детей"}</span>
            </div>
          </div>

          <div className="about-copy">
            <span className="eyebrow">{h.aboutKicker}</span>
            <h2>{h.aboutTitle}</h2>
            <p>{h.aboutText1}</p>
            <p>{h.aboutText2}</p>
            <ul className="check-list">
              {[h.aboutBullet1, h.aboutBullet2, h.aboutBullet3].map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="about-actions">
              <button type="button" className="btn btn-primary" onClick={goBooking}>
                {t.common.book}
                <Icon name="arrow" size={16} />
              </button>
              <button type="button" className="btn btn-outline" onClick={() => navigate("/doctors")}>
                {t.common.allDoctors}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{h.servicesKicker}</span>
              <h2>{h.servicesTitle}</h2>
            </div>
            <div className="section-head-side">
              <p>{h.servicesText}</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate("/services")}>
                {t.common.allServices}
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </div>

          <div className="service-cards">
            {featured.map((item, index) => (
              <article className="service-card" key={item.id}>
                <div className="service-card-top">
                  <span className="service-num">{String(index + 1).padStart(2, "0")}/</span>
                  <span className="service-icon">
                    <Icon name={item.icon} size={22} />
                  </span>
                </div>
                <h3>{tr(item.name, lang)}</h3>
                <p>{tr(item.short, lang)}</p>
                <div className="service-card-bottom">
                  <span className="price">{tr(item.price, lang)}</span>
                  <button type="button" className="link-arrow" onClick={() => navigate(`/services?focus=${item.id}`)}>
                    {t.common.more}
                    <Icon name="arrow" size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{h.doctorsKicker}</span>
              <h2>{h.doctorsTitle}</h2>
            </div>
            <div className="section-head-side">
              <p>{h.doctorsText}</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate("/doctors")}>
                {t.common.allDoctors}
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </div>

          <div className="doctor-cards">
            {doctors.map((doctor) => (
              <article className="doctor-card" key={doctor.id}>
                <span className="avatar avatar-lg">{doctor.initials}</span>
                <h3>{doctor.name}</h3>
                <p className="doctor-role">{tr(doctor.role, lang)}</p>
                <p className="doctor-exp">{tr(doctor.experience, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">{h.whyKicker}</span>
              <h2>{h.whyTitle}</h2>
            </div>
          </div>
          <div className="why-grid">
            {[
              ["moon", h.why1Title, h.why1Text],
              ["shield", h.why2Title, h.why2Text],
              ["clock", h.why3Title, h.why3Text],
              ["pin", h.why4Title, h.why4Text],
            ].map(([icon, title, text]) => (
              <article className="why-card" key={title}>
                <span className="why-icon">
                  <Icon name={icon} size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{h.reviewsKicker}</span>
              <h2>{h.reviewsTitle}</h2>
            </div>
            <div className="section-head-side rating-inline">
              <span className="rating-value">{CLINIC.rating}</span>
              <div>
                <span className="stars" aria-label="5 из 5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={14} />
                  ))}
                </span>
                <span className="rating-meta">
                  {CLINIC.ratingsCount} {t.reviews.ratingsLabel} · 2GIS
                </span>
              </div>
            </div>
          </div>

          <div className="review-cards">
            {reviews.map((review) => (
              <article className="review-card" key={review.id}>
                <span className="stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={14} />
                  ))}
                </span>
                <p>{tr(review.text, lang)}</p>
                <div className="review-author">
                  <span className="avatar avatar-sm">{review.name.slice(0, 1)}</span>
                  <div>
                    <strong>{review.name}</strong>
                    <span>{tr(review.date, lang)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="center-actions">
            <button type="button" className="btn btn-outline" onClick={() => navigate("/reviews")}>
              {t.common.allReviews}
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-copy">
              <span className="eyebrow eyebrow-light">{h.ctaKicker}</span>
              <h2>{h.ctaTitle}</h2>
              <p>{h.ctaText}</p>
              <div className="cta-actions">
                <button type="button" className="btn btn-white" onClick={goBooking}>
                  {h.ctaButton}
                  <Icon name="arrow" size={17} />
                </button>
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
            <ul className="cta-list">
              <li>
                <Icon name="calendar" size={18} />
                {lang === "kz" ? "14 күнге дейін бос уақыт" : "Свободные окна на 14 дней вперёд"}
              </li>
              <li>
                <Icon name="clock" size={18} />
                {lang === "kz" ? "Әкімші 09:00–21:00 аралығында жауап береді" : "Администратор отвечает с 09:00 до 21:00"}
              </li>
              <li>
                <Icon name="pin" size={18} />
                {lang === "kz" ? "Түркістан, 8 — «Олимп палас», 1 қабат" : "Туркестан, 8 — «Олимп палас», 1 этаж"}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
