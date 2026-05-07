import React from "react";
import clsx from "clsx";
import styles from "./EmailFieldBase.module.scss";
import { TextFieldProps } from "@/shared/types/components/base-fields.types";

const EmailFieldBase: React.FC<TextFieldProps> = ({
  id,
  question,
  placeholder = "exemplo@email.com",
  isRequired = false,
  disabled = false,
  value = "",
  onChange,
  error,
  validation,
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
        type="email"
        className={clsx(styles.input, error && styles.inputError)}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        aria-invalid={!!error}
        aria-required={isRequired}
        pattern={validation?.regex}
      />

      {error ? (
        <div className={styles.feedback} role="alert">
          {error}
        </div>
      ) : validation?.message ? (
        <div className={styles.helper}>{validation.message}</div>
      ) : null}
    </div>
  );
};

export default EmailFieldBase;
