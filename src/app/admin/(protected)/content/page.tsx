import fs from "node:fs";
import path from "node:path";
import { asc } from "drizzle-orm";
import { db } from "@/db/client";
import { ensureDatabase } from "@/db/init";
import { cases, reviews, services } from "@/db/schema";
import { ContentManager } from "./ContentManager";

export const dynamic = "force-dynamic";

function listPresetVideos(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "media", "reviews");
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(mp4|webm)$/i.test(f))
      .sort()
      .map((f) => `/media/reviews/${f}`);
  } catch {
    return [];
  }
}

export default async function AdminContent() {
  await ensureDatabase();
  const caseRows = await db.select().from(cases).orderBy(asc(cases.sortOrder), asc(cases.id));
  const serviceRows = await db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id));
  const reviewRows = await db.select().from(reviews).orderBy(asc(reviews.sortOrder), asc(reviews.id));
  const presetVideos = listPresetVideos();

  return (
    <>
      <span className="kicker">Контент сайта</span>
      <h1 className="h2" style={{ margin: "12px 0 6px" }}>Кейсы, отзывы и услуги</h1>
      <p className="lead" style={{ maxWidth: 640, fontSize: 15 }}>
        Нажмите на карточку, чтобы отредактировать её. Изменения сразу публикуются на сайте.
      </p>

      <ContentManager
        cases={caseRows}
        reviews={reviewRows}
        services={serviceRows}
        presetVideos={presetVideos}
      />
    </>
  );
}
