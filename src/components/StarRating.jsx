/**
 * Clickable 1–5 star picker (mockup M-7 "Tap to Rate").
 *
 * @param {Object} props
 * @param {number} props.value - Selected stars, 0 = none
 * @param {(stars: number) => void} props.onChange
 */
export default function StarRating({ value, onChange }) {
  return (
    <div className="star-rating" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
          className={star <= value ? 'star star-on' : 'star'}
          onClick={() => onChange(star)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
