import { sqlite } from "./client";

let initialized = false;

const seedCases: [number, string, string, string, string, string, string, string, number][] = [
  [
    1,
    "Краснодар · КП «Новая Европа»",
    "Кольцевой дренаж коттеджа",
    "Вода стояла у отмостки после ливней, цоколь постоянно сырел. Смонтирован кольцевой контур в геотекстиле с выводом в колодец.",
    "86 м",
    "6 дней",
    "260 000 ₽",
    "/media/stills/case-1.jpg",
    1,
  ],
  [
    2,
    "Пригород Краснодара · деревянный дом",
    "Пристенный дренаж фундамента",
    "Высокая влажность по периметру свайно-ленточного основания. Выполнен глубокий отвод в песчаной подушке с ревизионным колодцем.",
    "74 м",
    "5 дней",
    "245 000 ₽",
    "/media/stills/case-2.jpg",
    2,
  ],
  [
    3,
    "Адыгея · Яблоновский",
    "Комплекс: дом, двор и отвод воды",
    "Глинистый грунт и застой на въездной зоне. Разделены ливневый и глубинный контуры, смотровые люки выведены в уровень покрытия.",
    "112 м",
    "7 дней",
    "320 000 ₽",
    "/media/stills/case-3.jpg",
    3,
  ],
];

const seedServices: [number, string, string, string, number][] = [
  [1, "Дренаж фундамента", "Пристенный и кольцевой контур вокруг дома", "/drenazh-fundamenta", 1],
  [2, "Дренаж участка", "Глубинный и поверхностный отвод воды", "/drenazh-uchastka", 2],
  [3, "Ливневая канализация", "Вода с кровли, отмостки и площадок", "/livnevaya-kanalizaciya", 3],
  [4, "Водопонижение", "Сложные глинистые и переувлажнённые грунты", "/vodoponizhenie", 4],
  [5, "Колодцы и насосные станции", "Сбор, фильтрация и принудительный сброс", "/septiki-i-kolodcy", 5],
];

const seedReviews: [number, string, string, string, string, string, string, number][] = [
  [
    1,
    "Алексей К.",
    "Краснодар",
    "Кольцевой дренаж вокруг дома, 86 м",
    "После каждого ливня вода стояла вдоль отмостки по трое суток. Ребята зашли мини-экскаватором аккуратно, за неделю закрыли периметр — сейчас сухо сразу после дождя.",
    "/media/reviews/review-1.mp4",
    "/media/stills/review-1.jpg",
    1,
  ],
  [
    2,
    "Сергей и Ольга",
    "Яблоновский, Адыгея",
    "Комплексный дренаж участка и двора",
    "Переживали, что после земляных работ участок превратится в месиво. Вывели все колодцы в уровень, спланировали грунт и уложились ровно в смету из договора.",
    "/media/reviews/review-2.mp4",
    "/media/stills/review-2.jpg",
    2,
  ],
  [
    3,
    "Дмитрий В.",
    "Северский район",
    "Защита фундамента деревянного дома",
    "Делали дренаж до чистового благоустройства. Всё показали на замере, проверили уклоны на пролив, поставили ревизионные колодцы. Работают спокойно и без сюрпризов по цене.",
    "/media/reviews/review-3.mp4",
    "/media/stills/review-3.jpg",
    3,
  ],
];

const seedSettings: [string, string][] = [
  ["phone", "+7 (000) 000-00-00"],
  ["email", "info@продренаж.рф"],
  ["telegram", ""],
  ["whatsapp", ""],
  ["instagram", ""],
  ["telegram_channel", ""],
  ["metrika_id", ""],
  ["rate_per_meter", "3500"],
  ["min_price", "200000"],
  ["guarantee_years", "3"],
];

async function seed() {
  for (const [id, site, title, body, length, days, price, image, sortOrder] of seedCases) {
    await sqlite.execute({
      sql: "INSERT OR IGNORE INTO cases (id, site, title, body, length, days, price, image, visible, sort_order) VALUES (?,?,?,?,?,?,?,?,1,?)",
      args: [id, site, title, body, length, days, price, image, sortOrder],
    });
    await sqlite.execute({
      sql: "UPDATE cases SET image=? WHERE id=? AND (image IS NULL OR image='')",
      args: [image, id],
    });
  }
  for (const [id, title, note, href, sortOrder] of seedServices) {
    await sqlite.execute({
      sql: "INSERT OR IGNORE INTO services (id, title, note, href, visible, sort_order) VALUES (?,?,?,?,1,?)",
      args: [id, title, note, href, sortOrder],
    });
  }
  for (const [id, author, location, task, quote, video, poster, sortOrder] of seedReviews) {
    await sqlite.execute({
      sql: "INSERT OR IGNORE INTO reviews (id, author, location, task, quote, video, poster, visible, sort_order) VALUES (?,?,?,?,?,?,?,1,?)",
      args: [id, author, location, task, quote, video, poster, sortOrder],
    });
  }
  await sqlite.execute("UPDATE services SET href='/drenazh-fundamenta' WHERE id=1 AND href IS NULL");
  await sqlite.execute("UPDATE services SET href='/drenazh-uchastka' WHERE id=2 AND href IS NULL");
  await sqlite.execute("UPDATE services SET href='/livnevaya-kanalizaciya' WHERE id=3 AND href IS NULL");
  await sqlite.execute("UPDATE services SET href='/vodoponizhenie' WHERE id=4 AND href IS NULL");
  await sqlite.execute("UPDATE services SET href='/septiki-i-kolodcy' WHERE id=5 AND href IS NULL");
  await sqlite.execute("UPDATE site_settings SET value='info@продренаж.рф' WHERE key='email' AND value='info@suhoi-kontur.ru'");
  for (const [key, value] of seedSettings) {
    await sqlite.execute({ sql: "INSERT OR IGNORE INTO site_settings (key, value) VALUES (?,?)", args: [key, value] });
  }
}

export async function ensureDatabase() {
  if (initialized) return;
  await sqlite.execute(`CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, phone TEXT NOT NULL, messenger TEXT NOT NULL, object_type TEXT NOT NULL, length INTEGER NOT NULL, drainage TEXT NOT NULL, problem TEXT, soil TEXT, location TEXT, estimate_min INTEGER NOT NULL, estimate_max INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'new', manager_note TEXT, created_at INTEGER NOT NULL)`);
  await sqlite.execute(`CREATE TABLE IF NOT EXISTS analytics_events (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, path TEXT, metadata TEXT, created_at INTEGER NOT NULL)`);
  await sqlite.execute(`CREATE TABLE IF NOT EXISTS site_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`);
  await sqlite.execute(`CREATE TABLE IF NOT EXISTS cases (id INTEGER PRIMARY KEY AUTOINCREMENT, site TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, length TEXT NOT NULL, days TEXT NOT NULL, price TEXT NOT NULL, image TEXT, visible INTEGER NOT NULL DEFAULT 1, sort_order INTEGER NOT NULL DEFAULT 0)`);
  await sqlite.execute(`CREATE TABLE IF NOT EXISTS services (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, note TEXT NOT NULL, href TEXT, visible INTEGER NOT NULL DEFAULT 1, sort_order INTEGER NOT NULL DEFAULT 0)`);
  await sqlite.execute(`CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, author TEXT NOT NULL, location TEXT NOT NULL, task TEXT NOT NULL, quote TEXT NOT NULL, video TEXT, poster TEXT, visible INTEGER NOT NULL DEFAULT 1, sort_order INTEGER NOT NULL DEFAULT 0)`);
  try {
    await sqlite.execute("ALTER TABLE leads ADD COLUMN manager_note TEXT");
  } catch {
    void 0;
  }
  try {
    await sqlite.execute("ALTER TABLE services ADD COLUMN href TEXT");
  } catch {
    void 0;
  }
  try {
    await seed();
  } catch {
    void 0;
  }
  initialized = true;
}
