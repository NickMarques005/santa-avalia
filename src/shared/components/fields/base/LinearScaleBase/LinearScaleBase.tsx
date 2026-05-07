import React from "react";
import clsx from "clsx";
import styles from "./LinearScaleBase.module.scss";
import { ScaleFieldProps } from "@/shared/types/components/base-fields.types";

const LinearScaleBase: React.FC<ScaleFieldProps> = ({
  id,
  question,
  isRequired = false,
  disabled = false,
  value,
  onChange,
  error,
  scale,
}) => {
  const min = scale?.min ?? 1;
  const max = scale?.max ?? 5;
  const step = scale?.step ?? 1;
  const minLabel = scale?.minLabel;
  const maxLabel = scale?.maxLabel;

  const scaleValues: number[] = [];
  for (let i = min; i <= max; i += step) {
    scaleValues.push(i);
  }

  const handleChange = (val: number) => {
    onChange?.(val);
  };

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <div className={styles.scaleContainer}>
        {minLabel && <span className={styles.scaleLabel}>{minLabel}</span>}

        <div className={styles.scaleOptions}>
          {scaleValues.map((val) => (
            <div key={val} className={styles.scaleItem}>
              <input
                type="radio"
                id={`${id}-${val}`}
                name={id}
                value={val}
                checked={value === val}
                onChange={() => handleChange(val)}
                disabled={disabled}
                className={styles.radio}
                aria-label={`Valor ${val}`}
              />
              <label htmlFor={`${id}-${val}`} className={styles.scaleValue}>
                {val}
              </label>
            </div>
          ))}
        </div>

        {maxLabel && <span className={styles.scaleLabel}>{maxLabel}</span>}
      </div>

      {error ? <div className={styles.feedback}>{error}</div> : null}
    </div>
  );
};

export default LinearScaleBase;
