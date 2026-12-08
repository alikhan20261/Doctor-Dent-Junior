import settings from "../content/settings.json";
import homeData from "../content/home.json";
import servicesData from "../content/services.json";
import doctorsData from "../content/doctors.json";
import branchesData from "../content/branches.json";
import promotionsData from "../content/promotions.json";

/*
 * Единственный источник данных сайта — JSON-файлы в src/content.
 * Их редактируют через Pages CMS (файл .pages.yml в корне проекта).
 */

const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);
const isShown = (item) => item.visible !== false;

export const BRANCHES = branchesData.filter(isShown).sort(byOrder);
export const MAIN_BRANCH = BRANCHES.find((item) => item.isMain) ?? BRANCHES[0] ?? {};

export const CLINIC = {
  ...settings.clinic,
  mapUrl: MAIN_BRANCH.mapUrl ?? "",
  routeUrl: MAIN_BRANCH.routeUrl ?? "",
};

export const ADDRESS = MAIN_BRANCH.address ?? { ru: "", kz: "" };
export const SHORT_ADDRESS = MAIN_BRANCH.shortAddress ?? ADDRESS;
export const HOURS = MAIN_BRANCH.hours ?? { ru: "", kz: "" };
export const LANDMARKS = MAIN_BRANCH.landmarks ?? [];
export const FACILITIES = MAIN_BRANCH.facilities ?? [];

export const SERVICES = servicesData.filter(isShown).sort(byOrder);
export const DOCTORS = doctorsData.filter(isShown).sort(byOrder);

/* Тексты и картинки главной страницы. */
export const HOME = homeData;

export const PROMOTIONS = (promotionsData.promotions ?? []).filter((item) => item.enabled !== false);
export const REVIEWS = promotionsData.reviews ?? [];
export const FAQ = promotionsData.faq ?? [];
