import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { BrandLogo } from "./BrandLogo";
import { HeaderShrink } from "./HeaderShrink";

export function SiteHeader({ phone = "+7 (000) 000-00-00" }: { phone?: string }) {
  const tel = `tel:${phone.replace(/[^+\d]/g, "")}`;
  return (
    <header className="topbar">
      <HeaderShrink />
      <div className="wrap topbar-inner">
        <a className="brand" href="/" aria-label="ПРОДРЕНАЖ.РФ — на главную">
          <BrandLogo />
        </a>
        <nav className="nav">
          <a href="/#services">Услуги</a>
          <a href="/#work">Работы</a>
          <a href="/#reviews">Отзывы</a>
          <a href="/#technology">Технология</a>
          <a href="/#faq">Вопросы</a>
        </nav>
        <div className="top-actions">
          <a className="phone" href={tel}>{phone}</a>
          <a className="cta cta-primary" href="/#estimate">
            Рассчитать проект
            <ArrowRight size={15} weight="bold" />
          </a>
        </div>
      </div>
    </header>
  );
}
