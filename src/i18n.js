import { createContext, createElement, useContext } from "react";
import settings from "./content/settings.json";

export const LANGS = [
  { code: "ru", label: "РУС", full: "Русский" },
  { code: "kz", label: "ҚАЗ", full: "Қазақша" },
];

/* Любая строка в данных может быть либо строкой, либо объектом { ru, kz }. */
export function tr(value, lang) {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  return value[lang] ?? value.ru ?? "";
}

/*
 * Подписи интерфейса (кнопки, заголовки форм, подсказки).
 * Тексты шапки, главного экрана и подвала редактируются в
 * src/content/settings.json → texts.ru / texts.kz.
 */
const LABELS = {
  ru: {
    common: {
      book: "Записаться",
      bookFull: "Записаться на приём",
      call: "Позвонить",
      whatsapp: "WhatsApp",
      more: "Подробнее",
      allServices: "Все услуги",
      allDoctors: "Все врачи",
      allReviews: "Все отзывы",
      menu: "Меню",
      close: "Закрыть",
      bookThis: "Записаться на эту услугу",
      langLabel: "Язык сайта",
      rating: "рейтинг в 2ГИС",
      reviewsWord: "отзывов",
    },
    services: {
      title: "Услуги и цены",
      lead:
        "Цены на консультацию, чистку GBT и лечение во сне — из карточки клиники в 2ГИС. Остальные процедуры считаются после осмотра: стоимость зависит от зуба и объёма работы.",
      note:
        "Итоговую сумму врач называет до начала лечения. Никаких доплат «по факту» без вашего согласия.",
      duration: "Длительность",
      price: "Стоимость",
      askPrice: "Уточнить цену",
      helpTitle: "Не знаете, какая услуга нужна?",
      helpText:
        "Напишите в WhatsApp, что беспокоит ребёнка — администратор подскажет, к какому врачу записаться.",
    },
    doctors: {
      title: "Наши врачи",
      lead:
        "Детские стоматологи, ортодонты и анестезиолог. Состав команды и специализации — по данным карточки клиники в 2ГИС.",
      note: "Фотографии врачей появятся здесь после публикации — сейчас вместо них инициалы.",
      experience: "Опыт",
      bookDoctor: "Записаться к врачу",
    },
    booking: {
      title: "Заявка на приём",
      lead:
        "Выберите услугу, врача, дату и время. Мы отправим заявку в WhatsApp — администратор подтвердит, свободно ли это время, и предложит ближайшее, если выбранное занято.",
      step1: "Услуга",
      step2: "Врач",
      step3: "Дата и время",
      step4: "Контакты",
      anyDoctor: "Любой свободный врач",
      anyDoctorText: "Администратор подберёт специалиста под задачу",
      chooseService: "Что нужно сделать?",
      chooseDoctor: "К кому хотите попасть?",
      chooseDate: "Выберите день",
      chooseTime: "Выберите время",
      morning: "Утро",
      afternoon: "День",
      evening: "Вечер",
      noSlots: "На этот день свободных окон для заявки не осталось — выберите другой день.",
      slotsNote:
        "Время на сайте — это пожелание, а не бронь. Свободно ли оно, подтвердит администратор в WhatsApp.",
      today: "Сегодня",
      tomorrow: "Завтра",
      name: "Имя родителя",
      namePlaceholder: "Как к вам обращаться",
      phone: "Телефон",
      phonePlaceholder: "+7 7__ ___ __ __",
      child: "Имя и возраст ребёнка",
      childPlaceholder: "Например: Алиса, 5 лет",
      comment: "Комментарий",
      commentPlaceholder: "Что беспокоит ребёнка, чего он боится",
      optional: "необязательно",
      required: "Заполните имя и телефон — так администратор сможет подтвердить запись.",
      summary: "Ваша заявка",
      summaryService: "Услуга",
      summaryDoctor: "Врач",
      summaryDate: "Дата",
      summaryTime: "Время",
      summaryBranch: "Филиал",
      submit: "Отправить в WhatsApp",
      submitHint:
        "Откроется WhatsApp с готовым сообщением. Отправьте его — и мы ответим, свободно ли это время и когда есть ближайшее.",
      back: "Назад",
      next: "Далее",
      edit: "Изменить",
      notChosen: "не выбрано",
      quickTitle: "Нужна помощь с выбором?",
      quickText: "Напишите нам — подскажем врача и ближайшее свободное время.",
      quickButton: "Спросить в WhatsApp",
    },
    reviews: {
      title: "Отзывы и вопросы",
      lead: "Рейтинг клиники в 2ГИС — 4.9 из 5 по 1293 оценкам. Ниже — отзывы родителей и ответы на частые вопросы.",
      ratingLabel: "Рейтинг в 2ГИС",
      reviewsLabel: "отзывов",
      ratingsLabel: "оценок",
      photosLabel: "фото",
      faqTitle: "Частые вопросы",
      faqLead: "Если не нашли ответ — напишите в WhatsApp, ответим в рабочее время.",
      source: "2ГИС",
    },
    contacts: {
      title: "Контакты и филиал",
      lead: "Один филиал в Есильском районе Астаны. Ниже — адрес, часы работы, ориентиры и кнопки для связи.",
      branchTitle: "Филиал на Туркестан, 8",
      address: "Адрес",
      hours: "Часы работы",
      landmarks: "Ориентиры",
      phone: "Телефон",
      route: "Маршрут в 2GIS",
      openMap: "Открыть в 2ГИС",
      copy: "Скопировать",
      copied: "Скопировано",
      copyAddress: "Скопировать адрес",
      copyPhone: "Скопировать телефон",
      facilities: "Что есть в клинике",
      howToGet: "Как добраться",
      howToGetText:
        "На машине — заезд со стороны Туркестан, 10 парковочных мест у входа. Пешком — 900 м от ЖК «Байтерек», 1,5 км от «Дома министерств» и «Дворца единоборств». Вход с улицы, 1 этаж, есть пандус.",
      social: "Мы в соцсетях",
      legal: "Юридическая информация",
      legalName: "Юрлицо",
      bin: "БИН",
      bookingTitle: "Записаться на приём",
      bookingText: "Выберите дату и время — отправим заявку в WhatsApp и подтвердим.",
    },
    lang: { switch: "Тіл / Язык" },
  },

  kz: {
    common: {
      book: "Жазылу",
      bookFull: "Қабылдауға жазылу",
      call: "Қоңырау шалу",
      whatsapp: "WhatsApp",
      more: "Толығырақ",
      allServices: "Барлық қызметтер",
      allDoctors: "Барлық дәрігерлер",
      allReviews: "Барлық пікірлер",
      menu: "Мәзір",
      close: "Жабу",
      bookThis: "Осы қызметке жазылу",
      langLabel: "Сайт тілі",
      rating: "2GIS рейтингі",
      reviewsWord: "пікір",
    },
    services: {
      title: "Қызметтер мен бағалар",
      lead:
        "Кеңес, GBT тазалау және ұйқыда емдеу бағалары — 2GIS-тегі клиника карточкасынан. Қалған процедуралар қараудан кейін есептеледі: баға тіске және жұмыс көлеміне байланысты.",
      note: "Нақты соманы дәрігер ем басталмай тұрып айтады. Сіздің келісіміңізсіз «факт бойынша» қосымша төлем жоқ.",
      duration: "Ұзақтығы",
      price: "Бағасы",
      askPrice: "Бағасын сұрау",
      helpTitle: "Қандай қызмет керегін білмейсіз бе?",
      helpText:
        "Балаға не мазалайтынын WhatsApp-қа жазыңыз — әкімші қай дәрігерге жазылу керегін айтады.",
    },
    doctors: {
      title: "Біздің дәрігерлер",
      lead:
        "Балалар стоматологтары, ортодонттар және анестезиолог. Команда құрамы мен мамандықтары — 2GIS-тегі клиника карточкасы бойынша.",
      note: "Дәрігерлердің суреттері жарияланғаннан кейін осында пайда болады — қазір олардың орнына инициалдар тұр.",
      experience: "Тәжірибе",
      bookDoctor: "Дәрігерге жазылу",
    },
    booking: {
      title: "Қабылдауға өтінім",
      lead:
        "Қызметті, дәрігерді, күн мен уақытты таңдаңыз. Өтінімді WhatsApp-қа жібереміз — әкімші уақыттың бос екенін растайды, таңдалған уақыт бос болмаса, ең жақынын ұсынады.",
      step1: "Қызмет",
      step2: "Дәрігер",
      step3: "Күн мен уақыт",
      step4: "Байланыс",
      anyDoctor: "Кез келген бос дәрігер",
      anyDoctorText: "Әкімші міндетке сай маманды таңдайды",
      chooseService: "Не істеу керек?",
      chooseDoctor: "Кімге барғыңыз келеді?",
      chooseDate: "Күнді таңдаңыз",
      chooseTime: "Уақытты таңдаңыз",
      morning: "Таң",
      afternoon: "Күндіз",
      evening: "Кеш",
      noSlots: "Бұл күні өтінім үшін бос уақыт қалмады — басқа күнді таңдаңыз.",
      slotsNote:
        "Сайттағы уақыт — тілек, бронж емес. Оның бос екенін WhatsApp-та әкімші растайды.",
      today: "Бүгін",
      tomorrow: "Ертең",
      name: "Ата-ананың аты",
      namePlaceholder: "Сізді қалай атайық",
      phone: "Телефон",
      phonePlaceholder: "+7 7__ ___ __ __",
      child: "Баланың аты мен жасы",
      childPlaceholder: "Мысалы: Алиса, 5 жаста",
      comment: "Түсініктеме",
      commentPlaceholder: "Баланы не мазалайды, неден қорқады",
      optional: "міндетті емес",
      required: "Аты мен телефоныңызды толтырыңыз — әкімші жазбаны растауы үшін.",
      summary: "Сіздің өтініміңіз",
      summaryService: "Қызмет",
      summaryDoctor: "Дәрігер",
      summaryDate: "Күні",
      summaryTime: "Уақыты",
      summaryBranch: "Филиал",
      submit: "WhatsApp-қа жіберу",
      submitHint:
        "Дайын хабарламамен WhatsApp ашылады. Оны жіберіңіз — уақыттың бос екенін және ең жақын қашан екенін айтамыз.",
      back: "Артқа",
      next: "Келесі",
      edit: "Өзгерту",
      notChosen: "таңдалмады",
      quickTitle: "Таңдауға көмек керек пе?",
      quickText: "Бізге жазыңыз — дәрігерді және ең жақын бос уақытты айтамыз.",
      quickButton: "WhatsApp-та сұрау",
    },
    reviews: {
      title: "Пікірлер мен сұрақтар",
      lead: "Клиниканың 2GIS рейтингі — 1293 баға бойынша 5-тен 4.9. Төменде — ата-аналардың пікірлері мен жиі қойылатын сұрақтарға жауаптар.",
      ratingLabel: "2GIS рейтингі",
      reviewsLabel: "пікір",
      ratingsLabel: "баға",
      photosLabel: "сурет",
      faqTitle: "Жиі қойылатын сұрақтар",
      faqLead: "Жауап таппасаңыз — WhatsApp-қа жазыңыз, жұмыс уақытында жауап береміз.",
      source: "2GIS",
    },
    contacts: {
      title: "Байланыс және филиал",
      lead: "Астананың Есіл ауданындағы бір филиал. Төменде — мекенжай, жұмыс уақыты, бағдарлар және байланыс батырмалары.",
      branchTitle: "Түркістан, 8 мекенжайындағы филиал",
      address: "Мекенжай",
      hours: "Жұмыс уақыты",
      landmarks: "Бағдарлар",
      phone: "Телефон",
      route: "2GIS-те маршрут",
      openMap: "2GIS-те ашу",
      copy: "Көшіру",
      copied: "Көшірілді",
      copyAddress: "Мекенжайды көшіру",
      copyPhone: "Телефонды көшіру",
      facilities: "Клиникада не бар",
      howToGet: "Қалай жетуге болады",
      howToGetText:
        "Көлікпен — Түркістан жағынан кіреберіс, есік алдында 10 тұрақ орны. Жаяу — «Бәйтерек» ТҚ-нан 900 м, «Министрліктер үйі» мен «Жекпе-жек сарайынан» 1,5 км. Кіреберіс көшеден, 1 қабат, пандус бар.",
      social: "Әлеуметтік желілерде",
      legal: "Заңды ақпарат",
      legalName: "Заңды тұлға",
      bin: "БСН",
      bookingTitle: "Қабылдауға жазылу",
      bookingText: "Күн мен уақытты таңдаңыз — өтінімді WhatsApp-қа жіберіп, растаймыз.",
    },
    lang: { switch: "Тіл / Язык" },
  },
};

const TEXTS = settings.texts ?? { ru: {}, kz: {} };

export const UI = {
  ru: { ...LABELS.ru, nav: TEXTS.ru?.nav ?? {}, home: TEXTS.ru?.home ?? {}, footer: TEXTS.ru?.footer ?? {} },
  kz: { ...LABELS.kz, nav: TEXTS.kz?.nav ?? {}, home: TEXTS.kz?.home ?? {}, footer: TEXTS.kz?.footer ?? {} },
};

const LangContext = createContext({ lang: "ru", setLang: () => {}, t: UI.ru });

export function LangProvider({ value, children }) {
  return createElement(LangContext.Provider, { value }, children);
}

export function useLang() {
  return useContext(LangContext);
}

export function useT() {
  const { lang } = useLang();
  return UI[lang] ?? UI.ru;
}
