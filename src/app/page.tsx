import { ArrowRight, Check, ClipboardText, CloudRain, CurrencyRub, Drop, FileText, Funnel, HouseLine, Ruler, ShieldCheck, Van, Waves, Wrench } from "@phosphor-icons/react/dist/ssr";
import { Calculator } from "@/components/Calculator";
import { Faq } from "@/components/Faq";
import { ProblemExplorer } from "@/components/ProblemExplorer";
import { CutawayDiagram } from "@/components/SectionDiagram";
import { Reveal } from "@/components/site/Reveal";
import { CaseFigure } from "@/components/site/CaseFigure";
import { HeroDiagram } from "@/components/site/HeroDiagram";
import { MutedLoopVideo } from "@/components/site/MutedLoopVideo";
import { ProcessRail } from "@/components/site/ProcessRail";
import { MobileCta, SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SectionEdge, SheetFrame } from "@/components/site/Edges";
import { getPublicData } from "@/lib/content";

const serviceIcons = [HouseLine, Drop, CloudRain, Waves, Funnel];

const processIcons = [ClipboardText, Ruler, Van, FileText, Wrench, ShieldCheck];

const workLoops = [
  {
    step: "01",
    video: "/media/loops/work-1.mp4",
    poster: "/media/loops/work-1.jpg",
    title: "Разработка траншеи",
    text: "Аккуратная выемка грунта мини-экскаватором вдоль дома и по периметру участка.",
  },
  {
    step: "02",
    video: "/media/loops/work-2.mp4",
    poster: "/media/loops/work-2.jpg",
    title: "Основание и уклон",
    text: "Песчаная подушка и точный продольный уклон трассы в сторону точки сброса.",
  },
  {
    step: "03",
    video: "/media/loops/work-3.mp4",
    poster: "/media/loops/work-3.jpg",
    title: "Укладка контура",
    text: "Дренажная система в геотекстиле — защищена от заиливания в глинистом грунте.",
  },
  {
    step: "04",
    video: "/media/loops/work-4.mp4",
    poster: "/media/loops/work-4.jpg",
    title: "Колодец и сброс",
    text: "Сборный колодец, насосное оборудование и контрольный пролив перед сдачей.",
  },
];

const processSteps: [string, string][] = [
  ["Заявка", "Описываете задачу — мы задаём уточняющие вопросы"],
  ["Предварительная схема", "Считаем ориентир и показываем логику системы"],
  ["Выезд инженера", "Замер, рельеф, грунт, точка сброса — 0 ₽"],
  ["Смета и договор", "Фиксируем состав работ и цену в договоре"],
  ["Монтаж", "Работы за 3–7 дней и восстановление поверхности"],
  ["Сдача", "Пролив, проверка уклонов, гарантия 3 года"],
];

const guarantees = [
  { icon: FileText, value: "Договор", label: "Официально с ООО", text: "Работаем по договору с юридическим лицом: состав работ, сроки и ответственность зафиксированы документально." },
  { icon: CurrencyRub, value: "0 ₽", label: "Фиксация сметы", text: "Стоимость в договоре не растёт в процессе работ. Дополнительные объёмы — только с вашего согласия." },
  { icon: ShieldCheck, value: "3 года", label: "Гарантия на систему", text: "Если система не справляется — приезжаем, находим причину и устраняем её по гарантии." },
];

const areas: [string, string][] = [
  ["Краснодар", "/krasnodar"],
  ["Яблоновский", "/adygeya"],
  ["Энем", "/adygeya"],
  ["Тахтамукай", "/adygeya"],
  ["Майкоп", "/adygeya"],
  ["Новороссийск", "/novorossiysk"],
  ["Геленджик", "/gelendzhik"],
  ["Анапа", "/anapa"],
  ["Крымск", "/krymsk"],
  ["Темрюк", "/temryuk"],
];

export default async function Home() {
  const { settings, cases, services, reviews } = await getPublicData();
  const ratePerMeter = Number(settings.rate_per_meter) || 3500;
  const minPrice = Number(settings.min_price) || 200000;
  const guaranteeYears = Number(settings.guarantee_years) || 3;
  const fmtRub = (n: number) => new Intl.NumberFormat("ru-RU").format(n);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      "Почему вода стоит после дождя?",
      "Чем поверхностный дренаж отличается от глубинного?",
      "Куда можно отвести воду?",
      "Сколько времени занимает монтаж?",
    ].map((name, i) => ({
      "@type": "Question",
      name,
      acceptedAnswer: {
        "@type": "Answer",
        text: [
          "Причина обычно в сочетании глинистого грунта, понижения рельефа и отсутствия организованного водоотвода. Инженер определяет источник воды и проектное решение на осмотре участка.",
          "Поверхностный контур собирает дождевую и талую воду, глубинный работает с водой в грунте и защищает фундамент. На сложных участках применяют оба контура.",
          "Вода отводится в придорожную канаву, действующую ливневую сеть, поглотительный колодец или герметичный колодец с насосом. Точка сброса определяется на замере.",
          "Типовой монтаж занимает 3–7 рабочих дней. Точный срок зависит от длины трассы, грунта и объёма земляных работ, он фиксируется в договоре.",
        ][i],
      },
    })),
  };

  return (
    <main className="site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SiteHeader phone={settings.phone} />

      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <span className="kicker">Краснодарский край и Адыгея</span>
            <h1 className="h-display">
              Вода уходит с участка <em>по проекту.</em>
            </h1>
            <p className="lead lead-dark">
              Проектируем и монтируем дренаж, ливнёвку и водопонижение под ключ.
              Официальный договор, фиксированная смета и гарантия 3 года.
            </p>
            <div className="hero-actions">
              <a className="cta cta-primary" href="#estimate">
                Рассчитать проект
                <ArrowRight size={15} weight="bold" />
              </a>
              <a className="cta cta-ghost" href="#work">Смотреть работы</a>
            </div>
          </div>
          <HeroDiagram />
        </div>
      </section>

      <section className="stats">
        <SectionEdge pos="bottom" tone="dark" />
        <div className="wrap stats-grid">
          <p className="stats-note">
            10+ лет в гидротехнике · 500+ объектов в ЮФО.<br />Состав работ и цена фиксируются в договоре.
          </p>
          <div className="stat"><b>от {fmtRub(ratePerMeter)} <em>₽/м</em></b><small>базовая ставка комплекса</small></div>
          <div className="stat"><b>3–7 <em>дней</em></b><small>типовой срок монтажа</small></div>
          <div className="stat"><b>{guaranteeYears} <em>года</em></b><small>гарантия по договору</small></div>
          <div className="stat"><b>{fmtRub(minPrice)} <em>₽</em></b><small>минимальный объект</small></div>
        </div>
      </section>

      <section className="wrap section" id="work">
        <Reveal>
          <div className="section-head">
            <h2 className="h2">Как система монтируется на объекте.</h2>
            <p className="lead">
              Живые кадры с наших участков без звука: проектная глубина, точный уклон,
              геотекстиль, дренажный контур и контрольный сброс.
            </p>
          </div>
        </Reveal>
        <div className="work-strip">
          {workLoops.map((item, i) => (
            <Reveal key={item.step} delay={i * 60}>
              <article className="work-card">
                <div className="work-media">
                  <MutedLoopVideo src={item.video} poster={item.poster} label={item.title} />
                  <span className="work-step-badge">{item.step}</span>
                </div>
                <div className="work-caption">
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-beige section-sep">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2 className="h2">Участок уже подаёт сигналы.</h2>
              <p className="lead">
                Выберите симптом — увидите вероятную причину и логику решения.
                Точную схему подтверждаем на бесплатном замере.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ProblemExplorer />
          </Reveal>
        </div>
      </section>

      <section className="section section-sep" id="services">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2 className="h2">Система, а не отдельная труба.</h2>
            </div>
          </Reveal>
          {services.length > 0 && (
            <div className="services">
              {services.map((s, i) => {
                const Icon = serviceIcons[i % serviceIcons.length];
                return (
                  <Reveal key={s.id} delay={i * 50}>
                    <a className="service-row" href={s.href ?? "/#estimate"}>
                      <span className="service-num">0{i + 1}</span>
                      <span className="service-icon"><Icon size={26} weight="light" /></span>
                      <div>
                        <h3>{s.title}</h3>
                        <p className="service-note">{s.note}</p>
                      </div>
                      <span className="service-arrow"><ArrowRight size={20} weight="bold" /></span>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="section section-beige section-sep" id="estimate">
        <div className="wrap">
          <Reveal>
            <div className="quiz-frame">
              <div className="quiz-side">
                <h2 className="h2">Ориентир за минуту.</h2>
                <p className="lead lead-dark">
                  Ответьте на четыре вопроса — покажем диапазон стоимости
                  и логику расчёта. Предварительная схема составляется удалённо бесплатно.
                </p>
                <div className="quiz-points">
                  <p className="quiz-point"><span className="dot" /><span>Считаем по погонажу и точке сброса, <b>а не по площади участка</b></span></p>
                  <p className="quiz-point"><span className="dot" /><span>Диапазон честный: <b>финальная смета — после замера</b></span></p>
                  <p className="quiz-point"><span className="dot" /><span>Выезд инженера <b>0 ₽</b> в пределах края и Адыгеи</span></p>
                </div>
              </div>
              <div className="quiz-main">
                <Calculator ratePerMeter={ratePerMeter} minPrice={minPrice} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="wrap section section-sep" id="cases">
          <Reveal>
            <div className="section-head">
              <h2 className="h2">Результат виден после первого дождя.</h2>
              <p className="lead">
                Локация, задача, состав работ, погонаж и срок — по каждому объекту.
              </p>
            </div>
          </Reveal>
          <div className="cases">
            {cases.map((c, i) => (
              <Reveal key={c.id} delay={i * 70}>
                <article className="case-card">
                  <div className="case-figure">
                    {c.image ? (
                      <img className="case-photo" src={c.image} alt={c.title} loading="lazy" />
                    ) : (
                      <CaseFigure variant={i} />
                    )}
                  </div>
                  <div className="case-body">
                    <span className="case-site">{c.site}</span>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                    <div className="case-metrics">
                      <div><b>{c.length}</b><small>погонаж</small></div>
                      <div><b>{c.days}</b><small>срок</small></div>
                      <div><b>{c.price}</b><small>смета</small></div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="section section-beige section-sep" id="reviews">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <h2 className="h2">Отзывы с реальных объектов.</h2>
                <p className="lead">
                  К каждому отзыву прикрепляем живую нарезку с того самого участка, где мы работали.
                </p>
              </div>
            </Reveal>
            <div className="reviews">
              {reviews.map((r, i) => (
                <Reveal key={r.id} delay={i * 70}>
                  <article className="review-card">
                    <div className="review-media">
                      {r.video ? (
                        <MutedLoopVideo src={r.video} poster={r.poster} label={`Объект: ${r.location}`} />
                      ) : r.poster ? (
                        <img src={r.poster} alt={r.task} loading="lazy" />
                      ) : null}
                      <span className="review-tag">{r.location}</span>
                    </div>
                    <div className="review-body">
                      <p className="review-quote">«{r.quote}»</p>
                      <div className="review-meta">
                        <strong>{r.author}</strong>
                        <span>{r.task}</span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-dark" id="technology">
        <SectionEdge pos="top" tone="dark" />
        <SectionEdge pos="bottom" tone="dark" />
        <SheetFrame />
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Разрез системы</span>
              <h2 className="h2">Каждый слой работает на результат.</h2>
              <p className="lead lead-dark">
                Что находится под землёй и зачем нужен каждый элемент контура.
                Нажмите на слой, чтобы узнать его роль.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <CutawayDiagram />
          </Reveal>
        </div>
      </section>

      <section className="section" id="process">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2 className="h2">Прозрачно от заявки до сдачи.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ProcessRail steps={processSteps} icons={processIcons} />
          </Reveal>
        </div>
      </section>

      <section className="section section-beige section-sep">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2 className="h2">Не обещания, а обязательства.</h2>
            </div>
          </Reveal>
          <div className="guarantees">
            {guarantees.map((g, i) => (
              <Reveal key={g.label} delay={i * 70}>
                <div className="guarantee">
                  <span className="g-icon"><g.icon size={28} weight="light" /></span>
                  <b>{g.value}</b>
                  <span className="g-label">{g.label}</span>
                  <p>{g.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="wrap b2b">
          <Reveal>
            <div>
              <h2 className="h2">Дренаж до чистового благоустройства.</h2>
              <p className="lead" style={{ color: "#4e3e33", marginTop: 16, maxWidth: 520 }}>
                Субподряд для ландшафтных дизайнеров, архитекторов и прорабов.
                Закрываем подземную часть — вы сдаёте объект в срок.
              </p>
              <div className="b2b-list" style={{ marginTop: 28 }}>
                {["Сохраняем ваши сроки и не перехватываем клиентов", "Агентское вознаграждение по договору", "Один ответственный за весь подземный контур"].map((x) => (
                  <p className="b2b-item" key={x}><span className="check"><Check size={12} weight="bold" /></span>{x}</p>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="b2b-card">
              <h3>Обсудить партнёрство</h3>
              <p>Расскажите о проекте — предложим схему взаимодействия и условия вознаграждения.</p>
              <a className="cta cta-primary" href={`mailto:${settings.email}`}>
                Обсудить партнёрство
                <ArrowRight size={15} weight="bold" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap section section-sep" id="faq">
        <div className="faq-layout">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2 className="h2">Что важно знать до начала работ.</h2>
              <p className="lead">Короткие ответы на вопросы, которые влияют на схему и бюджет водоотведения.</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Faq />
          </Reveal>
        </div>
      </section>

      <section className="section section-beige section-sep">
        <div className="wrap geo">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2 className="h2">Работаем там, где отвечаем за результат.</h2>
              <p className="lead">
                Основной маршрут бригады — Краснодар, Адыгея и западная часть края.
                Это позволяет держать сроки и качество на каждом объекте.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <div className="area-list">
                {areas.map(([name, href], i) => (
                  <a className="area-item" href={href} key={name}>
                    <span className="area-num">{String(i + 1).padStart(2, "0")}</span>
                    {name}
                    <span className="area-arrow">↗</span>
                  </a>
                ))}
              </div>
              <p className="geo-excluded">
                <b>Не работаем:</b> Сочи, Адлер, Красная Поляна и территории южнее Туапсе —
                нерентабельная логистика и особая горная гидрология.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="final-cta">
        <SectionEdge pos="top" tone="dark" />
        <div className="wrap">
          <div>
            <span className="kicker">Первый шаг — бесплатный</span>
            <h2 className="h2">Получите схему водоотведения и расчёт.</h2>
            <p className="lead lead-dark">
              Предварительная схема дренажа и расчёт стоимости составляются удалённо бесплатно.
              Выезд инженера-замерщика — 0 ₽ в пределах Краснодарского края и Адыгеи.
            </p>
          </div>
          <div className="hero-actions" style={{ margin: 0 }}>
            <a className="cta cta-primary" href="#estimate">
              Рассчитать проект
              <ArrowRight size={15} weight="bold" />
            </a>
          </div>
        </div>
      </section>

      <SiteFooter
        phone={settings.phone}
        email={settings.email}
        telegram={settings.telegram}
        whatsapp={settings.whatsapp}
        instagram={settings.instagram}
        telegramChannel={settings.telegram_channel}
      />
      <MobileCta phone={settings.phone} />
    </main>
  );
}
