export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="brand-svg"
    >
      <defs>
        <linearGradient id="pd-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38281E" />
          <stop offset="100%" stopColor="#1E1611" />
        </linearGradient>
        <linearGradient id="pd-accent" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E3A574" />
          <stop offset="55%" stopColor="#C47D4D" />
          <stop offset="100%" stopColor="#945632" />
        </linearGradient>
        <linearGradient id="pd-water" x1="8" y1="26" x2="32" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#96C2D4" />
          <stop offset="100%" stopColor="#5D8EA3" />
        </linearGradient>
      </defs>

      {/* Architectural tile badge */}
      <rect x="1.5" y="1.5" width="37" height="37" rx="8.5" fill="url(#pd-bg)" stroke="url(#pd-accent)" strokeWidth="1.5" />
      {/* Subtle inner engineering hairline */}
      <rect x="4.5" y="4.5" width="31" height="31" rx="6" stroke="rgba(230,216,195,0.12)" strokeWidth="0.8" />

      {/* Protected house / roof silhouette */}
      <path
        d="M 10.5 18.2 L 20 10.5 L 29.5 18.2"
        stroke="#FAF7F2"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Foundation base line */}
      <path
        d="M 13.5 17.5 V 22.8 H 26.5 V 17.5"
        stroke="url(#pd-accent)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Engineered drainage slope & water flow channel beneath foundation */}
      <path
        d="M 9.5 26.6 C 14.5 26.6, 17 28.6, 22 28.6 C 25.5 28.6, 28 27.6, 30.8 29.2"
        stroke="url(#pd-water)"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Perforation / gravel bed dots */}
      <circle cx="13.5" cy="32.2" r="1.15" fill="#C98A5B" opacity="0.9" />
      <circle cx="18.2" cy="32.6" r="1.15" fill="#C98A5B" opacity="0.9" />
      <circle cx="22.9" cy="33" r="1.15" fill="#C98A5B" opacity="0.9" />
      <circle cx="27.6" cy="33.4" r="1.15" fill="#C98A5B" opacity="0.9" />
    </svg>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand-lockup">
      <BrandMark size={compact ? 30 : 34} />
      <span className="brand-wordmark">
        <span className="brand-name">
          ПРОДРЕНАЖ<em>.РФ</em>
        </span>
        {!compact && <span className="brand-sub">ИНЖЕНЕРНЫЙ ДРЕНАЖ</span>}
      </span>
    </span>
  );
}
