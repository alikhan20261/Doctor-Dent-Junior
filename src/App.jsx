import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MobileBar from "./components/MobileBar.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Doctors from "./pages/Doctors.jsx";
import Booking from "./pages/Booking.jsx";
import Reviews from "./pages/Reviews.jsx";
import Contacts from "./pages/Contacts.jsx";
import { LangProvider, UI } from "./i18n.js";
import { CLINIC } from "./data/clinic.js";

const LANG_KEY = "ddj-lang";

function parseHash() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart] = raw.split("?");
  const query = {};
  new URLSearchParams(queryPart || "").forEach((value, key) => {
    query[key] = value;
  });
  return { path: pathPart || "/", query };
}

const TITLES = {
  "/services": "services",
  "/doctors": "doctors",
  "/booking": "booking",
  "/reviews": "reviews",
  "/contacts": "contacts",
};

export default function App() {
  const [route, setRoute] = useState(parseHash);
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem(LANG_KEY) === "kz" ? "kz" : "ru";
    } catch {
      return "ru";
    }
  });

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* приватный режим — просто не запоминаем выбор */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "kz" ? "kk" : "ru";
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((path) => {
    const target = `#${path}`;
    if (window.location.hash === target) {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    } else {
      window.location.hash = target;
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const t = UI[lang];
    const key = TITLES[route.path];
    const pageTitle = key ? t.nav[key] ?? null : null;
    document.title = pageTitle
      ? `${pageTitle} — ${CLINIC.name}`
      : `${CLINIC.name} — ${lang === "kz" ? "Астанадағы балалар стоматологиясы" : "детская стоматология в Астане"}`;
  }, [route.path, lang]);

  const value = useMemo(() => ({ lang, setLang, t: UI[lang] }), [lang, setLang]);

  const openBooking = useCallback(() => navigate("/booking"), [navigate]);

  let page;
  switch (route.path) {
    case "/services":
      page = <Services navigate={navigate} focus={route.query.focus} />;
      break;
    case "/doctors":
      page = <Doctors navigate={navigate} />;
      break;
    case "/booking":
      page = <Booking query={route.query} navigate={navigate} />;
      break;
    case "/reviews":
      page = <Reviews navigate={navigate} />;
      break;
    case "/contacts":
      page = <Contacts navigate={navigate} />;
      break;
    default:
      page = <Home navigate={navigate} />;
  }

  return (
    <LangProvider value={value}>
      <div className="app">
        <Header path={route.path} navigate={navigate} onOpenBooking={openBooking} />
        <main id="main">{page}</main>
        <Footer navigate={navigate} />
        <MobileBar onOpenBooking={openBooking} />
      </div>
    </LangProvider>
  );
}
