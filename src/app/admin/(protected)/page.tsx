import { desc, gte, sql } from "drizzle-orm";
import { DownloadSimple, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { db } from "@/db/client";
import { ensureDatabase } from "@/db/init";
import { analyticsEvents, leads } from "@/db/schema";
import { LeadCard } from "./LeadCard";
import { LEAD_STATUSES, type LeadItem } from "./leadTypes";

export const dynamic = "force-dynamic";

const eventLabels: Record<string, string> = {
  page_view: "Просмотры страниц",
  quiz_step: "Начали квиз",
  quiz_submit: "Отправили заявку",
  phone_click: "Клики по телефону",
  cta_click: "Клики по CTA",
  email_click: "Клики по почте",
};

const fmt = (n: number) => new Intl.NumberFormat("ru-RU").format(n);

type SearchParams = Promise<{ status?: string; q?: string; period?: string }>;

export default async function AdminDashboard({ searchParams }: { searchParams: SearchParams }) {
  await ensureDatabase();
  const params = await searchParams;
  const statusFilter = params.status ?? "all";
  const query = (params.q ?? "").trim().toLowerCase();
  const period = params.period === "7d" || params.period === "30d" ? params.period : "all";

  const allLeads = await db.select().from(leads).orderBy(desc(leads.createdAt));

  const since =
    period === "7d"
      ? new Date(Date.now() - 7 * 86400_000)
      : period === "30d"
        ? new Date(Date.now() - 30 * 86400_000)
        : null;

  const events = since
    ? await db
        .select({ name: analyticsEvents.name, count: sql<number>`count(*)` })
        .from(analyticsEvents)
        .where(gte(analyticsEvents.createdAt, since))
        .groupBy(analyticsEvents.name)
    : await db
        .select({ name: analyticsEvents.name, count: sql<number>`count(*)` })
        .from(analyticsEvents)
        .groupBy(analyticsEvents.name);

  const eventMap = Object.fromEntries(events.map((e) => [e.name, Number(e.count)]));
  const views = eventMap.page_view ?? 0;
  const quizSubmits = eventMap.quiz_submit ?? 0;
  const conversion = views > 0 ? ((quizSubmits / views) * 100).toFixed(1) : "0.0";

  const statusCounts: Record<string, number> = { all: allLeads.length };
  for (const s of LEAD_STATUSES) statusCounts[s.value] = 0;
  let activePipeline = 0;
  for (const r of allLeads) {
    statusCounts[r.status] = (statusCounts[r.status] ?? 0) + 1;
    if (["new", "contacted", "measured", "contract"].includes(r.status)) {
      activePipeline += Math.round((r.estimateMin + r.estimateMax) / 2);
    }
  }

  const filtered = allLeads.filter((r) => {
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    if (!query) return true;
    const hay = [r.phone, r.location, r.objectType, r.problem, r.managerNote]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });

  const leadItems: LeadItem[] = filtered.map((r) => ({
    id: r.id,
    phone: r.phone,
    messenger: r.messenger,
    objectType: r.objectType,
    length: r.length,
    drainage: r.drainage,
    problem: r.problem,
    soil: r.soil,
    location: r.location,
    estimateMin: r.estimateMin,
    estimateMax: r.estimateMax,
    status: r.status,
    managerNote: r.managerNote,
    createdAt: r.createdAt
      ? r.createdAt.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" })
      : null,
  }));

  const buildUrl = (patch: { status?: string; q?: string; period?: string }) => {
    const next = new URLSearchParams();
    const s = patch.status ?? statusFilter;
    const qq = patch.q ?? (params.q ?? "");
    const p = patch.period ?? period;
    if (s && s !== "all") next.set("status", s);
    if (qq.trim()) next.set("q", qq.trim());
    if (p && p !== "all") next.set("period", p);
    const str = next.toString();
    return str ? `/admin?${str}` : "/admin";
  };

  return (
    <>
      <div className="admin-page-head">
        <div>
          <span className="kicker">Панель управления</span>
          <h1 className="h2" style={{ margin: "12px 0 6px" }}>Заявки и аналитика</h1>
          <p className="lead" style={{ maxWidth: 560, fontSize: 15 }}>
            Обработка обращений с калькулятора, статусы и собственная аналитика сайта.
          </p>
        </div>
        <a className="cta cta-outline admin-export-btn" href="/api/admin/leads/export">
          <DownloadSimple size={16} weight="bold" />
          Экспорт CSV
        </a>
      </div>

      <div className="admin-kpi-grid">
        <div className="admin-kpi">
          <small>Всего заявок</small>
          <b>{fmt(allLeads.length)}</b>
        </div>
        <div className="admin-kpi admin-kpi-accent">
          <small>Новых без ответа</small>
          <b>{fmt(statusCounts.new ?? 0)}</b>
        </div>
        <div className="admin-kpi">
          <small>В работе на сумму</small>
          <b>{activePipeline > 0 ? `${fmt(activePipeline)} ₽` : "0 ₽"}</b>
        </div>
        <div className="admin-kpi">
          <small>Конверсия ({period === "7d" ? "7 дн." : period === "30d" ? "30 дн." : "всё время"})</small>
          <b>{conversion}%</b>
        </div>
      </div>

      <section className="admin-section">
        <div className="admin-section-bar">
          <div>
            <h2 className="h3">Аналитика</h2>
            <p className="admin-sub-note">First-party трекер сайта. Яндекс Метрика подключается в настройках.</p>
          </div>
          <div className="admin-pills">
            {[
              ["7d", "7 дней"],
              ["30d", "30 дней"],
              ["all", "Всё время"],
            ].map(([val, label]) => (
              <a key={val} href={buildUrl({ period: val })} className={`admin-pill ${period === val ? "active" : ""}`}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="analytics-grid">
          {Object.entries(eventLabels).map(([key, label]) => (
            <div className="analytics-card" key={key}>
              <b>{fmt(eventMap[key] ?? 0)}</b>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-section-bar">
          <div>
            <h2 className="h3">Заявки ({filtered.length})</h2>
            <p className="admin-sub-note">Фильтруйте по статусу, звоните в один клик и фиксируйте заметки инженера.</p>
          </div>
          <form className="admin-search" method="GET" action="/admin">
            {statusFilter !== "all" && <input type="hidden" name="status" value={statusFilter} />}
            {period !== "all" && <input type="hidden" name="period" value={period} />}
            <MagnifyingGlass size={16} className="admin-search-ico" />
            <input
              type="search"
              name="q"
              defaultValue={params.q ?? ""}
              placeholder="Поиск: телефон, город, заметка…"
              aria-label="Поиск по заявкам"
            />
          </form>
        </div>

        <div className="admin-pills admin-status-pills">
          <a href={buildUrl({ status: "all" })} className={`admin-pill ${statusFilter === "all" ? "active" : ""}`}>
            Все <span>{statusCounts.all}</span>
          </a>
          {LEAD_STATUSES.map((s) => (
            <a
              key={s.value}
              href={buildUrl({ status: s.value })}
              className={`admin-pill ${statusFilter === s.value ? "active" : ""}`}
            >
              {s.label} <span>{statusCounts[s.value] ?? 0}</span>
            </a>
          ))}
        </div>

        {leadItems.length === 0 ? (
          <div className="admin-empty">
            {allLeads.length === 0
              ? "Заявок пока нет. Первая появится сразу после отправки калькулятора на главной странице."
              : "По выбранному фильтру или запросу заявок не найдено."}
          </div>
        ) : (
          <div className="lead-list">
            {leadItems.map((lead) => (
              <LeadCard key={lead.id} lead={lead} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
