import './Monogram.css';

interface MonogramProps {
  size?: number;
  className?: string;
}

/**
 * The site's signature element: a mandala-style medallion with the couple's
 * initials (V · M) interlaced at the centre, framed by a lotus-petal ring —
 * echoing the kalasha/lotus motifs printed on physical Telugu wedding cards.
 * Reused as the opening seal and as small section dividers throughout.
 */
export function Monogram({ size = 120, className }: MonogramProps) {
  return (
    <svg
      className={`monogram ${className ?? ''}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Monogram of Sandeep and Soumya"
    >
      <circle cx="100" cy="100" r="96" className="monogram__ring-outer" />
      <circle cx="100" cy="100" r="82" className="monogram__ring-inner" />

      {/* lotus petal ring */}
      <g className="monogram__petals">
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <path
              key={i}
              d="M100 22 C 106 38, 106 46, 100 58 C 94 46, 94 38, 100 22 Z"
              transform={`rotate(${angle} 100 100)`}
            />
          );
        })}
      </g>

      {/* interlaced initials */}
      <g className="monogram__initials" fontFamily="'Cormorant Garamond', serif">
        <text x="72" y="122" textAnchor="middle" className="monogram__letter">
          S
        </text>
        <text x="128" y="122" textAnchor="middle" className="monogram__letter">
          S
        </text>
        <path d="M96 96 Q100 108 104 96" className="monogram__flourish" />
      </g>

      <circle cx="100" cy="100" r="66" className="monogram__ring-thin" />
    </svg>
  );
}
