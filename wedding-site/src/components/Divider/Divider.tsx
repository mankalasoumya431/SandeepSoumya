import './Divider.css';

/**
 * A slim kalasha/diya-inspired line motif used to close one section and
 * open the next, echoing the printed dividers on physical invitation cards.
 */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span className="divider__line" />
      <svg width="26" height="26" viewBox="0 0 26 26" className="divider__glyph">
        <path d="M13 2 L13 12" className="divider__stroke" />
        <path
          d="M6 12 C6 18 9 22 13 24 C17 22 20 18 20 12 C20 8 17 6 13 6 C9 6 6 8 6 12 Z"
          className="divider__stroke"
        />
        <circle cx="13" cy="12" r="1.6" className="divider__dot" />
      </svg>
      <span className="divider__line" />
    </div>
  );
}
