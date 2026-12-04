"use client";
import { usePathname } from "next/navigation";
import { ChartBar, FolderOpen, Sliders } from "@phosphor-icons/react";

const items = [
  { href: "/admin", label: "Заявки и аналитика", short: "Заявки", icon: ChartBar },
  { href: "/admin/content", label: "Контент сайта", short: "Контент", icon: FolderOpen },
  { href: "/admin/settings", label: "Настройки", short: "Настройки", icon: Sliders },
];

export function AdminNav({ newLeads = 0 }: { newLeads?: number }) {
  const pathname = usePathname();
  return (
    <nav className="admin-nav" aria-label="Разделы админки">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <a key={item.href} href={item.href} className={active ? "active" : ""}>
            <Icon size={16} weight={active ? "bold" : "regular"} />
            <span className="admin-nav-full">{item.label}</span>
            <span className="admin-nav-short">{item.short}</span>
            {item.href === "/admin" && newLeads > 0 && (
              <span className="admin-badge-count">{newLeads}</span>
            )}
          </a>
        );
      })}
    </nav>
  );
}
