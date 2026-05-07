import React from "react";
import clsx from "clsx";
import styles from "./NumberFieldBase.module.scss";
import { NumberFieldProps } from "@/shared/types/components/base-fields.types";

const NumberFieldBase: React.FC<NumberFieldProps> = ({
  id,
  question,
  placeholder,
  isRequired = false,
  disabled = false,
  value,
  onChange,
  error,
  validation,
  min,
  max,
  step = 1,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = e.target.value ? parseFloat(e.target.value) : undefined;
    onChange?.(numValue);
  };

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label htmlFor={id} className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <input
        id={id}
        type="number"
        className={clsx(styles.input, error && styles.inputError)}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={handleChange}
        disabled={disabled}
        min={min ?? validation?.min}
        max={max ?? validation?.max}
        step={step}
        aria-invalid={!!error}
        aria-required={isRequired}
      />

      {error ? <div className={styles.feedback}>{error}</div> : validation?.message ? <div className={styles.helper}>{validation.message}</div> : null}
    </div>
  );
};

export default NumberFieldBase;
