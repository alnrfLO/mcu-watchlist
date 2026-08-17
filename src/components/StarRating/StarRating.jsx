import { useState } from "react";
import styles from "./StarRating.module.css";

const STAR_COUNT = 5;

function Star({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={filled ? styles.filled : styles.empty}
      aria-hidden="true"
    >
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}

export function StarRating({ value = 0, onChange, readOnly = false, size = "md" }) {
  const [hoverValue, setHoverValue] = useState(0);

  if (readOnly) {
    return (
      <div
        className={`${styles.stars} ${styles[size]}`}
        aria-label={`${value} sur 5 étoiles`}
      >
        {Array.from({ length: STAR_COUNT }, (_, i) => (
          <Star key={i} filled={i < value} />
        ))}
      </div>
    );
  }

  const displayValue = hoverValue || value;

  return (
    <div
      className={`${styles.stars} ${styles[size]} ${styles.interactive}`}
      onMouseLeave={() => setHoverValue(0)}
      role="radiogroup"
      aria-label="Votre note"
    >
      {Array.from({ length: STAR_COUNT }, (_, i) => {
        const starValue = i + 1;
        return (
          <button
            key={i}
            type="button"
            className={styles.starButton}
            role="radio"
            aria-checked={value === starValue}
            aria-label={`${starValue} étoile${starValue > 1 ? "s" : ""}`}
            onMouseEnter={() => setHoverValue(starValue)}
            onFocus={() => setHoverValue(starValue)}
            onBlur={() => setHoverValue(0)}
            onClick={() => onChange(value === starValue ? 0 : starValue)}
          >
            <Star filled={starValue <= displayValue} />
          </button>
        );
      })}
    </div>
  );
}
