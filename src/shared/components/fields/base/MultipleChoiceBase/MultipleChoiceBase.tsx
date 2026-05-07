
import React from "react";
import clsx from "clsx";
import styles from "./MultipleChoiceBase.module.scss";
import { OptionsFieldProps } from "@/shared/types/components/base-fields.types";

const MultipleChoiceBase: React.FC<OptionsFieldProps> = ({
  id,
  question,
  isRequired = false,
  disabled = false,
  value,
  onChange,
  error,
  options = [],
}) => {
  const handleChange = (optionId: string) => onChange?.(optionId);

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <div className={styles.optionsContainer} role="radiogroup" aria-labelledby={id}>
        {options.map((option) => (
          <div key={option.id} className={styles.optionItem}>
            <input
              type="radio"
              id={`${id}-${option.id}`}
              name={id}
              value={option.id}
              checked={value === option.id}
              onChange={() => handleChange(option.id)}
              disabled={disabled}
              className={styles.radio}
              aria-checked={value === option.id}
            />
            <label htmlFor={`${id}-${option.id}`} className={styles.optionLabel}>
              {option.imageUrl && (
                <img src={option.imageUrl} alt={option.label} className={styles.optionImage} />
              )}
              <span>{option.label}</span>
            </label>
          </div>
        ))}
      </div>

      {error ? <div className={styles.feedback}>{error}</div> : null}
    </div>
  );
};

export default MultipleChoiceBase;
