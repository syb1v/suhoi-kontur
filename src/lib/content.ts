import { asc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { ensureDatabase } from "@/db/init";
import { cases, reviews, services, siteSettings } from "@/db/schema";

export type SiteSettings = Record<string, string>;

export const defaultSettings: SiteSettings = {
  phone: "+7 (000) 000-00-00",
  email: "info@продренаж.рф",
  telegram: "",
  whatsapp: "",
  instagram: "",
  telegram_channel: "",
  metrika_id: "",
  rate_per_meter: "3500",
  min_price: "200000",
  guarantee_years: "3",
};

export type PublicCase = {
  id: number;
  site: string;
  title: string;
  body: string;
  length: string;
  days: string;
  price: string;
  image: string | null;
};

export type PublicService = { id: number; title: string; note: string; href: string | null };

export type PublicReview = {
  id: number;
  author: string;
  location: string;
  task: string;
  quote: string;
  video: string | null;
  poster: string | null;
};

const defaultCases: PublicCase[] = [
  { id: 1, site: "Краснодар · КП «Новая Европа»", title: "Кольцевой дренаж коттеджа", body: "Вода стояла у отмостки после ливней, цоколь постоянно сырел. Смонтирован кольцевой контур в геотекстиле с выводом в колодец.", length: "86 м", days: "6 дней", price: "260 000 ₽", image: "/media/stills/case-1.jpg" },
  { id: 2, site: "Пригород Краснодара · деревянный дом", title: "Пристенный дренаж фундамента", body: "Высокая влажность по периметру основания. Выполнен глубокий отвод в песчаной подушке с ревизионным колодцем.", length: "74 м", days: "5 дней", price: "245 000 ₽", image: "/media/stills/case-2.jpg" },
  { id: 3, site: "Адыгея · Яблоновский", title: "Комплекс: дом, двор и отвод воды", body: "Глинистый грунт и застой на въездной зоне. Разделены ливневый и глубинный контуры, смотровые люки выведены в уровень покрытия.", length: "112 м", days: "7 дней", price: "320 000 ₽", image: "/media/stills/case-3.jpg" },
];

const defaultServices: PublicService[] = [
  { id: 1, title: "Дренаж фундамента", note: "Пристенный и кольцевой контур вокруг дома", href: "/drenazh-fundamenta" },
  { id: 2, title: "Дренаж участка", note: "Глубинный и поверхностный отвод воды", href: "/drenazh-uchastka" },
  { id: 3, title: "Ливневая канализация", note: "Вода с кровли, отмостки и площадок", href: "/livnevaya-kanalizaciya" },
  { id: 4, title: "Водопонижение", note: "Сложные глинистые и переувлажнённые грунты", href: "/vodoponizhenie" },
  { id: 5, title: "Колодцы и насосные станции", note: "Сбор, фильтрация и принудительный сброс", href: "/septiki-i-kolodcy" },
];

const defaultReviews: PublicReview[] = [
  {
    id: 1,
    author: "Алексей К.",
    location: "Краснодар",
    task: "Кольцевой дренаж вокруг дома, 86 м",
    quote: "После каждого ливня вода стояла вдоль отмостки по трое суток. Зашли мини-экскаватором аккуратно, за неделю закрыли периметр — сейчас сухо сразу после дождя.",
    video: "/media/reviews/review-1.mp4",
    poster: "/media/stills/review-1.jpg",
  },
  {
    id: 2,
    author: "Сергей и Ольга",
    location: "Яблоновский, Адыгея",
    task: "Комплексный дренаж участка и двора",
    quote: "Переживали, что после земляных работ участок превратится в месиво. Вывели все колодцы в уровень, спланировали грунт и уложились ровно в смету из договора.",
    video: "/media/reviews/review-2.mp4",
    poster: "/media/stills/review-2.jpg",
  },
  {
    id: 3,
    author: "Дмитрий В.",
    location: "Северский район",
    task: "Защита фундамента деревянного дома",
    quote: "Делали дренаж до чистового благоустройства. Всё показали на замере, проверили уклоны на пролив, поставили ревизионные колодцы. Без сюрпризов по цене.",
    video: "/media/reviews/review-3.mp4",
    poster: "/media/stills/review-3.jpg",
  },
];

export async function getSettings(): Promise<SiteSettings> {
  try {
    await ensureDatabase();
    const rows = await db.select().from(siteSettings);
    const map: SiteSettings = { ...defaultSettings };
    rows.forEach((row) => { map[row.key] = row.value; });
    return map;
  } catch {
    return { ...defaultSettings };
  }
}

export async function getPublicData(): Promise<{
  settings: SiteSettings;
  cases: PublicCase[];
  services: PublicService[];
  reviews: PublicReview[];
}> {
  try {
    await ensureDatabase();
    const [settingRows, caseRows, serviceRows, reviewRows] = await Promise.all([
      db.select().from(siteSettings),
      db.select().from(cases).where(eq(cases.visible, true)).orderBy(asc(cases.sortOrder), asc(cases.id)),
      db.select().from(services).where(eq(services.visible, true)).orderBy(asc(services.sortOrder), asc(services.id)),
      db.select().from(reviews).where(eq(reviews.visible, true)).orderBy(asc(reviews.sortOrder), asc(reviews.id)),
    ]);
    const settings: SiteSettings = { ...defaultSettings };
    settingRows.forEach((row) => { settings[row.key] = row.value; });
    return {
      settings,
      cases: caseRows.map((c) => ({ id: c.id, site: c.site, title: c.title, body: c.body, length: c.length, days: c.days, price: c.price, image: c.image })),
      services: serviceRows.map((s) => ({ id: s.id, title: s.title, note: s.note, href: s.href })),
      reviews: reviewRows.map((r) => ({ id: r.id, author: r.author, location: r.location, task: r.task, quote: r.quote, video: r.video, poster: r.poster })),
    };
  } catch {
    return { settings: { ...defaultSettings }, cases: defaultCases, services: defaultServices, reviews: defaultReviews };
  }
}
