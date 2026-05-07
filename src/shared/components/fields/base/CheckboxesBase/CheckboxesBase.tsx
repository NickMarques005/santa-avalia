import React from "react";
import clsx from "clsx";
import styles from "./CheckboxesBase.module.scss";
import { OptionsFieldProps } from "@/shared/types/components/base-fields.types";

const CheckboxesBase: React.FC<OptionsFieldProps> = ({
  id,
  question,
  isRequired = false,
  disabled = false,
  value = [],
  onChange,
  error,
  options = [],
}) => {
  const selectedValues = Array.isArray(value) ? value : [];

  const handleChange = (optionId: string, checked: boolean) => {
    const next = checked
      ? [...selectedValues, optionId]
      : selectedValues.filter((v) => v !== optionId);
    onChange?.(next);
  };

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <div className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required}>*</span>}
        </div>
      )}

      <div className={styles.optionsContainer} role="group" aria-labelledby={id}>
        {options.map((option) => {
          const checked = selectedValues.includes(option.id);
          return (
            <div key={option.id} className={styles.optionItem}>
              <input
                id={`${id}-${option.id}`}
                type="checkbox"
                value={option.id}
                checked={checked}
                onChange={(e) => handleChange(option.id, e.target.checked)}
                disabled={disabled}
                className={styles.checkbox}
                aria-checked={checked}
                aria-disabled={disabled}
              />
              <label htmlFor={`${id}-${option.id}`} className={styles.optionLabel}>
                {option.imageUrl && (
                  <img src={option.imageUrl} alt={option.label} className={styles.optionImage} />
                )}
                <span className={styles.optionText}>{option.label}</span>
              </label>
            </div>
          );
        })}
      </div>

      {error ? <div className={styles.feedback} role="alert">{error}</div> : null}
    </div>
  );
};

export default CheckboxesBase;
