import type { Metadata } from "next";
import { eq, sql } from "drizzle-orm";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { BrandLogo } from "@/components/site/BrandLogo";
import { HeaderShrink } from "@/components/site/HeaderShrink";
import { db } from "@/db/client";
import { ensureDatabase } from "@/db/init";
import { leads } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "./AdminNav";
import { LogoutButton } from "./LogoutButton";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  await ensureDatabase();
  const countRow = await db
    .select({ count: sql<number>`count(*)` })
    .from(leads)
    .where(eq(leads.status, "new"));
  const newLeads = Number(countRow[0]?.count ?? 0);

  return (
    <main className="site admin-shell">
      <header className="topbar">
        <HeaderShrink />
        <div className="wrap topbar-inner">
          <a className="brand" href="/admin" aria-label="ПРОДРЕНАЖ.РФ — Админка">
            <BrandLogo compact />
          </a>
          <div className="top-actions admin-top-actions">
            <span className="admin-env-pill">CRM / CMS</span>
            <a className="cta cta-primary admin-site-btn" href="/" target="_blank" rel="noreferrer">
              <span>На сайт</span>
              <ArrowUpRight size={15} weight="bold" />
            </a>
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="wrap admin-main">
        <AdminNav newLeads={newLeads} />
        <div className="admin-body">{children}</div>
      </div>
    </main>
  );
}
