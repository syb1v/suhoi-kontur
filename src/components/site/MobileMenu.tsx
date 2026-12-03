"use client";
import { useEffect, useState } from "react";
import { ArrowRight, List, Phone, X } from "@phosphor-icons/react";

const links = [
  ["Услуги", "/#services"],
  ["Работы", "/#work"],
  ["Отзывы", "/#reviews"],
  ["Технология", "/#technology"],
  ["Вопросы", "/#faq"],
];

export function MobileMenu({ phone }: { phone: string }) {
  const [open, setOpen] = useState(false);
  const tel = `tel:${phone.replace(/[^+\d]/g, "")}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={20} weight="bold" /> : <List size={22} weight="bold" />}
      </button>

      {open && (
        <div className="mobile-drawer" role="dialog" aria-label="Навигация по сайту">
          <nav className="mobile-drawer-nav">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="mobile-drawer-foot">
            <a className="mobile-drawer-phone" href={tel} onClick={() => setOpen(false)}>
              <Phone size={18} weight="bold" />
              {phone}
            </a>
            <a className="cta cta-primary" href="/#estimate" onClick={() => setOpen(false)}>
              Рассчитать проект
              <ArrowRight size={15} weight="bold" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
