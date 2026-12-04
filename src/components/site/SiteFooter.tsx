import { BrandLogo } from "./BrandLogo";

const serviceLinks = [
  ["Дренаж участка", "/drenazh-uchastka"],
  ["Дренаж фундамента", "/drenazh-fundamenta"],
  ["Ливневая канализация", "/livnevaya-kanalizaciya"],
  ["Водопонижение", "/vodoponizhenie"],
  ["Колодцы и септики", "/septiki-i-kolodcy"],
];

const geoLinks = [
  ["Краснодар", "/krasnodar"],
  ["Адыгея", "/adygeya"],
  ["Новороссийск", "/novorossiysk"],
  ["Анапа", "/anapa"],
  ["Геленджик", "/gelendzhik"],
  ["Крымск", "/krymsk"],
];

export function SiteFooter({
  phone = "+7 (000) 000-00-00",
  email = "info@продренаж.рф",
  telegram = "",
  whatsapp = "",
  instagram = "",
  telegramChannel = "",
}: {
  phone?: string;
  email?: string;
  telegram?: string;
  whatsapp?: string;
  instagram?: string;
  telegramChannel?: string;
}) {
  const tel = `tel:${phone.replace(/[^+\d]/g, "")}`;
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <a className="brand" href="/" aria-label="ПРОДРЕНАЖ.РФ — на главную">
            <BrandLogo />
          </a>
          <p>
            Инженерные системы дренажа, водоотведения и водопонижения.
            Краснодарский край и Республика Адыгея.
          </p>
        </div>
        <div className="footer-col">
          <h4>Услуги</h4>
          {serviceLinks.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        <div className="footer-col">
          <h4>География</h4>
          {geoLinks.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        <div className="footer-col">
          <h4>Контакты</h4>
          <a href={tel}>{phone}</a>
          <a href={`mailto:${email}`}>{email}</a>
          {telegram ? <a href={telegram} target="_blank" rel="noreferrer">Telegram (связь)</a> : null}
          {whatsapp ? <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a> : null}
          {instagram ? <a href={instagram} target="_blank" rel="noreferrer">Instagram</a> : null}
          {telegramChannel ? <a href={telegramChannel} target="_blank" rel="noreferrer">Telegram-канал</a> : null}
          <a href="/#estimate">Выезд инженера — бесплатно</a>
          <a href="/llms.txt">Информация для ИИ-систем</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 ПРОДРЕНАЖ.РФ. Не является публичной офертой.</span>
        <span>
          <a href="/admin">Вход для администратора</a>
        </span>
      </div>
    </footer>
  );
}

export function MobileCta({ phone = "+7 (000) 000-00-00" }: { phone?: string }) {
  const tel = `tel:${phone.replace(/[^+\d]/g, "")}`;
  return (
    <div className="mobile-cta">
      <a className="cta cta-primary" href="/#estimate">Рассчитать проект</a>
      <a className="cta cta-ghost" href={tel}>Позвонить</a>
    </div>
  );
}
