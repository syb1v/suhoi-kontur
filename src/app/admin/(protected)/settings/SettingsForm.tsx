"use client";
import { useActionState } from "react";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import type { SiteSettings } from "@/lib/content";
import { testTelegram, updateSettings } from "../actions";
import { ActionBanner, SubmitBtn } from "../AdminUi";

export function SettingsForm({
  settings,
  telegramConfigured,
  dbSizeKb,
}: {
  settings: SiteSettings;
  telegramConfigured: boolean;
  dbSizeKb: number | null;
}) {
  const [saveState, saveAction] = useActionState(updateSettings, null);
  const [tgState, tgAction, tgPending] = useActionState(testTelegram, null);

  return (
    <div className="settings-layout">
      <form className="admin-form" action={saveAction}>
        <h2 className="h3" style={{ fontSize: 18 }}>Контакты и мессенджеры</h2>
        <div className="admin-grid-2">
          <label className="field">Рабочий телефон
            <input name="phone" defaultValue={settings.phone} placeholder="+7 (___) ___-__-__" />
          </label>
          <label className="field">E-mail на домене
            <input name="email" defaultValue={settings.email} placeholder="info@продренаж.рф" />
          </label>
        </div>
        <div className="admin-grid-2">
          <label className="field">Telegram (для связи)
            <input name="telegram" defaultValue={settings.telegram} placeholder="https://t.me/..." />
          </label>
          <label className="field">WhatsApp (ссылка)
            <input name="whatsapp" defaultValue={settings.whatsapp} placeholder="https://wa.me/..." />
          </label>
        </div>
        <div className="admin-grid-2">
          <label className="field">Instagram (ПРОДРЕНАЖ.РФ)
            <input name="instagram" defaultValue={settings.instagram} placeholder="https://instagram.com/prodrenazh.rf" />
          </label>
          <label className="field">Telegram-канал
            <input name="telegram_channel" defaultValue={settings.telegram_channel} placeholder="https://t.me/prodrenazh_rf" />
          </label>
        </div>

        <hr className="admin-divider" />

        <h2 className="h3" style={{ fontSize: 18 }}>Калькулятор и условия</h2>
        <p className="admin-sub-note" style={{ marginTop: -6 }}>
          Значения напрямую используются на главной странице и в расчёте сметы калькулятора.
        </p>
        <div className="admin-grid-3">
          <label className="field">Ставка, ₽/м
            <input name="rate_per_meter" type="number" min={500} step={100} defaultValue={settings.rate_per_meter} />
          </label>
          <label className="field">Минимальный объект, ₽
            <input name="min_price" type="number" min={10000} step={5000} defaultValue={settings.min_price} />
          </label>
          <label className="field">Гарантия, лет
            <input name="guarantee_years" type="number" min={1} max={25} defaultValue={settings.guarantee_years} />
          </label>
        </div>

        <hr className="admin-divider" />

        <h2 className="h3" style={{ fontSize: 18 }}>Аналитика</h2>
        <label className="field">ID Яндекс Метрики
          <input name="metrika_id" defaultValue={settings.metrika_id} placeholder="например, 12345678" />
        </label>
        <p className="admin-sub-note" style={{ marginTop: -6 }}>
          Пока счётчик не задан, работает только собственная аналитика. Цели (квиз, клики по телефону и CTA) отправляются в Метрику автоматически, как только указан ID.
        </p>

        <ActionBanner state={saveState} />
        <div className="admin-actions">
          <SubmitBtn label="Сохранить настройки" variant="primary" />
        </div>
      </form>

      <aside className="admin-diag-panel">
        <h2 className="h3" style={{ fontSize: 18 }}>Статус интеграций</h2>
        <div className="admin-diag-list">
          <div className="admin-diag-row">
            <div>
              <strong>Telegram-уведомления</strong>
              <small>Переменные TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID</small>
            </div>
            <span className={`vis-badge ${telegramConfigured ? "vis-on" : "vis-off"}`}>
              {telegramConfigured ? "Подключён" : "Не задан"}
            </span>
          </div>
          <div className="admin-diag-row">
            <div>
              <strong>Яндекс Метрика</strong>
              <small>{settings.metrika_id ? `Счётчик #${settings.metrika_id}` : "Не указан ID счётчика"}</small>
            </div>
            <span className={`vis-badge ${settings.metrika_id ? "vis-on" : "vis-off"}`}>
              {settings.metrika_id ? "Активна" : "Выкл"}
            </span>
          </div>
          <div className="admin-diag-row">
            <div>
              <strong>База данных SQLite</strong>
              <small>{dbSizeKb !== null ? `data/suhoi-kontur.db · ${dbSizeKb} КБ` : "Подключена"}</small>
            </div>
            <span className="vis-badge vis-on">OK</span>
          </div>
        </div>

        <form action={tgAction} className="admin-diag-test">
          <button type="submit" className="cta cta-outline" disabled={tgPending} style={{ width: "100%" }}>
            <PaperPlaneTilt size={15} weight="bold" />
            {tgPending ? "Отправляем…" : "Отправить тест в Telegram"}
          </button>
          <ActionBanner state={tgState} />
        </form>
      </aside>
    </div>
  );
}
