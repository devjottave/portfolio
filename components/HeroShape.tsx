export function HeroShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 700 640" className={className} aria-hidden="true">
      <defs>
        <mask id="fita">
          <path d="M610 100 Q560 70 505 105 L205 290 Q135 335 215 372 L640 545 Q740 580 720 480 L650 160 Q640 118 610 100 Z" fill="none" stroke="#fff" strokeWidth="128" strokeLinejoin="round" />
        </mask>
        <linearGradient id="fita-cor" x1="0" y1=".55" x2="1" y2=".35">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".5" />
          <stop offset=".5" stopColor="var(--accent)" stopOpacity=".3" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity=".07" />
        </linearGradient>
        <radialGradient id="fita-luz">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".72" />
          <stop offset=".35" stopColor="var(--accent)" stopOpacity=".46" />
          <stop offset=".7" stopColor="var(--accent)" stopOpacity=".13" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fita-saida" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".55" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity=".25" />
        </linearGradient>
        <mask id="fita-fim"><rect width="700" height="640" fill="url(#fita-saida)" /></mask>
      </defs>
      <g mask="url(#fita-fim)">
        <g mask="url(#fita)">
          <rect width="700" height="640" fill="url(#fita-cor)" />
          <ellipse cx="345" cy="205" rx="230" ry="125" transform="rotate(-58 345 205)" fill="url(#fita-luz)" />
        </g>
      </g>
    </svg>
  );
}
