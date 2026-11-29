/** Both faces stay decorative; the surrounding button/seat supplies the accessible name. */
export default function PlayingCard({ value, faceUp = true, className = '' }) {
  return (
    <span className={`poker-playing-card ${faceUp ? 'is-face-up' : ''} ${className}`} aria-hidden="true">
      <span className="poker-card-rotator">
        <span className="poker-card-front">
          <span className="poker-card-corner">{value}</span>
          <span className="poker-card-value">{value}</span>
          <span className="poker-card-corner is-bottom">{value}</span>
        </span>
        <span className="poker-card-back" />
      </span>
    </span>
  );
}
