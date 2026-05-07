import React from "react";
import clsx from "clsx";
import styles from "./LongTextBase.module.scss";
import { TextFieldProps } from "@/shared/types/components/base-fields.types";

const LongTextBase: React.FC<TextFieldProps> = ({
  id,
  question,
  placeholder,
  isRequired = false,
  disabled = false,
  value = "",
  onChange,
  error,
  validation,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => onChange?.(e.target.value);

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label htmlFor={id} className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <textarea
        id={id}
        name={id}
        className={clsx(styles.textarea, error && styles.textareaError)}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        rows={5}
        aria-invalid={!!error}
        aria-required={isRequired}
      />

      {error ? (
        <div className={styles.feedback} role="alert">
          {error}
        </div>
      ) : (
        validation?.message && <div className={styles.helper}>{validation.message}</div>
      )}
    </div>
  );
};

export default LongTextBase;
