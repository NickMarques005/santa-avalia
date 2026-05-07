import React from "react";
import clsx from "clsx";
import styles from "./DateFieldBase.module.scss";
import { DateTimeFieldProps } from "@/shared/types/components/base-fields.types";

const DateFieldBase: React.FC<DateTimeFieldProps> = ({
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
          <span className={styles.questionText}>{question ?? "Pergunta"}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <input
        id={id}
        type="date"
        className={clsx(styles.input, error && styles.inputError)}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        aria-invalid={!!error}
        aria-required={isRequired}
      />

      {error ? (
        <div className={styles.feedback} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
};

export default DateFieldBase;
