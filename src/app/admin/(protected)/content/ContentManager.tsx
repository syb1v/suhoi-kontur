"use client";
import { useActionState, useState } from "react";
import { CaretDown, Eye, EyeSlash, Plus } from "@phosphor-icons/react";
import {
  deleteCase,
  deleteReview,
  deleteService,
  upsertCase,
  upsertReview,
  upsertService,
} from "../actions";
import { ActionBanner, ConfirmDeleteBtn, SubmitBtn } from "../AdminUi";

export type CaseItem = {
  id: number;
  site: string;
  title: string;
  body: string;
  length: string;
  days: string;
  price: string;
  image: string | null;
  sortOrder: number;
  visible: boolean;
};

export type ReviewItem = {
  id: number;
  author: string;
  location: string;
  task: string;
  quote: string;
  video: string | null;
  poster: string | null;
  sortOrder: number;
  visible: boolean;
};

export type ServiceItem = {
  id: number;
  title: string;
  note: string;
  href: string | null;
  sortOrder: number;
  visible: boolean;
};

function CaseEditor({ row, defaultOpen = false }: { row?: CaseItem; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [state, formAction] = useActionState(upsertCase, null);

  return (
    <div className={`admin-acc ${open ? "open" : ""}`}>
      {row && (
        <button type="button" className="admin-acc-head" onClick={() => setOpen((v) => !v)}>
          <div className="admin-acc-left">
            {row.image ? (
              <img className="admin-mini-thumb" src={row.image} alt="" />
            ) : (
              <span className="admin-mini-thumb admin-mini-placeholder">№{row.sortOrder}</span>
            )}
            <div className="admin-acc-meta">
              <strong>{row.title}</strong>
              <span>{row.site} · {row.length} · {row.price}</span>
            </div>
          </div>
          <div className="admin-acc-right">
            <span className={`vis-badge ${row.visible ? "vis-on" : "vis-off"}`}>
              {row.visible ? <Eye size={13} /> : <EyeSlash size={13} />}
              {row.visible ? "На сайте" : "Скрыт"}
            </span>
            <CaretDown size={16} className="admin-acc-caret" />
          </div>
        </button>
      )}

      {(open || !row) && (
        <form className="admin-acc-body" action={formAction}>
          {row && <input type="hidden" name="id" value={row.id} />}
          <div className="admin-grid-2">
            <label className="field">Локация
              <input name="site" defaultValue={row?.site ?? ""} placeholder="Краснодар · КП «…»" required />
            </label>
            <label className="field">Заголовок
              <input name="title" defaultValue={row?.title ?? ""} placeholder="Кольцевой дренаж коттеджа" required />
            </label>
          </div>
          <label className="field">Описание
            <textarea name="body" defaultValue={row?.body ?? ""} placeholder="Проблема → решение → результат" />
          </label>
          <div className="admin-grid-3">
            <label className="field">Погонаж
              <input name="length" defaultValue={row?.length ?? ""} placeholder="86 м" />
            </label>
            <label className="field">Срок
              <input name="days" defaultValue={row?.days ?? ""} placeholder="6 дней" />
            </label>
            <label className="field">Смета
              <input name="price" defaultValue={row?.price ?? ""} placeholder="260 000 ₽" />
            </label>
          </div>
          <div className="admin-grid-3">
            <label className="field">Порядок
              <input name="sortOrder" type="number" defaultValue={row?.sortOrder ?? 0} />
            </label>
            <label className="field">Фото (JPG/PNG/WebP, до 5 МБ)
              <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
            </label>
            <div className="admin-checks-col">
              <label className="check">
                <input type="checkbox" name="visible" defaultChecked={row?.visible ?? true} />
                Показывать на сайте
              </label>
              {row?.image && (
                <label className="check">
                  <input type="checkbox" name="removeImage" />
                  Удалить текущее фото
                </label>
              )}
            </div>
          </div>
          {row?.image && <img className="case-thumb" src={row.image} alt="" />}
          <ActionBanner state={state} />
          <div className="admin-actions-split">
            <SubmitBtn label={row ? "Сохранить кейс" : "Добавить кейс"} variant={row ? "dark" : "primary"} />
            {row && <ConfirmDeleteBtn id={row.id} action={deleteCase} />}
          </div>
        </form>
      )}
    </div>
  );
}

function ReviewEditor({
  row,
  presetVideos,
  defaultOpen = false,
}: {
  row?: ReviewItem;
  presetVideos: string[];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [state, formAction] = useActionState(upsertReview, null);

  return (
    <div className={`admin-acc ${open ? "open" : ""}`}>
      {row && (
        <button type="button" className="admin-acc-head" onClick={() => setOpen((v) => !v)}>
          <div className="admin-acc-left">
            {row.poster ? (
              <img className="admin-mini-thumb" src={row.poster} alt="" />
            ) : (
              <span className="admin-mini-thumb admin-mini-placeholder">MP4</span>
            )}
            <div className="admin-acc-meta">
              <strong>{row.author} · {row.location}</strong>
              <span>{row.task}</span>
            </div>
          </div>
          <div className="admin-acc-right">
            <span className={`vis-badge ${row.visible ? "vis-on" : "vis-off"}`}>
              {row.visible ? <Eye size={13} /> : <EyeSlash size={13} />}
              {row.visible ? "На сайте" : "Скрыт"}
            </span>
            <CaretDown size={16} className="admin-acc-caret" />
          </div>
        </button>
      )}

      {(open || !row) && (
        <form className="admin-acc-body" action={formAction}>
          {row && <input type="hidden" name="id" value={row.id} />}
          <div className="admin-grid-3">
            <label className="field">Заказчик
              <input name="author" defaultValue={row?.author ?? ""} placeholder="Алексей К." required />
            </label>
            <label className="field">Локация
              <input name="location" defaultValue={row?.location ?? ""} placeholder="Краснодар" required />
            </label>
            <label className="field">Объект / задача
              <input name="task" defaultValue={row?.task ?? ""} placeholder="Кольцевой дренаж, 86 м" required />
            </label>
          </div>
          <label className="field">Текст отзыва (до 3 строк)
            <textarea name="quote" defaultValue={row?.quote ?? ""} placeholder="Короткий отзыв заказчика…" required />
          </label>
          <div className="admin-grid-2">
            <label className="field">Путь к видео-ролику (.mp4)
              <input
                name="video"
                list="preset-review-videos"
                defaultValue={row?.video ?? ""}
                placeholder="/media/reviews/review-1.mp4"
              />
            </label>
            <label className="field">Или загрузить видео (MP4/WebM, до 25 МБ)
              <input name="videoFile" type="file" accept="video/mp4,video/webm" />
            </label>
          </div>
          <div className="admin-grid-2">
            <label className="field">Путь к постеру (.jpg)
              <input name="poster" defaultValue={row?.poster ?? ""} placeholder="/media/stills/review-1.jpg" />
            </label>
            <label className="field">Или загрузить фото-постер (до 5 МБ)
              <input name="posterFile" type="file" accept="image/jpeg,image/png,image/webp" />
            </label>
          </div>
          {(row?.video || row?.poster) && (
            <div className="review-admin-preview">
              {row.video ? (
                <video src={row.video} poster={row.poster ?? undefined} muted loop playsInline autoPlay />
              ) : row.poster ? (
                <img src={row.poster} alt="" />
              ) : null}
            </div>
          )}
          <div className="admin-grid-3">
            <label className="field">Порядок
              <input name="sortOrder" type="number" defaultValue={row?.sortOrder ?? 0} />
            </label>
            <div className="admin-checks-col">
              <label className="check">
                <input type="checkbox" name="visible" defaultChecked={row?.visible ?? true} />
                Показывать на сайте
              </label>
            </div>
          </div>
          <ActionBanner state={state} />
          <div className="admin-actions-split">
            <SubmitBtn label={row ? "Сохранить отзыв" : "Добавить отзыв"} variant={row ? "dark" : "primary"} />
            {row && <ConfirmDeleteBtn id={row.id} action={deleteReview} />}
          </div>
        </form>
      )}
      {presetVideos.length > 0 && (
        <datalist id="preset-review-videos">
          {presetVideos.map((v) => <option key={v} value={v} />)}
        </datalist>
      )}
    </div>
  );
}

function ServiceEditor({ row, defaultOpen = false }: { row?: ServiceItem; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [state, formAction] = useActionState(upsertService, null);

  return (
    <div className={`admin-acc ${open ? "open" : ""}`}>
      {row && (
        <button type="button" className="admin-acc-head" onClick={() => setOpen((v) => !v)}>
          <div className="admin-acc-left">
            <span className="admin-mini-thumb admin-mini-placeholder">0{row.sortOrder}</span>
            <div className="admin-acc-meta">
              <strong>{row.title}</strong>
              <span>{row.note}{row.href ? ` · ${row.href}` : ""}</span>
            </div>
          </div>
          <div className="admin-acc-right">
            <span className={`vis-badge ${row.visible ? "vis-on" : "vis-off"}`}>
              {row.visible ? <Eye size={13} /> : <EyeSlash size={13} />}
              {row.visible ? "На сайте" : "Скрыта"}
            </span>
            <CaretDown size={16} className="admin-acc-caret" />
          </div>
        </button>
      )}

      {(open || !row) && (
        <form className="admin-acc-body" action={formAction}>
          {row && <input type="hidden" name="id" value={row.id} />}
          <div className="admin-grid-2">
            <label className="field">Название
              <input name="title" defaultValue={row?.title ?? ""} placeholder="Дренаж участка" required />
            </label>
            <label className="field">Ссылка на страницу
              <input name="href" defaultValue={row?.href ?? ""} placeholder="/drenazh-uchastka" />
            </label>
          </div>
          <label className="field">Короткое пояснение
            <input name="note" defaultValue={row?.note ?? ""} placeholder="Глубинный и поверхностный отвод воды" />
          </label>
          <div className="admin-grid-3">
            <label className="field">Порядок
              <input name="sortOrder" type="number" defaultValue={row?.sortOrder ?? 0} />
            </label>
            <div className="admin-checks-col">
              <label className="check">
                <input type="checkbox" name="visible" defaultChecked={row?.visible ?? true} />
                Показывать на сайте
              </label>
            </div>
          </div>
          <ActionBanner state={state} />
          <div className="admin-actions-split">
            <SubmitBtn label={row ? "Сохранить услугу" : "Добавить услугу"} variant={row ? "dark" : "primary"} />
            {row && <ConfirmDeleteBtn id={row.id} action={deleteService} />}
          </div>
        </form>
      )}
    </div>
  );
}

export function ContentManager({
  cases,
  reviews,
  services,
  presetVideos,
}: {
  cases: CaseItem[];
  reviews: ReviewItem[];
  services: ServiceItem[];
  presetVideos: string[];
}) {
  const [tab, setTab] = useState<"cases" | "reviews" | "services">("cases");
  const [adding, setAdding] = useState(false);

  const switchTab = (next: "cases" | "reviews" | "services") => {
    setTab(next);
    setAdding(false);
  };

  return (
    <div>
      <div className="admin-section-bar" style={{ marginTop: 26 }}>
        <div className="admin-pills">
          <button type="button" className={`admin-pill ${tab === "cases" ? "active" : ""}`} onClick={() => switchTab("cases")}>
            Кейсы <span>{cases.length}</span>
          </button>
          <button type="button" className={`admin-pill ${tab === "reviews" ? "active" : ""}`} onClick={() => switchTab("reviews")}>
            Отзывы <span>{reviews.length}</span>
          </button>
          <button type="button" className={`admin-pill ${tab === "services" ? "active" : ""}`} onClick={() => switchTab("services")}>
            Услуги <span>{services.length}</span>
          </button>
        </div>

        <button type="button" className="cta cta-primary" onClick={() => setAdding((v) => !v)}>
          <Plus size={15} weight="bold" />
          {adding ? "Скрыть форму" : tab === "cases" ? "Новый кейс" : tab === "reviews" ? "Новый отзыв" : "Новая услуга"}
        </button>
      </div>

      {adding && (
        <div style={{ marginTop: 18 }}>
          {tab === "cases" && <CaseEditor defaultOpen />}
          {tab === "reviews" && <ReviewEditor presetVideos={presetVideos} defaultOpen />}
          {tab === "services" && <ServiceEditor defaultOpen />}
        </div>
      )}

      <div className="admin-acc-list">
        {tab === "cases" && cases.map((row) => <CaseEditor key={row.id} row={row} />)}
        {tab === "reviews" && reviews.map((row) => <ReviewEditor key={row.id} row={row} presetVideos={presetVideos} />)}
        {tab === "services" && services.map((row) => <ServiceEditor key={row.id} row={row} />)}
      </div>
    </div>
  );
}
