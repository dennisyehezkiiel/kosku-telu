// Styled SVG placeholder: no external images, never renders broken.
export default function KosIllustration({
  hue,
  className = "",
}: {
  hue: [string, string];
  className?: string;
}) {
  const id = `g-${hue[0].slice(1)}`;
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={hue[0]} />
          <stop offset="1" stopColor={hue[1]} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${id})`} />
      <circle cx="262" cy="46" r="26" fill="#fffdf7" fillOpacity="0.6" />
      <path
        d="M0 150 Q80 120 160 150 T320 150 V200 H0Z"
        fill="#ffffff"
        fillOpacity="0.25"
      />
      {/* house */}
      <g transform="translate(96 62)">
        <path d="M64 6 L124 56 H4 Z" fill="#fffdf7" />
        <rect x="16" y="56" width="96" height="70" rx="6" fill="#fffdf7" />
        <rect x="46" y="84" width="36" height="42" rx="6" fill={hue[0]} />
        <rect x="24" y="72" width="16" height="16" rx="3" fill={hue[1]} />
        <rect x="88" y="72" width="16" height="16" rx="3" fill={hue[1]} />
      </g>
    </svg>
  );
}
