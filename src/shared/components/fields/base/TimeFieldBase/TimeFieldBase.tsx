import React from "react";
import clsx from "clsx";
import styles from "./TimeFieldBase.module.scss";
import { DateTimeFieldProps } from "@/shared/types/components/base-fields.types";

const TimeFieldBase: React.FC<DateTimeFieldProps> = ({
  id,
  question,
  placeholder,
  isRequired = false,
  disabled = false,
  value = "",
  onChange,
  error,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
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
        type="time"
        className={clsx(styles.input, error && styles.inputError)}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        aria-invalid={!!error}
        aria-required={isRequired}
      />

      {error ? <div className={styles.feedback}>{error}</div> : null}
    </div>
  );
};

export default TimeFieldBase;
