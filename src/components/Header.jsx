import { useEffect, useState } from "react";
import { Icon } from "./Icons.jsx";
import { CLINIC } from "../data/clinic.js";
import { LANGS, useLang, useT } from "../i18n.js";

export default function Header({ path, navigate, onOpenBooking }) {
  const { lang, setLang } = useLang();
  const t = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const links = [
    ["/", t.nav.home],
    ["/services", t.nav.services],
    ["/doctors", t.nav.doctors],
    ["/booking", t.nav.booking],
    ["/reviews", t.nav.reviews],
    ["/contacts", t.nav.contacts],
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="logo"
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

        <nav className="main-nav" aria-label="Основная навигация">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={`#${href}`}
              className={path === href ? "nav-link is-active" : "nav-link"}
              onClick={(e) => {
                e.preventDefault();
                navigate(href);
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label={t.common.langLabel}>
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                className={lang === item.code ? "is-active" : ""}
                onClick={() => setLang(item.code)}
                aria-pressed={lang === item.code}
                title={item.full}
              >
                {item.label}
              </button>
            ))}
          </div>
          <a className="header-phone" href={`tel:${CLINIC.phonePrimaryRaw}`}>
            <Icon name="phone" size={17} />
            <span>{CLINIC.phonePrimary}</span>
          </a>
          <button type="button" className="btn btn-primary btn-sm header-cta" onClick={onOpenBooking}>
            {t.common.book}
            <Icon name="arrow" size={16} />
          </button>
          <button
            type="button"
            className="burger"
            aria-label={open ? t.common.close : t.common.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <div className={open ? "mobile-nav is-open" : "mobile-nav"}>
        <nav aria-label="Мобильная навигация">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={`#${href}`}
              className={path === href ? "is-active" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate(href);
              }}
            >
              {label}
              <Icon name="chevronRight" size={16} />
            </a>
          ))}
        </nav>
        <div className="mobile-nav-footer">
          <div className="lang-switch" role="group" aria-label={t.common.langLabel}>
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                className={lang === item.code ? "is-active" : ""}
                onClick={() => setLang(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <a className="mobile-nav-phone" href={`tel:${CLINIC.phonePrimaryRaw}`}>
            <Icon name="phone" size={18} />
            {CLINIC.phonePrimary}
          </a>
        </div>
      </div>
    </header>
  );
}
