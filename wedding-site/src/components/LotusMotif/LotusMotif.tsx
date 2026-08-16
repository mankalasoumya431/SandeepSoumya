interface LotusMotifProps {
  className?: string;
  flip?: boolean;
  size?: number;
}

/**
 * A small original lotus-and-stem line motif for section corners, in the
 * spirit of the floral corners on printed Telugu wedding cards. Drawn from
 * scratch (not traced from any reference) using the site's own palette.
 */
export function LotusMotif({ className, flip = false, size = 120 }: LotusMotifProps) {
  return (
    <svg
      className={`lotus-motif ${className ?? ''}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* stem */}
      <path
        d="M14 10 C 30 34, 40 58, 62 78"
        fill="none"
        stroke="var(--color-green)"
        strokeWidth="1.2"
        opacity="0.55"
      />
      {/* small leaves along the stem */}
      <path
        d="M28 26 C 22 20, 14 20, 10 24 C 16 28, 22 30, 28 26 Z"
        fill="var(--color-green)"
        opacity="0.35"
      />
      <path
        d="M46 52 C 40 45, 32 44, 27 48 C 33 53, 40 55, 46 52 Z"
        fill="var(--color-green)"
        opacity="0.3"
      />

      {/* lotus bloom */}
      <g transform="translate(62 78)">
        <path d="M0 0 C -14 -6 -16 -20 -3 -26 C -2 -14 -2 -6 0 0 Z" fill="var(--color-blush)" opacity="0.85" />
        <path d="M0 0 C 14 -6 16 -20 3 -26 C 2 -14 2 -6 0 0 Z" fill="var(--color-blush-deep)" opacity="0.8" />
        <path d="M0 0 C -8 -14 -6 -26 0 -32 C 6 -26 8 -14 0 0 Z" fill="var(--color-blush)" opacity="0.95" />
        <path d="M0 0 C -4 -10 -2 -18 0 -22 C 2 -18 4 -10 0 0 Z" fill="var(--color-gold-bright)" opacity="0.9" />
        <circle cx="0" cy="-2" r="2" fill="var(--color-gold)" />
      </g>
    </svg>
  );
}
