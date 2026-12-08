import { Icon } from "../components/Icons.jsx";
import { CLINIC, HOME, REVIEWS, SERVICES, DOCTORS } from "../data/clinic.js";
import { tr, useLang } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Home({ navigate }) {
  const { lang } = useLang();
  const { hero, about, services: servicesHead, doctors: doctorsHead, why, reviews: reviewsHead, cta } = HOME;

  const featured = SERVICES.filter((item) => item.featured).slice(0, 4);
  const doctors = DOCTORS.slice(0, 4);
  const reviews = REVIEWS.slice(0, 3);

  const phone = hero.phone || CLINIC.phonePrimary;
  const phoneRaw = hero.phoneRaw || CLINIC.phonePrimaryRaw;

  const goBooking = () => navigate("/booking");

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img src={hero.image || "/images/hero.jpg"} alt="" width="1392" height="752" />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">{tr(hero.kicker, lang)}</span>
            <h1>{tr(hero.title, lang)}</h1>
            <p>{tr(hero.text, lang)}</p>
            <div className="hero-actions">
              <button type="button" className="btn btn-white" onClick={goBooking}>
                {tr(hero.bookButton, lang)}
                <Icon name="arrow" size={17} />
              </button>
              <a className="hero-phone" href={`tel:${phoneRaw}`}>
                <span>{tr(hero.orCall, lang)}</span>
                <strong>{phone}</strong>
              </a>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-stat">
              <strong>{tr(hero.stat.title, lang)}</strong>
              <span>{tr(hero.stat.subtitle, lang)}</span>
            </div>
            <div className="hero-badge">
              <Icon name="star" size={16} />
              <span>
                <strong>{tr(hero.rating.value, lang)}</strong> — {tr(hero.rating.text, lang)}
              </span>
            </div>
          </div>
        </div>
        <div className="hero-strip container">
          {hero.strip.map((item, index) => (
            <div key={`${item.icon}-${index}`}>
              <Icon name={item.icon} size={18} />
              <span>{tr(item.text, lang)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section about">
        <div className="container about-grid">
          <div className="about-collage" aria-hidden="true">
            <figure className="collage-item collage-1">
              <img src={about.collage.photoMain} alt="" width="1184" height="880" loading="lazy" />
            </figure>
            <figure className="collage-item collage-2">
              <img src={about.collage.photoRoom} alt="" width="1184" height="880" loading="lazy" />
            </figure>
            <figure className="collage-item collage-3">
              <img src={about.collage.photoGirl} alt="" width="1024" height="1024" loading="lazy" />
            </figure>
            <div className="collage-note">
              <strong>{tr(about.collage.noteTitle, lang)}</strong>
              <span>{tr(about.collage.noteText, lang)}</span>
            </div>
          </div>

          <div className="about-copy">
            <span className="eyebrow">{tr(about.kicker, lang)}</span>
            <h2>{tr(about.title, lang)}</h2>
            <p>{tr(about.text1, lang)}</p>
            <p>{tr(about.text2, lang)}</p>
            <ul className="check-list">
              {about.bullets.map((item, index) => (
                <li key={`${index}-${tr(item.text, lang)}`}>
                  <Icon name="check" size={16} />
                  <span>{tr(item.text, lang)}</span>
                </li>
              ))}
            </ul>
            <div className="about-actions">
              <button type="button" className="btn btn-primary" onClick={goBooking}>
                {tr(about.primaryButton, lang)}
                <Icon name="arrow" size={16} />
              </button>
              <button type="button" className="btn btn-outline" onClick={() => navigate("/doctors")}>
                {tr(about.secondaryButton, lang)}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{tr(servicesHead.kicker, lang)}</span>
              <h2>{tr(servicesHead.title, lang)}</h2>
            </div>
            <div className="section-head-side">
              <p>{tr(servicesHead.text, lang)}</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate("/services")}>
                {tr(servicesHead.button, lang)}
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
                    {tr(servicesHead.moreLabel, lang)}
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
              <span className="eyebrow">{tr(doctorsHead.kicker, lang)}</span>
              <h2>{tr(doctorsHead.title, lang)}</h2>
            </div>
            <div className="section-head-side">
              <p>{tr(doctorsHead.text, lang)}</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate("/doctors")}>
                {tr(doctorsHead.button, lang)}
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </div>

          <div className="doctor-cards">
            {doctors.map((doctor) => (
              <article className="doctor-card" key={doctor.id}>
                <span className="avatar avatar-lg">
                  {doctor.photo ? (
                    <img src={doctor.photo} alt={doctor.name} loading="lazy" />
                  ) : (
                    doctor.initials
                  )}
                </span>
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
              <span className="eyebrow">{tr(why.kicker, lang)}</span>
              <h2>{tr(why.title, lang)}</h2>
            </div>
          </div>
          <div className="why-grid">
            {why.items.map((item, index) => (
              <article className="why-card" key={`${item.icon}-${index}`}>
                <span className="why-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3>{tr(item.title, lang)}</h3>
                <p>{tr(item.text, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{tr(reviewsHead.kicker, lang)}</span>
              <h2>{tr(reviewsHead.title, lang)}</h2>
            </div>
            <div className="section-head-side rating-inline">
              <span className="rating-value">{reviewsHead.rating}</span>
              <div>
                <span className="stars" aria-label="5 из 5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={14} />
                  ))}
                </span>
                <span className="rating-meta">
                  {reviewsHead.count} {tr(reviewsHead.countLabel, lang)} · {reviewsHead.source}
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
              {tr(reviewsHead.button, lang)}
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-copy">
              <span className="eyebrow eyebrow-light">{tr(cta.kicker, lang)}</span>
              <h2>{tr(cta.title, lang)}</h2>
              <p>{tr(cta.text, lang)}</p>
              <div className="cta-actions">
                <button type="button" className="btn btn-white" onClick={goBooking}>
                  {tr(cta.bookButton, lang)}
                  <Icon name="arrow" size={17} />
                </button>
                <a
                  className="btn btn-whatsapp"
                  href={waLink(quickMessage(lang))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={18} />
                  {tr(cta.whatsappButton, lang)}
                </a>
              </div>
            </div>
            <ul className="cta-list">
              {cta.items.map((item, index) => (
                <li key={`${item.icon}-${index}`}>
                  <Icon name={item.icon} size={18} />
                  {tr(item.text, lang)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
