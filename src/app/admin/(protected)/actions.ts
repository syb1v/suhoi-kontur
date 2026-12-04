"use server";
import fs from "node:fs";
import path from "node:path";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, sqlite } from "@/db/client";
import { ensureDatabase } from "@/db/init";
import { cases, leads, reviews, services } from "@/db/schema";
import { isAuthenticated } from "@/lib/auth";

export type ActionState = {
  ok: boolean;
  message: string;
  ts: number;
} | null;

const ok = (message: string): ActionState => ({ ok: true, message, ts: Date.now() });
const fail = (message: string): ActionState => ({ ok: false, message, ts: Date.now() });

async function guard() {
  if (!(await isAuthenticated())) throw new Error("Unauthorized");
  await ensureDatabase();
}

function detectImageExt(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png";
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

function detectVideoExt(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  // MP4 / ISO BMFF: ....ftyp
  if (buf.subarray(4, 8).toString("ascii") === "ftyp") return "mp4";
  // WebM / Matroska: 1A 45 DF A3
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) return "webm";
  return null;
}

async function saveImageUpload(
  file: FormDataEntryValue | null,
): Promise<{ path: string | null; error?: string }> {
  if (!file || typeof file === "string") return { path: null };
  const blob = file as File;
  if (!blob.size) return { path: null };
  if (blob.size > 5 * 1024 * 1024) {
    return { path: null, error: "Фото больше 5 МБ. Сожмите файл и повторите." };
  }
  const buf = Buffer.from(await blob.arrayBuffer());
  const ext = detectImageExt(buf);
  if (!ext) {
    return { path: null, error: "Поддерживаются только изображения JPG, PNG или WebP." };
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(dir, { recursive: true });
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  fs.writeFileSync(path.join(dir, name), buf);
  return { path: `/uploads/${name}` };
}

async function saveVideoUpload(
  file: FormDataEntryValue | null,
): Promise<{ path: string | null; error?: string }> {
  if (!file || typeof file === "string") return { path: null };
  const blob = file as File;
  if (!blob.size) return { path: null };
  if (blob.size > 25 * 1024 * 1024) {
    return { path: null, error: "Видео больше 25 МБ. Оптимизируйте ролик через scripts/make-review-reel.sh." };
  }
  const buf = Buffer.from(await blob.arrayBuffer());
  const ext = detectVideoExt(buf);
  if (!ext) {
    return { path: null, error: "Поддерживаются только видео MP4 или WebM." };
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(dir, { recursive: true });
  const name = `video-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  fs.writeFileSync(path.join(dir, name), buf);
  return { path: `/uploads/${name}` };
}

export async function updateLead(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id"));
    if (!id) return fail("Некорректный ID заявки");
    const status = String(formData.get("status") ?? "new").slice(0, 40);
    const note = String(formData.get("note") ?? "").slice(0, 2000);
    await db.update(leads).set({ status, managerNote: note }).where(eq(leads.id, id));
    revalidatePath("/admin");
    return ok("Заявка сохранена");
  } catch {
    return fail("Не удалось сохранить заявку");
  }
}

export async function deleteLead(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id"));
    if (!id) return fail("Некорректный ID заявки");
    await db.delete(leads).where(eq(leads.id, id));
    revalidatePath("/admin");
    return ok("Заявка удалена");
  } catch {
    return fail("Не удалось удалить заявку");
  }
}

export async function upsertCase(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id")) || null;
    const data = {
      site: String(formData.get("site") ?? "").trim().slice(0, 200),
      title: String(formData.get("title") ?? "").trim().slice(0, 200),
      body: String(formData.get("body") ?? "").trim().slice(0, 2000),
      length: String(formData.get("length") ?? "").trim().slice(0, 40),
      days: String(formData.get("days") ?? "").trim().slice(0, 40),
      price: String(formData.get("price") ?? "").trim().slice(0, 40),
      visible: formData.get("visible") === "on",
      sortOrder: Number(formData.get("sortOrder")) || 0,
    };
    if (!data.site || !data.title) return fail("Заполните локацию и заголовок кейса");
    const uploaded = await saveImageUpload(formData.get("image"));
    if (uploaded.error) return fail(uploaded.error);
    const removeImage = formData.get("removeImage") === "on";
    if (id) {
      const current = await db.select().from(cases).where(eq(cases.id, id)).limit(1);
      const prev = current[0]?.image ?? null;
      await db
        .update(cases)
        .set({ ...data, image: uploaded.path ?? (removeImage ? null : prev) })
        .where(eq(cases.id, id));
      revalidatePath("/", "layout");
      return ok("Кейс обновлён");
    }
    await db.insert(cases).values({ ...data, image: uploaded.path });
    revalidatePath("/", "layout");
    return ok("Новый кейс добавлен");
  } catch {
    return fail("Ошибка при сохранении кейса");
  }
}

export async function deleteCase(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id"));
    if (!id) return fail("Некорректный ID кейса");
    await db.delete(cases).where(eq(cases.id, id));
    revalidatePath("/", "layout");
    return ok("Кейс удалён");
  } catch {
    return fail("Не удалось удалить кейс");
  }
}

export async function upsertService(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id")) || null;
    const hrefRaw = String(formData.get("href") ?? "").trim().slice(0, 200);
    const data = {
      title: String(formData.get("title") ?? "").trim().slice(0, 200),
      note: String(formData.get("note") ?? "").trim().slice(0, 300),
      href: hrefRaw || null,
      visible: formData.get("visible") === "on",
      sortOrder: Number(formData.get("sortOrder")) || 0,
    };
    if (!data.title) return fail("Укажите название услуги");
    if (id) {
      await db.update(services).set(data).where(eq(services.id, id));
      revalidatePath("/", "layout");
      return ok("Услуга обновлена");
    }
    await db.insert(services).values(data);
    revalidatePath("/", "layout");
    return ok("Услуга добавлена");
  } catch {
    return fail("Ошибка при сохранении услуги");
  }
}

export async function deleteService(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id"));
    if (!id) return fail("Некорректный ID услуги");
    await db.delete(services).where(eq(services.id, id));
    revalidatePath("/", "layout");
    return ok("Услуга удалена");
  } catch {
    return fail("Не удалось удалить услугу");
  }
}

export async function upsertReview(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id")) || null;
    const videoUpload = await saveVideoUpload(formData.get("videoFile"));
    if (videoUpload.error) return fail(videoUpload.error);
    const posterUpload = await saveImageUpload(formData.get("posterFile"));
    if (posterUpload.error) return fail(posterUpload.error);

    const videoRaw = String(formData.get("video") ?? "").trim().slice(0, 300);
    const posterRaw = String(formData.get("poster") ?? "").trim().slice(0, 300);
    const data = {
      author: String(formData.get("author") ?? "").trim().slice(0, 120),
      location: String(formData.get("location") ?? "").trim().slice(0, 160),
      task: String(formData.get("task") ?? "").trim().slice(0, 200),
      quote: String(formData.get("quote") ?? "").trim().slice(0, 600),
      video: videoUpload.path ?? (videoRaw || null),
      poster: posterUpload.path ?? (posterRaw || null),
      visible: formData.get("visible") === "on",
      sortOrder: Number(formData.get("sortOrder")) || 0,
    };
    if (!data.author || !data.quote) return fail("Укажите заказчика и текст отзыва");
    if (id) {
      await db.update(reviews).set(data).where(eq(reviews.id, id));
      revalidatePath("/", "layout");
      return ok("Отзыв обновлён");
    }
    await db.insert(reviews).values(data);
    revalidatePath("/", "layout");
    return ok("Отзыв добавлен");
  } catch {
    return fail("Ошибка при сохранении отзыва");
  }
}

export async function deleteReview(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const id = Number(formData.get("id"));
    if (!id) return fail("Некорректный ID отзыва");
    await db.delete(reviews).where(eq(reviews.id, id));
    revalidatePath("/", "layout");
    return ok("Отзыв удалён");
  } catch {
    return fail("Не удалось удалить отзыв");
  }
}

export async function updateSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await guard();
    const allowed = [
      "phone",
      "email",
      "telegram",
      "whatsapp",
      "instagram",
      "telegram_channel",
      "metrika_id",
      "rate_per_meter",
      "min_price",
      "guarantee_years",
    ];
    for (const key of allowed) {
      const value = formData.get(key);
      if (typeof value !== "string") continue;
      await sqlite.execute({
        sql: "INSERT INTO site_settings (key, value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",
        args: [key, value.trim().slice(0, 200)],
      });
    }
    revalidatePath("/", "layout");
    return ok("Настройки сохранены и опубликованы на сайте");
  } catch {
    return fail("Не удалось сохранить настройки");
  }
}

export async function testTelegram(_prev: ActionState): Promise<ActionState> {
  try {
    await guard();
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      return fail("TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы в .env");
    }
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: "✅ Тест уведомлений ПРОДРЕНАЖ.РФ — связь с админкой работает.",
      }),
    });
    if (!response.ok) return fail(`Telegram ответил ошибкой (${response.status})`);
    return ok("Тестовое сообщение отправлено в Telegram");
  } catch {
    return fail("Нет связи с API Telegram");
  }
}
