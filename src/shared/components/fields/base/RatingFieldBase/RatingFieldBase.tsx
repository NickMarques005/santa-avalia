import React, { useState } from "react";
import clsx from "clsx";
import styles from "./RatingFieldBase.module.scss";
import { ScaleFieldProps } from "@/shared/types/components/base-fields.types";

const RatingFieldBase: React.FC<ScaleFieldProps> = ({
  id,
  question,
  isRequired = false,
  disabled = false,
  value,
  onChange,
  error,
  scale,
}) => {
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const maxStars = (scale?.max ?? 5) as number;
  const current = value ?? 0;

  const handleClick = (rating: number) => {
    if (disabled) return;
    onChange?.(rating);
  };

  const handleMouseEnter = (rating: number) => {
    if (disabled) return;
    setHoveredStar(rating);
  };

  const handleMouseLeave = () => setHoveredStar(null);

  const renderStar = (index: number) => {
    const filled = hoveredStar !== null ? index <= hoveredStar : index <= current;
    return (
      <button
        key={index}
        type="button"
        className={clsx(styles.star, filled && styles.starFilled, disabled && styles.starDisabled)}
        onClick={() => handleClick(index)}
        onMouseEnter={() => handleMouseEnter(index)}
        onMouseLeave={handleMouseLeave}
        disabled={disabled}
        aria-label={`${index} ${index === 1 ? "estrela" : "estrelas"}`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.2">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </button>
    );
  };

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <div className={styles.starsContainer} role="radiogroup" aria-labelledby={id}>
        {Array.from({ length: maxStars }, (_, i) => i + 1).map(renderStar)}
      </div>

      {current ? <div className={styles.ratingValue}>{current} de {maxStars}</div> : null}

      {error ? <div className={styles.feedback}>{error}</div> : null}
    </div>
  );
};

export default RatingFieldBase;
