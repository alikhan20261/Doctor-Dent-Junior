import { CLINIC, SHORT_ADDRESS } from "../data/clinic.js";
import { tr } from "../i18n.js";

export const MONTHS = {
  ru: [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ],
  kz: [
    "қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым",
    "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан",
  ],
};

export const WEEKDAYS_SHORT = {
  ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
  kz: ["Жк", "Дс", "Сс", "Ср", "Бс", "Жм", "Сб"],
};

export const WEEKDAYS = {
  ru: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
  kz: ["жексенбі", "дүйсенбі", "сейсенбі", "сәрсенбі", "бейсенбі", "жұма", "сенбі"],
};

export const OPEN_HOUR = 9;
export const CLOSE_HOUR = 21;
export const SLOT_STEP = 30;
export const DAYS_AHEAD = 14;

function pad(n) {
  return String(n).padStart(2, "0");
}

export function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromISODate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDayLong(date, lang) {
  return `${date.getDate()} ${MONTHS[lang][date.getMonth()]}, ${WEEKDAYS[lang][date.getDay()]}`;
}

export function formatDayShort(date, lang) {
  return `${date.getDate()} ${MONTHS[lang][date.getMonth()]}`;
}

/* 14 ближайших дней, начиная с сегодняшнего */
export function buildDays(count = DAYS_AHEAD) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });
}

/* Слоты 09:00–21:00 шагом 30 минут. Для сегодняшнего дня — не раньше чем через час. */
export function buildSlots(dateISO, now = new Date()) {
  const slots = [];
  for (let minutes = OPEN_HOUR * 60; minutes < CLOSE_HOUR * 60; minutes += SLOT_STEP) {
    slots.push(`${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`);
  }
  const todayISO = toISODate(now);
  if (dateISO !== todayISO) return slots;
  const earliest = now.getHours() * 60 + now.getMinutes() + 60;
  return slots.filter((slot) => {
    const [h, m] = slot.split(":").map(Number);
    return h * 60 + m >= earliest;
  });
}

export function slotPeriod(slot) {
  const hour = Number(slot.split(":")[0]);
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}

export function waLink(text) {
  return `https://wa.me/${CLINIC.whatsappRaw}?text=${encodeURIComponent(text)}`;
}

/* Быстрый вопрос без выбранного слота */
export function quickMessage(lang) {
  return lang === "kz"
    ? "Сәлеметсіз бе! Doctor Dent Junior клиникасына жазылғым келеді. Айтыңызшы, осы аптада бос уақыт бар ма? Ең жақын қабылдау қашан?"
    : "Здравствуйте! Хочу записаться в Doctor Dent Junior. Подскажите, пожалуйста, есть ли свободное время на этой неделе? Когда ближайшая запись?";
}

/*
 * Заявка в WhatsApp. Главное: явный вопрос, свободно ли выбранное время
 * и когда есть ближайшая запись. Всё остальное — детали заявки.
 */
export function bookingMessage({ lang, service, doctor, dateLabel, time, name, phone, child, comment }) {
  const branch = tr(SHORT_ADDRESS, lang);
  if (lang === "kz") {
    return [
      "Сәлеметсіз бе! Қабылдауға өтінім:",
      `Филиал: ${branch}`,
      service ? `Қызмет: ${service}` : null,
      doctor ? `Дәрігер: ${doctor}` : null,
      dateLabel ? `Күні: ${dateLabel}` : null,
      time ? `Уақыты: ${time}` : null,
      name ? `Аты: ${name}` : null,
      phone ? `Телефон: ${phone}` : null,
      child ? `Бала: ${child}` : null,
      comment ? `Түсініктеме: ${comment}` : null,
      "",
      "Айтыңызшы, өтінемін: бұл уақыт бос па? Егер бос болмаса — ең жақын қабылдау қашан?",
    ]
      .filter((line) => line !== null)
      .join("\n");
  }
  return [
    "Здравствуйте! Заявка на приём:",
    `Филиал: ${branch}`,
    service ? `Услуга: ${service}` : null,
    doctor ? `Врач: ${doctor}` : null,
    dateLabel ? `Дата: ${dateLabel}` : null,
    time ? `Время: ${time}` : null,
    name ? `Имя: ${name}` : null,
    phone ? `Телефон: ${phone}` : null,
    child ? `Ребёнок: ${child}` : null,
    comment ? `Комментарий: ${comment}` : null,
    "",
    "Подскажите, пожалуйста: это время свободно? Если занято — когда есть ближайшая запись?",
  ]
    .filter((line) => line !== null)
    .join("\n");
}
