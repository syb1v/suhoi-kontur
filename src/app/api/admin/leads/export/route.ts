import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { ensureDatabase } from "@/db/init";
import { leads } from "@/db/schema";
import { isAuthenticated } from "@/lib/auth";

function csvCell(value: unknown): string {
  const s = String(value ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureDatabase();
  const rows = await db.select().from(leads).orderBy(desc(leads.createdAt));

  const header = [
    "ID",
    "Дата",
    "Статус",
    "Телефон",
    "Мессенджер",
    "Локация",
    "Объект",
    "Проблема",
    "Грунт",
    "Погонаж (м)",
    "Сброс",
    "Смета от (₽)",
    "Смета до (₽)",
    "Заметка",
  ];

  const lines = [
    header.map(csvCell).join(";"),
    ...rows.map((r) =>
      [
        r.id,
        r.createdAt ? r.createdAt.toLocaleString("ru-RU") : "",
        r.status,
        r.phone,
        r.messenger ?? "",
        r.location ?? "",
        r.objectType,
        r.problem ?? "",
        r.soil ?? "",
        r.length,
        r.drainage,
        r.estimateMin,
        r.estimateMax,
        r.managerNote ?? "",
      ]
        .map(csvCell)
        .join(";"),
    ),
  ];

  const bom = "\uFEFF";
  const body = bom + lines.join("\r\n");
  const stamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(body, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="prodrenazh-leads-${stamp}.csv"`,
      "cache-control": "no-store",
    },
  });
}
