"use client";
import { useState } from "react";

const problems = [
  {
    title: "Лужи не уходят",
    hint: "Вода стоит сутками после дождя",
    text: "Плотный глинистый грунт не принимает объём осадков, а понижение рельефа собирает сток в одну точку. Поверхностная вода размывает газон и переувлажняет грунт.",
    solution: "Сбор воды с поверхности, организация уклона и безопасная точка сброса — без земляных работ вслепую.",
  },
  {
    title: "Мокнет фундамент",
    hint: "Сырость в цоколе, трещины",
    text: "Вода скапливается у стен и создаёт постоянное гидростатическое давление на конструкцию. Со временем это разрушает отмостку и гидроизоляцию подошвы.",
    solution: "Пристенный или кольцевой дренаж с контролем глубины заложения относительно подошвы фундамента.",
  },
  {
    title: "Вода в подвале",
    hint: "Подтопление после ливней",
    text: "Грунтовая вода поднимается выше уровня пола подвала и находит слабые места в гидроизоляции. Насос не решает причину — только последствия.",
    solution: "Глубинное водопонижение, дренажный колодец и при необходимости станция принудительного сброса.",
  },
  {
    title: "Гибнет газон",
    hint: "Заболачивание, просадки",
    text: "В понижениях рельефа стоит вода: корни задыхаются, грунт теряет структуру, появляются просадки плитки и мох. Озеленение гибнет каждый сезон.",
    solution: "Разделение поверхностного и глубинного контуров, восстановление уклонов и водоотвод с зон благоустройства.",
  },
];

function SharedDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FAF7F2" />
        <stop offset="100%" stopColor="#F2E9DC" />
      </linearGradient>
      <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(140,83,50,0.065)" strokeWidth="1" />
      </pattern>
      <linearGradient id={`${id}-clay`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CBB59B" />
        <stop offset="100%" stopColor="#AA8D6E" />
      </linearGradient>
      <linearGradient id={`${id}-wet`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9A836B" />
        <stop offset="100%" stopColor="#7C654E" />
      </linearGradient>
      <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8EB8C9" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#5B889C" stopOpacity="0.96" />
      </linearGradient>
      <linearGradient id={`${id}-conc`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#D7CFC3" />
        <stop offset="100%" stopColor="#BDB3A3" />
      </linearGradient>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#EDE4D6" />
        <stop offset="100%" stopColor="#DFD2BE" />
      </linearGradient>
      <pattern id={`${id}-dots`} width="22" height="20" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="6" r="1" fill="#5D4732" opacity="0.25" />
        <circle cx="14" cy="14" r="1.2" fill="#7D644B" opacity="0.22" />
        <circle cx="19" cy="4" r="0.8" fill="#5D4732" opacity="0.2" />
      </pattern>
      <marker id={`${id}-arr-t`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C5332" />
      </marker>
      <marker id={`${id}-arr-w`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#4E7C91" />
      </marker>
    </defs>
  );
}

function ScenePuddle() {
  return (
    <svg viewBox="0 0 420 300" fill="none" role="img" aria-label="Схема: застой дождевой воды на глинистом грунте">
      <SharedDefs id="p1" />
      <rect width="420" height="300" fill="url(#p1-sky)" />
      <rect width="420" height="300" fill="url(#p1-grid)" />

      {/* Rain streaks */}
      <g stroke="#6C95A8" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
        <line x1="120" y1="34" x2="112" y2="54" />
        <line x1="168" y1="26" x2="160" y2="48" />
        <line x1="214" y1="38" x2="206" y2="58" />
        <line x1="264" y1="28" x2="256" y2="50" />
        <line x1="308" y1="40" x2="300" y2="60" />
      </g>

      {/* Lawn & depression profile */}
      <path d="M 18 130 Q 115 128 160 148 Q 215 168 272 148 Q 325 130 402 130 L 402 280 L 18 280 Z" fill="url(#p1-clay)" />
      <path d="M 18 130 Q 115 128 160 148 Q 215 168 272 148 Q 325 130 402 130 L 402 280 L 18 280 Z" fill="url(#p1-dots)" />

      {/* Dense impermeable clay layer */}
      <path d="M 18 184 Q 210 192 402 184 L 402 280 L 18 280 Z" fill="url(#p1-wet)" opacity="0.55" />
      <line x1="18" y1="184" x2="402" y2="184" stroke="#6E543D" strokeWidth="1.2" strokeDasharray="6 4" />

      {/* Standing puddle in depression */}
      <path d="M 136 139 Q 215 170 294 139 Z" fill="url(#p1-water)" />
      <line x1="136" y1="139" x2="294" y2="139" stroke="#4E7C91" strokeWidth="2" />
      <line x1="166" y1="145" x2="232" y2="145" stroke="#DFF0F6" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
      <line x1="246" y1="145" x2="268" y2="145" stroke="#DFF0F6" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

      {/* Grass tufts left & right */}
      <g stroke="#6B8256" strokeWidth="1.5" strokeLinecap="round">
        {[34, 52, 70, 88, 108, 314, 334, 354, 374, 390].map((gx) => (
          <path key={gx} d={`M${gx} 130 l-2 -9 M${gx + 4} 130 l2 -7`} />
        ))}
      </g>

      {/* Surface runoff arrows into depression */}
      <path d="M 64 114 Q 108 116 140 130" stroke="#4E7C91" strokeWidth="1.8" markerEnd="url(#p1-arr-w)" />
      <path d="M 358 114 Q 320 116 288 130" stroke="#4E7C91" strokeWidth="1.8" markerEnd="url(#p1-arr-w)" />

      {/* Blocked vertical infiltration arrows with X */}
      {[178, 215, 252].map((ax) => (
        <g key={ax}>
          <line x1={ax} y1="158" x2={ax} y2="178" stroke="#8C5332" strokeWidth="1.8" />
          <line x1={ax - 5} y1="176" x2={ax + 5} y2="186" stroke="#8C5332" strokeWidth="2" />
          <line x1={ax + 5} y1="176" x2={ax - 5} y2="186" stroke="#8C5332" strokeWidth="2" />
        </g>
      ))}

      {/* Clean technical badge */}
      <rect x="118" y="216" width="194" height="24" rx="4" fill="#FAF7F2" stroke="rgba(140,83,50,0.3)" />
      <text x="215" y="232" textAnchor="middle" fill="#6E3F24" fontSize="10" fontWeight="700" fontFamily="var(--font-mono), monospace">
        ПЛОТНАЯ ГЛИНА · НЕТ СБРОСА
      </text>
    </svg>
  );
}

function SceneFoundation() {
  return (
    <svg viewBox="0 0 420 300" fill="none" role="img" aria-label="Схема: давление грунтовой воды на фундамент и цоколь">
      <SharedDefs id="p2" />
      <rect width="420" height="300" fill="url(#p2-sky)" />
      <rect width="420" height="300" fill="url(#p2-grid)" />

      {/* Ground mass */}
      <rect x="18" y="132" width="384" height="148" fill="url(#p2-clay)" />
      <rect x="18" y="132" width="384" height="148" fill="url(#p2-dots)" />

      {/* Waterlogged zone pressing against foundation */}
      <path d="M 170 156 L 402 156 L 402 256 L 170 256 Z" fill="url(#p2-water)" opacity="0.48" />
      <line x1="170" y1="156" x2="402" y2="156" stroke="#4E7C91" strokeWidth="2" strokeDasharray="6 4" />

      {/* House facade, eaves, plinth, foundation */}
      <path d="M 18 26 L 194 26 L 184 40 L 18 40 Z" fill="#3D2E24" />
      <rect x="52" y="40" width="114" height="92" fill="url(#p2-wall)" stroke="#5A4A3E" strokeWidth="1.3" />
      {/* Window */}
      <rect x="82" y="56" width="46" height="42" rx="2" fill="#E6EEF0" stroke="#5A4A3E" strokeWidth="1.2" />
      <line x1="105" y1="56" x2="105" y2="98" stroke="#5A4A3E" strokeWidth="1" />
      {/* Damp capillary stain on plinth */}
      <rect x="50" y="110" width="118" height="22" fill="#7D6B5D" stroke="#3D2E24" strokeWidth="1.2" />
      <path d="M 142 132 Q 152 114 168 112 L 168 132 Z" fill="#4E7C91" opacity="0.65" />

      {/* Concrete foundation wall & footing */}
      <rect x="56" y="132" width="110" height="106" fill="url(#p2-conc)" stroke="#4A3D33" strokeWidth="1.4" />
      <rect x="40" y="238" width="142" height="24" rx="2" fill="url(#p2-conc)" stroke="#4A3D33" strokeWidth="1.4" />

      {/* Cracked blind area (отмостка) */}
      <path d="M 168 132 L 246 142 L 246 151 L 168 142 Z" fill="url(#p2-conc)" stroke="#4A3D33" strokeWidth="1.2" />
      <path d="M 206 137 L 201 146" stroke="#8C5332" strokeWidth="1.8" />

      {/* Hydrostatic pressure arrows pushing into foundation */}
      {[176, 198, 220].map((py) => (
        <line key={py} x1="340" y1={py} x2="180" y2={py} stroke="#8C5332" strokeWidth="2.2" markerEnd="url(#p2-arr-t)" />
      ))}

      {/* Technical badges */}
      <rect x="218" y="88" width="166" height="24" rx="4" fill="#FAF7F2" stroke="rgba(78,124,145,0.4)" />
      <text x="301" y="104" textAnchor="middle" fill="#3D6577" fontSize="10" fontWeight="700" fontFamily="var(--font-mono), monospace">
        КАПИЛЛЯРНЫЙ ПОДСОС
      </text>
      <rect x="202" y="238" width="184" height="24" rx="4" fill="#FAF7F2" stroke="rgba(140,83,50,0.35)" />
      <text x="294" y="254" textAnchor="middle" fill="#6E3F24" fontSize="10" fontWeight="700" fontFamily="var(--font-mono), monospace">
        ДАВЛЕНИЕ НА ФУНДАМЕНТ
      </text>
    </svg>
  );
}

function SceneBasement() {
  return (
    <svg viewBox="0 0 420 300" fill="none" role="img" aria-label="Схема: подтопление подвала грунтовыми водами">
      <SharedDefs id="p3" />
      <rect width="420" height="300" fill="url(#p3-sky)" />
      <rect width="420" height="300" fill="url(#p3-grid)" />

      {/* Surrounding soil */}
      <rect x="18" y="116" width="384" height="164" fill="url(#p3-clay)" />
      <rect x="18" y="116" width="384" height="164" fill="url(#p3-dots)" />

      {/* High groundwater table outside basement */}
      <rect x="18" y="148" width="384" height="132" fill="url(#p3-water)" opacity="0.45" />
      <line x1="18" y1="148" x2="88" y2="148" stroke="#4E7C91" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="332" y1="148" x2="402" y2="148" stroke="#4E7C91" strokeWidth="2" strokeDasharray="6 4" />

      {/* House upper floor hint */}
      <rect x="86" y="42" width="248" height="74" fill="url(#p3-wall)" stroke="#5A4A3E" strokeWidth="1.4" />
      <path d="M 74 44 L 210 18 L 346 44 Z" fill="#3D2E24" />
      {/* Floor slab between 1st floor and basement */}
      <rect x="82" y="112" width="256" height="12" fill="url(#p3-conc)" stroke="#4A3D33" strokeWidth="1.3" />

      {/* Basement concrete shell */}
      <rect x="86" y="124" width="248" height="126" fill="url(#p3-conc)" stroke="#4A3D33" strokeWidth="1.5" />
      {/* Basement interior room */}
      <rect x="104" y="124" width="212" height="106" fill="#F5EFE6" stroke="#6E5F52" strokeWidth="1.1" />

      {/* Standing water inside basement */}
      <rect x="105" y="192" width="210" height="37" fill="url(#p3-water)" />
      <line x1="105" y1="192" x2="315" y2="192" stroke="#4E7C91" strokeWidth="2" />
      <line x1="138" y1="202" x2="210" y2="202" stroke="#DFF0F6" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      <line x1="238" y1="208" x2="282" y2="208" stroke="#DFF0F6" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />

      {/* Seepage arrows breaking through wall joints */}
      <path d="M 38 186 L 106 186" stroke="#8C5332" strokeWidth="2.2" markerEnd="url(#p3-arr-t)" />
      <path d="M 382 186 L 314 186" stroke="#8C5332" strokeWidth="2.2" markerEnd="url(#p3-arr-t)" />
      <path d="M 38 214 L 106 214" stroke="#8C5332" strokeWidth="2.2" markerEnd="url(#p3-arr-t)" />
      <path d="M 382 214 L 314 214" stroke="#8C5332" strokeWidth="2.2" markerEnd="url(#p3-arr-t)" />

      {/* Technical label inside room */}
      <rect x="130" y="144" width="160" height="24" rx="4" fill="#FAF7F2" stroke="rgba(140,83,50,0.35)" />
      <text x="210" y="160" textAnchor="middle" fill="#6E3F24" fontSize="10" fontWeight="700" fontFamily="var(--font-mono), monospace">
        УГВ ВЫШЕ ПОЛА ПОДВАЛА
      </text>
    </svg>
  );
}

function SceneLawn() {
  return (
    <svg viewBox="0 0 420 300" fill="none" role="img" aria-label="Схема: заболачивание грунта, просадка дорожки и гибель корней">
      <SharedDefs id="p4" />
      <rect width="420" height="300" fill="url(#p4-sky)" />
      <rect width="420" height="300" fill="url(#p4-grid)" />

      {/* Waterlogged ground with sunken section */}
      <path d="M 18 134 Q 145 134 210 144 Q 285 150 402 134 L 402 280 L 18 280 Z" fill="url(#p4-clay)" />
      <path d="M 18 134 Q 145 134 210 144 Q 285 150 402 134 L 402 280 L 18 280 Z" fill="url(#p4-dots)" />

      {/* Perched stagnant water in root zone */}
      <path d="M 18 154 L 402 154 L 402 232 L 18 232 Z" fill="url(#p4-water)" opacity="0.52" />
      <line x1="18" y1="154" x2="402" y2="154" stroke="#4E7C91" strokeWidth="2" strokeDasharray="6 4" />

      {/* Tilted / sunken paving stones */}
      <g>
        <rect x="46" y="128" width="44" height="12" rx="2" fill="url(#p4-conc)" stroke="#4A3D33" strokeWidth="1.2" transform="rotate(4 68 134)" />
        <rect x="94" y="134" width="44" height="12" rx="2" fill="url(#p4-conc)" stroke="#4A3D33" strokeWidth="1.2" transform="rotate(-7 116 140)" />
        <rect x="142" y="132" width="44" height="12" rx="2" fill="url(#p4-conc)" stroke="#4A3D33" strokeWidth="1.2" transform="rotate(6 164 138)" />
      </g>

      {/* Wilting garden tree on the right with submerged roots */}
      <g>
        {/* Roots submerged in waterlogged zone */}
        <path d="M 294 140 C 284 166, 262 178, 246 196" stroke="#6E4B35" strokeWidth="3" strokeLinecap="round" />
        <path d="M 294 140 C 296 172, 288 190, 278 210" stroke="#6E4B35" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 294 140 C 310 168, 326 178, 344 196" stroke="#6E4B35" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 294 140 C 304 165, 314 188, 318 208" stroke="#6E4B35" strokeWidth="2.2" strokeLinecap="round" />
        {/* Trunk */}
        <path d="M 290 142 L 292 78 L 298 78 L 300 142 Z" fill="#5A4232" />
        {/* Sparse yellowing canopy */}
        <circle cx="295" cy="64" r="30" fill="#C9A86A" opacity="0.72" stroke="#8C6B3B" strokeWidth="1.2" />
        <circle cx="274" cy="74" r="18" fill="#BFA064" opacity="0.68" stroke="#8C6B3B" strokeWidth="1.1" />
        <circle cx="316" cy="76" r="17" fill="#B5975E" opacity="0.65" stroke="#8C6B3B" strokeWidth="1.1" />
      </g>

      {/* Yellowed sparse grass tufts */}
      <g stroke="#A68B4B" strokeWidth="1.5" strokeLinecap="round">
        {[196, 214, 232, 250, 352, 370, 386].map((gx) => (
          <path key={gx} d={`M${gx} 142 l-3 -8 M${gx + 4} 142 l3 -6`} />
        ))}
      </g>

      {/* Subsidence indicator arrow */}
      <path d="M 116 98 L 116 124" stroke="#8C5332" strokeWidth="2" markerEnd="url(#p4-arr-t)" />

      {/* Technical badge */}
      <rect x="78" y="244" width="264" height="24" rx="4" fill="#FAF7F2" stroke="rgba(140,83,50,0.35)" />
      <text x="210" y="260" textAnchor="middle" fill="#6E3F24" fontSize="10" fontWeight="700" fontFamily="var(--font-mono), monospace">
        ЗАСТОЙ В КОРНЕВОЙ ЗОНЕ · ПРОСАДКА ПЛИТКИ
      </text>
    </svg>
  );
}

const scenes = [ScenePuddle, SceneFoundation, SceneBasement, SceneLawn];

export function ProblemExplorer() {
  const [active, setActive] = useState(0);
  const current = problems[active];
  const Scene = scenes[active];

  return (
    <div className="problems">
      <div className="problem-nav" role="tablist" aria-label="Симптомы участка">
        {problems.map((p, i) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === i}
            key={p.title}
            className={active === i ? "active" : ""}
            onClick={() => setActive(i)}
          >
            <span className="p-num">0{i + 1}</span>
            <span className="p-title">{p.title}</span>
            <span className="p-hint">{p.hint}</span>
          </button>
        ))}
      </div>
      <div className="problem-body" role="tabpanel">
        <div>
          <h3>{current.title}</h3>
          <p className="p-text">{current.text}</p>
          <div className="p-solution">
            <span>Инженерное решение</span>
            <strong>{current.solution}</strong>
          </div>
        </div>
        <div className="problem-figure">
          <Scene />
        </div>
      </div>
    </div>
  );
}
