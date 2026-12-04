import fs from "node:fs";
import path from "node:path";
import { getSettings } from "@/lib/content";
import { SettingsForm } from "./SettingsForm";

export const dynamic = "force-dynamic";

function getDbSizeKb(): number | null {
  try {
    const dbPath = path.join(process.cwd(), "data", "suhoi-kontur.db");
    const stat = fs.statSync(dbPath);
    return Math.max(1, Math.round(stat.size / 1024));
  } catch {
    return null;
  }
}

export default async function AdminSettings() {
  const settings = await getSettings();
  const telegramConfigured = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
  const dbSizeKb = getDbSizeKb();

  return (
    <>
      <span className="kicker">Настройки</span>
      <h1 className="h2" style={{ margin: "12px 0 6px" }}>Контакты, тарифы и интеграции</h1>
      <p className="lead" style={{ maxWidth: 640, fontSize: 15 }}>
        Эти значения подставляются в шапку, подвал, калькулятор, schema.org и кнопки связи.
        После сохранения изменения сразу публикуются на сайте.
      </p>

      <SettingsForm
        settings={settings}
        telegramConfigured={telegramConfigured}
        dbSizeKb={dbSizeKb}
      />
    </>
  );
}
