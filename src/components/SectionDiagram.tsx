"use client";
import { useState } from "react";

type LayerId = "otmostka" | "soil" | "fabric" | "gravel" | "pipe" | "well";

const layers: { id: LayerId; num: string; title: string; text: string; pin: [number, number] }[] = [
  {
    id: "otmostka",
    num: "01",
    title: "Отмостка и планировка",
    text: "Отводит дождевую воду от цоколя и задаёт первичный уклон от фундамента.",
    pin: [232, 198],
  },
  {
    id: "soil",
    num: "02",
    title: "Грунт обратной засыпки",
    text: "Водопроницаемый слой и газон над траншеей — после монтажа участок выглядит аккуратно.",
    pin: [462, 266],
  },
  {
    id: "fabric",
    num: "03",
    title: "Геотекстиль с нахлёстом",
    text: "Нетканое полотно 150–200 г/м² оборачивает щебень и защищает систему от заиливания глиной.",
    pin: [324, 344],
  },
  {
    id: "gravel",
    num: "04",
    title: "Щебень фр. 20–40",
    text: "Мытая гранитная или известняковая обойма — фильтрует и равномерно подводит воду к трубе.",
    pin: [548, 396],
  },
  {
    id: "pipe",
    num: "05",
    title: "Перфорированная труба Ø110",
    text: "Гофрированная труба SN8 собирает воду по всей трассе и отводит её с уклоном 0,005–0,01.",
    pin: [438, 394],
  },
  {
    id: "well",
    num: "06",
    title: "Смотровой колодец и выпуск",
    text: "Точка контроля, промывки и сбора воды перед сбросом в канаву или ливневую сеть.",
    pin: [754, 290],
  },
];

const perforations: [number, number][] = [
  [438, 366],
  [456, 372],
  [466, 386],
  [464, 405],
  [420, 372],
  [410, 386],
  [412, 405],
];

export function CutawayDiagram() {
  const [active, setActive] = useState<LayerId>("pipe");
  const cls = (id: LayerId) =>
    `x-layer ${active === id ? "x-active" : "x-dim"}`;

  return (
    <div className="cutaway">
      <div className="cutaway-figure">
        <svg viewBox="0 0 960 560" fill="none" role="img" aria-label="Инженерный разрез дренажной системы">
          <defs>
            {/* Sky & parchment background */}
            <linearGradient id="cd-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FAF7F2" />
              <stop offset="100%" stopColor="#F2E9DC" />
            </linearGradient>

            {/* Subtle architectural grid */}
            <pattern id="cd-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(140,83,50,0.065)" strokeWidth="1" />
            </pattern>

            {/* House facade & concrete gradients */}
            <linearGradient id="cd-facade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EDE4D6" />
              <stop offset="100%" stopColor="#E1D5C3" />
            </linearGradient>
            <linearGradient id="cd-concrete" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D6CEC2" />
              <stop offset="60%" stopColor="#C8BFB1" />
              <stop offset="100%" stopColor="#B9AF9F" />
            </linearGradient>
            <linearGradient id="cd-concrete-well" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#DED6CA" />
              <stop offset="50%" stopColor="#CFC6B8" />
              <stop offset="100%" stopColor="#BDB3A3" />
            </linearGradient>

            {/* Soil stratigraphy */}
            <linearGradient id="cd-topsoil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8E7963" />
              <stop offset="100%" stopColor="#A68F76" />
            </linearGradient>
            <linearGradient id="cd-clay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C9B398" />
              <stop offset="55%" stopColor="#BA9F81" />
              <stop offset="100%" stopColor="#A98B6B" />
            </linearGradient>
            <linearGradient id="cd-backfill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DFCEB7" />
              <stop offset="100%" stopColor="#CFB99C" />
            </linearGradient>

            {/* Water gradients (natural muted slate-blue) */}
            <linearGradient id="cd-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8EB8C9" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#5C899D" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="cd-pipe-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C4D31" />
              <stop offset="100%" stopColor="#4F2E1B" />
            </linearGradient>

            {/* Realistic faceted crushed gravel 20-40mm pattern */}
            <pattern id="cd-gravel" width="44" height="36" patternUnits="userSpaceOnUse">
              <rect width="44" height="36" fill="#C6BDB0" />
              <polygon points="3,8 12,4 18,10 14,17 5,15" fill="#DFD8CD" stroke="#9F9587" strokeWidth="0.8" />
              <polygon points="20,5 31,3 35,11 26,15 19,11" fill="#B2A89B" stroke="#8C8275" strokeWidth="0.8" />
              <polygon points="36,4 43,7 42,16 34,15" fill="#D4CCC0" stroke="#9A9082" strokeWidth="0.8" />
              <polygon points="2,21 11,18 16,25 10,33 3,30" fill="#B7ADA0" stroke="#8C8275" strokeWidth="0.8" />
              <polygon points="17,18 28,16 32,24 24,31 16,26" fill="#E4DDD2" stroke="#A3998B" strokeWidth="0.8" />
              <polygon points="31,20 42,18 43,29 35,33 29,28" fill="#A99E90" stroke="#857B6E" strokeWidth="0.8" />
              <polygon points="14,30 22,29 25,35 12,35" fill="#D6CEC2" stroke="#998F82" strokeWidth="0.7" />
            </pattern>

            {/* Soil grain speckles */}
            <pattern id="cd-soil-dots" width="28" height="24" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="7" r="1.1" fill="#7D644B" opacity="0.28" />
              <circle cx="17" cy="4" r="0.8" fill="#5D4732" opacity="0.22" />
              <circle cx="23" cy="14" r="1.3" fill="#7D644B" opacity="0.24" />
              <circle cx="10" cy="19" r="0.9" fill="#5D4732" opacity="0.25" />
              <circle cx="2" cy="15" r="0.7" fill="#FAF7F2" opacity="0.2" />
            </pattern>

            {/* Concrete aggregate texture */}
            <pattern id="cd-conc-tex" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="6" r="0.9" fill="#6F665A" opacity="0.22" />
              <circle cx="14" cy="3" r="0.7" fill="#FAF7F2" opacity="0.3" />
              <circle cx="19" cy="13" r="1.1" fill="#6F665A" opacity="0.2" />
              <circle cx="8" cy="18" r="0.8" fill="#6F665A" opacity="0.22" />
              <circle cx="21" cy="21" r="0.7" fill="#FAF7F2" opacity="0.25" />
            </pattern>

            {/* Soft drop shadow for active layer / callouts */}
            <filter id="cd-shadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#231A14" floodOpacity="0.18" />
            </filter>

            <marker id="cd-arrow-water" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#4E7C91" />
            </marker>
            <marker id="cd-arrow-brown" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C5332" />
            </marker>
          </defs>

          {/* Canvas */}
          <rect x="0" y="0" width="960" height="560" fill="url(#cd-sky)" />
          <rect x="0" y="0" width="960" height="560" fill="url(#cd-grid)" />

          {/* Header technical stamp */}
          <text x="36" y="38" className="x-lbl" fill="#6C5F54">УЗЕЛ Д-01 · ПРИСТЕННЫЙ ДРЕНАЖ В ЩЕБЁНОЧНОЙ ОБОЙМЕ</text>
          <line x1="36" y1="48" x2="430" y2="48" stroke="rgba(35,26,20,0.14)" strokeWidth="1" />

          {/* Native soil mass (below ground) */}
          <path d="M 32 198 L 928 198 L 928 524 L 32 524 Z" fill="url(#cd-clay)" />
          <path d="M 32 198 L 928 198 L 928 524 L 32 524 Z" fill="url(#cd-soil-dots)" />

          {/* Topsoil organic band */}
          <rect x="278" y="198" width="650" height="22" fill="url(#cd-topsoil)" opacity="0.65" />
          <rect x="32" y="198" width="54" height="22" fill="url(#cd-topsoil)" opacity="0.65" />

          {/* Grass turf strip */}
          <g stroke="#6A8256" strokeWidth="1.5" strokeLinecap="round">
            {Array.from({ length: 42 }, (_, i) => {
              const x = 286 + i * 10.2;
              if (x > 690 && x < 818) return null;
              return (
                <path key={i} d={`M${x} 198 l${i % 2 === 0 ? -2.5 : 2} -9 M${x + 4} 198 l1.5 -6`} />
              );
            })}
            {Array.from({ length: 9 }, (_, i) => {
              const x = 824 + i * 11;
              return <path key={`r-${i}`} d={`M${x} 198 l-2 -8 M${x + 4} 198 l2 -6`} />;
            })}
          </g>

          {/* House & foundation (left) */}
          <g>
            {/* Roof eaves overhang */}
            <path d="M 32 62 L 222 62 L 210 78 L 32 78 Z" fill="#3D2E24" />
            <path d="M 210 78 L 222 62 L 226 62 L 226 82 L 210 82 Z" fill="#231A14" />
            {/* Gutter pipe */}
            <rect x="196" y="82" width="7" height="104" rx="2" fill="#5A4638" />
            <path d="M 196 184 Q 196 192 206 192 L 214 192" stroke="#5A4638" strokeWidth="6" strokeLinecap="round" fill="none" />

            {/* Exterior plastered wall */}
            <rect x="86" y="78" width="106" height="120" fill="url(#cd-facade)" stroke="#5A4A3E" strokeWidth="1.3" />
            {/* Architectural window detail */}
            <rect x="114" y="100" width="50" height="58" rx="2" fill="#E6EEF0" stroke="#5A4A3E" strokeWidth="1.4" />
            <line x1="139" y1="100" x2="139" y2="158" stroke="#5A4A3E" strokeWidth="1.2" />
            <line x1="114" y1="122" x2="164" y2="122" stroke="#5A4A3E" strokeWidth="1.2" />
            <rect x="110" y="158" width="58" height="5" fill="#B7AA9A" stroke="#5A4A3E" strokeWidth="0.9" />

            {/* Dark plinth (цоколь) */}
            <rect x="84" y="176" width="110" height="22" fill="#7D6B5D" stroke="#3D2E24" strokeWidth="1.2" />

            {/* Concrete foundation wall + footing */}
            <rect x="88" y="198" width="102" height="162" fill="url(#cd-concrete)" stroke="#4A3D33" strokeWidth="1.4" />
            <rect x="88" y="198" width="102" height="162" fill="url(#cd-conc-tex)" />
            {/* Foundation footing */}
            <rect x="66" y="360" width="144" height="34" rx="2" fill="url(#cd-concrete)" stroke="#4A3D33" strokeWidth="1.5" />
            <rect x="66" y="360" width="144" height="34" fill="url(#cd-conc-tex)" />
            {/* Rebar cross-section dots */}
            {[84, 108, 138, 168, 192].map((rx) => (
              <circle key={rx} cx={rx} cy="384" r="2.6" fill="#4A3D33" />
            ))}
            {/* Waterproofing membrane (битумная + профилированная мембрана) */}
            <rect x="188" y="198" width="6" height="162" fill="#6E3F24" />
            <line x1="195" y1="198" x2="195" y2="360" stroke="#C98A5B" strokeWidth="1.6" strokeDasharray="4 3" />
          </g>

          {/* 01: Отмостка (sloped blind area) */}
          <g className={cls("otmostka")} onClick={() => setActive("otmostka")} style={{ cursor: "pointer" }}>
            {/* Sand/gravel base under blind area */}
            <path d="M 194 210 L 282 222 L 282 232 L 194 220 Z" fill="#C7B69E" stroke="#7A6A58" strokeWidth="0.8" />
            {/* Concrete slab */}
            <path d="M 194 196 L 284 209 L 284 221 L 194 209 Z" fill="url(#cd-concrete)" stroke="#4A3D33" strokeWidth="1.3" />
            <path d="M 194 196 L 284 209 L 284 221 L 194 209 Z" fill="url(#cd-conc-tex)" />
          </g>

          {/* Excavated trench side walls */}
          <path d="M 294 198 L 294 426 M 644 198 L 644 456" stroke="#5A483A" strokeWidth="1.4" strokeDasharray="5 3" opacity="0.65" />

          {/* 02: Backfill soil in trench */}
          <g className={cls("soil")} onClick={() => setActive("soil")} style={{ cursor: "pointer" }}>
            <path d="M 294 198 L 644 198 L 644 358 L 294 328 Z" fill="url(#cd-backfill)" />
            <path d="M 294 198 L 644 198 L 644 358 L 294 328 Z" fill="url(#cd-soil-dots)" />
            <line x1="294" y1="198" x2="644" y2="198" stroke="#5A483A" strokeWidth="1.4" />
          </g>

          {/* 04: Gravel bed fr. 20-40 */}
          <g className={cls("gravel")} onClick={() => setActive("gravel")} style={{ cursor: "pointer" }}>
            <path d="M 298 332 L 640 361 L 640 452 L 298 423 Z" fill="url(#cd-gravel)" />
          </g>

          {/* 03: Geotextile envelope wrapping gravel with top overlap */}
          <g className={cls("fabric")} onClick={() => setActive("fabric")} style={{ cursor: "pointer" }}>
            {/* Thick cream nonwoven wrap outline */}
            <path
              d="M 296 330 L 642 360 L 642 454 L 296 424 Z"
              fill="none"
              stroke="#FAF7F2"
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
            <path
              d="M 296 330 L 642 360 L 642 454 L 296 424 Z"
              fill="none"
              stroke="#8C5332"
              strokeWidth="1.8"
              strokeDasharray="6 4"
              strokeLinejoin="round"
            />
            {/* Top overlap flap (нахлёст геотекстиля) */}
            <path d="M 380 337 L 540 351" stroke="#FAF7F2" strokeWidth="4" strokeLinecap="round" />
            <path d="M 380 337 L 540 351" stroke="#6E3F24" strokeWidth="1.4" strokeDasharray="3 3" />
          </g>

          {/* 05: Perforated corrugated pipe Ø110 */}
          <g className={cls("pipe")} onClick={() => setActive("pipe")} style={{ cursor: "pointer" }}>
            {/* Pipe shadow in gravel */}
            <circle cx="438" cy="398" r="32" fill="#231A14" opacity="0.16" />
            {/* Outer corrugated dark brown wall */}
            <circle cx="438" cy="394" r="30" fill="url(#cd-pipe-body)" stroke="#3D2212" strokeWidth="2" />
            {/* Inner pipe bore */}
            <circle cx="438" cy="394" r="21" fill="#F5EFE6" stroke="#8C5332" strokeWidth="1.6" />
            {/* Perforation slots */}
            {perforations.map(([px, py], i) => (
              <circle key={i} cx={px} cy={py} r="2.7" fill="#FAF7F2" stroke="#3D2212" strokeWidth="0.7" />
            ))}
            {/* Water flow inside lower section of pipe */}
            <path d="M 419 401 A 20 20 0 0 0 457 401 Z" fill="url(#cd-water)" />
            <line x1="419" y1="401" x2="457" y2="401" stroke="#4E7C91" strokeWidth="2" />
            <line x1="426" y1="405" x2="444" y2="405" stroke="#D5EAF2" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
          </g>

          {/* Animated rainwater / groundwater flow paths */}
          <g>
            {/* Surface infiltration */}
            <path d="M 358 144 L 358 182" stroke="#4E7C91" strokeWidth="2" markerEnd="url(#cd-arrow-water)" />
            <path d="M 392 144 L 392 182" stroke="#4E7C91" strokeWidth="2" markerEnd="url(#cd-arrow-water)" />
            {/* Percolation down into trench */}
            <path d="M 404 206 C 406 270, 412 318, 424 358" className="x-flow-water" markerEnd="url(#cd-arrow-water)" />
            {/* Pipe slope flow to inspection well */}
            <path d="M 468 397 C 550 403, 622 414, 704 422" className="x-flow-water" markerEnd="url(#cd-arrow-water)" />
          </g>

          {/* 06: Precast concrete inspection well & outlet */}
          <g className={cls("well")} onClick={() => setActive("well")} style={{ cursor: "pointer" }}>
            {/* Base slab */}
            <rect x="698" y="486" width="112" height="14" rx="2" fill="url(#cd-concrete-well)" stroke="#4A3D33" strokeWidth="1.3" />
            {/* Well outer shaft */}
            <rect x="708" y="198" width="92" height="288" fill="url(#cd-concrete-well)" stroke="#4A3D33" strokeWidth="1.5" />
            <rect x="708" y="198" width="92" height="288" fill="url(#cd-conc-tex)" />
            {/* Well hollow interior */}
            <rect x="720" y="206" width="68" height="274" fill="#F5EFE6" stroke="#7A6D60" strokeWidth="1" />
            {/* Concrete ring joints */}
            {[268, 338, 408].map((ry) => (
              <g key={ry}>
                <line x1="708" y1={ry} x2="720" y2={ry} stroke="#4A3D33" strokeWidth="1.2" />
                <line x1="788" y1={ry} x2="800" y2={ry} stroke="#4A3D33" strokeWidth="1.2" />
                <line x1="720" y1={ry} x2="788" y2={ry} stroke="rgba(35,26,20,0.14)" strokeWidth="1" />
              </g>
            ))}
            {/* Water sump inside well */}
            <rect x="721" y="388" width="66" height="91" fill="url(#cd-water)" />
            <line x1="721" y1="388" x2="787" y2="388" stroke="#4E7C91" strokeWidth="2" strokeDasharray="6 4" />
            <line x1="732" y1="398" x2="764" y2="398" stroke="#D5EAF2" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
            {/* Inlet pipe flange */}
            <rect x="703" y="412" width="18" height="20" rx="2" fill="#6E3F24" stroke="#3D2212" strokeWidth="1.2" />
            <circle cx="712" cy="422" r="6" fill="#F5EFE6" stroke="#4E7C91" strokeWidth="1.5" />
            {/* Outlet discharge pipe */}
            <rect x="790" y="362" width="112" height="18" fill="url(#cd-pipe-body)" stroke="#3D2212" strokeWidth="1.2" />
            <path d="M 812 371 L 916 371" stroke="#FAF7F2" strokeWidth="1.8" strokeDasharray="6 5" markerEnd="url(#cd-arrow-brown)" />
            {/* Top hatch lid */}
            <rect x="698" y="186" width="112" height="13" rx="3" fill="#6E5D4F" stroke="#3D2E24" strokeWidth="1.4" />
            <rect x="724" y="182" width="60" height="5" rx="2" fill="#4A3D33" />
          </g>

          {/* Dimension annotations (depth & slope) */}
          <g stroke="rgba(35,26,20,0.45)" strokeWidth="1">
            {/* Depth 1,2–1,8 m */}
            <line x1="252" y1="210" x2="252" y2="424" />
            <line x1="246" y1="210" x2="258" y2="210" />
            <line x1="246" y1="424" x2="258" y2="424" />
            {/* Slope 0,005 */}
            <line x1="298" y1="446" x2="640" y2="475" />
            <line x1="298" y1="439" x2="298" y2="453" />
            <line x1="640" y1="468" x2="640" y2="482" />
          </g>
          <text x="242" y="324" className="x-lbl" textAnchor="middle" transform="rotate(-90 242 324)">1,2–1,8 М</text>
          <g>
            <rect x="404" y="476" width="128" height="22" rx="4" fill="#FAF7F2" stroke="rgba(35,26,20,0.18)" />
            <text x="468" y="491" className="x-lbl" textAnchor="middle">УКЛОН 0,005–0,01</text>
          </g>
          <g>
            <rect x="814" y="330" width="98" height="22" rx="4" fill="#FAF7F2" stroke="rgba(140,83,50,0.35)" />
            <text x="863" y="345" className="x-lbl x-lbl-cyan" textAnchor="middle">СБРОС →</text>
          </g>

          {/* Interactive numbered callout pins (01–06) */}
          {layers.map((layer) => {
            const [cx, cy] = layer.pin;
            const isAct = active === layer.id;
            return (
              <g
                key={layer.id}
                onClick={() => setActive(layer.id)}
                style={{ cursor: "pointer" }}
                filter="url(#cd-shadow)"
              >
                {isAct && (
                  <circle cx={cx} cy={cy} r="22" fill="rgba(140,83,50,0.22)" />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r="15"
                  fill={isAct ? "#8C5332" : "#231A14"}
                  stroke="#FAF7F2"
                  strokeWidth="2.2"
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fill="#FAF7F2"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono), monospace"
                >
                  {layer.num}
                </text>
              </g>
            );
          })}

          {/* Bottom-right scale stamp */}
          <text x="926" y="544" className="x-lbl" textAnchor="end">ПРОДРЕНАЖ.РФ · М 1:20</text>
        </svg>
      </div>

      <div className="cutaway-legend">
        {layers.map((layer) => (
          <button
            type="button"
            key={layer.id}
            className={active === layer.id ? "active" : ""}
            onClick={() => setActive(layer.id)}
          >
            <span>{layer.num}</span>
            <strong>{layer.title}</strong>
            <p>{active === layer.id ? layer.text : ""}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
