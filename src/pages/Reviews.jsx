import { Icon } from "../components/Icons.jsx";
import { CLINIC, FAQ, REVIEWS } from "../data/clinic.js";
import { tr, useLang, useT } from "../i18n.js";
import { quickMessage, waLink } from "../lib/booking.js";

export default function Reviews({ navigate }) {
  const { lang } = useLang();
  const t = useT();
  const r = t.reviews;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.nav.reviews}</span>
          <h1>{r.title}</h1>
          <p>{r.lead}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="rating-panel">
            <div className="rating-main">
              <strong>{CLINIC.rating}</strong>
              <span className="stars stars-lg">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star" size={18} />
                ))}
              </span>
              <span className="rating-meta">
                {r.ratingLabel} · {CLINIC.ratingsCount} {r.ratingsLabel}
              </span>
            </div>
            <div className="rating-stats">
              <div>
                <strong>{CLINIC.reviewsCount}</strong>
                <span>{r.reviewsLabel}</span>
              </div>
              <div>
                <strong>{CLINIC.ratingsCount}</strong>
                <span>{r.ratingsLabel}</span>
              </div>
              <div>
                <strong>{CLINIC.photosCount}</strong>
                <span>{r.photosLabel}</span>
              </div>
            </div>
            <a className="btn btn-outline btn-sm" href={CLINIC.mapUrl} target="_blank" rel="noopener noreferrer">
              {r.source}
              <Icon name="arrow" size={15} />
            </a>
          </div>

          <div className="review-page-grid">
            {REVIEWS.map((review) => (
              <article className="review-page-card" key={review.id}>
                <div className="review-page-top">
                  <span className="avatar">{review.name.slice(0, 1)}</span>
                  <div>
                    <strong>{review.name}</strong>
                    <span>{tr(review.date, lang)}</span>
                  </div>
                  <span className="stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Icon key={i} name="star" size={13} />
                    ))}
                  </span>
                </div>
                <p>{tr(review.text, lang)}</p>
              </article>
            ))}
          </div>
          <p className="page-note">
            {lang === "kz"
              ? "Пікірлер мәтіндері 2GIS-тегі пікірлер негізінде қысқартылып берілген — нақты дәйексөздерді карточкадан көруге болады."
              : "Тексты отзывов сокращены по мотивам отзывов в 2ГИС — точные цитаты можно посмотреть в карточке клиники."}
          </p>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container faq-wrap">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>{r.faqTitle}</h2>
              <p className="faq-lead">{r.faqLead}</p>
            </div>
          </div>
          <div className="faq-list">
            {FAQ.map((item) => (
              <details className="faq-item" key={tr(item.q, lang)}>
                <summary>
                  {tr(item.q, lang)}
                  <span className="faq-plus">
                    <Icon name="plus" size={18} />
                  </span>
                </summary>
                <p>{tr(item.a, lang)}</p>
              </details>
            ))}
          </div>
          <div className="center-actions">
            <a
              className="btn btn-primary"
              href={waLink(quickMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} />
              {t.booking.quickButton}
            </a>
            <button type="button" className="btn btn-outline" onClick={() => navigate("/booking")}>
              {t.common.bookFull}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
