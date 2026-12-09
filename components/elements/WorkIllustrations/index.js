// Hand-built SVG illustrations for the "How I Work" cards.
// Style: thick black outlines, hard offset shadows, brand colors.
const C = {
  navy: "#032A3B",
  gold: "#E4C580",
  cream: "#F4E4C1",
  beige: "#E5CDA7",
  red: "#B81D24",
  black: "#000000",
};

const stroke = { stroke: C.black, strokeWidth: 4, strokeLinejoin: "round" };

export function CodeIllustration() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Code editor" className="h-full w-full">
      {/* window shadow + body */}
      <rect x="28" y="38" width="150" height="120" rx="14" fill={C.black} />
      <rect x="20" y="30" width="150" height="120" rx="14" fill={C.navy} {...stroke} />
      {/* title bar */}
      <path d="M22 54 V44 a12 12 0 0 1 12 -12 H156 a12 12 0 0 1 12 12 V54 Z" fill={C.gold} />
      <line x1="20" y1="54" x2="170" y2="54" {...stroke} />
      <circle cx="36" cy="43" r="4.5" fill={C.red} stroke={C.black} strokeWidth="2" />
      <circle cx="49" cy="43" r="4.5" fill={C.cream} stroke={C.black} strokeWidth="2" />
      <circle cx="62" cy="43" r="4.5" fill={C.beige} stroke={C.black} strokeWidth="2" />
      {/* code lines */}
      <rect x="34" y="68" width="28" height="7" rx="3.5" fill={C.gold} />
      <rect x="68" y="68" width="52" height="7" rx="3.5" fill={C.cream} />
      <rect x="46" y="84" width="38" height="7" rx="3.5" fill={C.red} />
      <rect x="90" y="84" width="32" height="7" rx="3.5" fill={C.beige} />
      <rect x="46" y="100" width="62" height="7" rx="3.5" fill={C.cream} />
      <rect x="34" y="116" width="24" height="7" rx="3.5" fill={C.gold} />
      <rect x="64" y="116" width="36" height="7" rx="3.5" fill={C.beige} />
      <rect x="106" y="113" width="4" height="13" rx="1" fill={C.cream} className="animate-blink" />
      {/* floating </> badge */}
      <g className="animate-float">
        <circle cx="164" cy="148" r="26" fill={C.black} />
        <circle cx="158" cy="142" r="26" fill={C.red} {...stroke} />
        <text
          x="158"
          y="149"
          textAnchor="middle"
          fontFamily="Nunito, sans-serif"
          fontWeight="900"
          fontSize="20"
          fill={C.cream}
        >
          &lt;/&gt;
        </text>
      </g>
    </svg>
  );
}

export function LearningIllustration() {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Light bulb and gear" className="h-full w-full">
      {/* spinning gear behind the bulb */}
      <g className="animate-spin-slow" style={{ transformOrigin: "146px 66px" }}>
        {teeth.map((angle) => (
          <rect
            key={angle}
            x="139"
            y="28"
            width="14"
            height="18"
            rx="3"
            fill={C.navy}
            {...stroke}
            transform={`rotate(${angle} 146 66)`}
          />
        ))}
        <circle cx="146" cy="66" r="26" fill={C.navy} {...stroke} />
        <circle cx="146" cy="66" r="9" fill={C.gold} {...stroke} />
      </g>
      {/* glow rays */}
      <g className="animate-pulse" stroke={C.black} strokeWidth="5" strokeLinecap="round">
        <line x1="36" y1="38" x2="46" y2="48" />
        <line x1="88" y1="16" x2="88" y2="28" />
        <line x1="24" y1="86" x2="37" y2="86" />
      </g>
      {/* bulb shadow + bulb */}
      <path
        d="M68 120 Q56 106 56 92 A42 42 0 1 1 140 92 Q140 106 128 120 L124 136 H72 Z"
        fill={C.black}
      />
      <path
        d="M62 114 Q50 100 50 86 A42 42 0 1 1 134 86 Q134 100 122 114 L118 130 H66 Z"
        fill={C.gold}
        {...stroke}
      />
      <path d="M68 70 Q72 56 86 52" fill="none" stroke={C.cream} strokeWidth="6" strokeLinecap="round" />
      <path
        d="M76 112 L84 92 L92 106 L100 92 L108 112"
        fill="none"
        stroke={C.red}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* base */}
      <rect x="66" y="130" width="52" height="12" rx="4" fill={C.navy} {...stroke} />
      <rect x="70" y="142" width="44" height="11" rx="4" fill={C.navy} {...stroke} />
      <rect x="82" y="153" width="20" height="10" rx="5" fill={C.black} />
    </svg>
  );
}

export function BugIllustration() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Bug under a magnifying glass" className="h-full w-full">
      {/* wiggling bug */}
      <g className="animate-wave" style={{ transformOrigin: "84px 108px" }}>
        <g stroke={C.black} strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M58 94 L36 84" />
          <path d="M56 110 L32 110" />
          <path d="M60 126 L40 138" />
          <path d="M110 94 L132 84" />
          <path d="M112 110 L136 110" />
          <path d="M108 126 L128 138" />
          <path d="M78 58 Q72 42 60 40" />
          <path d="M90 58 Q96 42 108 40" />
        </g>
        <ellipse cx="90" cy="112" rx="30" ry="36" fill={C.black} />
        <ellipse cx="84" cy="108" rx="30" ry="36" fill={C.red} {...stroke} />
        <circle cx="84" cy="68" r="14" fill={C.navy} {...stroke} />
        <line x1="84" y1="76" x2="84" y2="144" {...stroke} />
        <circle cx="70" cy="98" r="6" fill={C.navy} />
        <circle cx="98" cy="98" r="6" fill={C.navy} />
        <circle cx="72" cy="122" r="5" fill={C.navy} />
        <circle cx="96" cy="122" r="5" fill={C.navy} />
      </g>
      {/* "hit" marks */}
      <g className="animate-pulse" stroke={C.black} strokeWidth="5" strokeLinecap="round">
        <line x1="150" y1="30" x2="142" y2="44" />
        <line x1="168" y1="44" x2="154" y2="52" />
        <line x1="172" y1="66" x2="158" y2="66" />
      </g>
      {/* floating magnifier */}
      <g className="animate-float" style={{ animationDelay: "-2s" }}>
        <line x1="148" y1="128" x2="178" y2="160" stroke={C.black} strokeWidth="18" strokeLinecap="round" />
        <line x1="148" y1="128" x2="178" y2="160" stroke={C.gold} strokeWidth="9" strokeLinecap="round" />
        <circle cx="124" cy="104" r="34" fill={C.cream} fillOpacity="0.45" stroke={C.black} strokeWidth="7" />
        <circle cx="124" cy="104" r="26" fill="none" stroke={C.gold} strokeWidth="4" />
        <path d="M106 94 Q110 84 120 82" fill="none" stroke={C.cream} strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
