import React from "react";
import clsx from "clsx";
import styles from "./DropdownBase.module.scss";
import { OptionsFieldProps } from "@/shared/types/components/base-fields.types";

const DropdownBase: React.FC<OptionsFieldProps> = ({
  id,
  question,
  placeholder = "Selecione uma opção",
  isRequired = false,
  disabled = false,
  value,
  onChange,
  error,
  options = [],
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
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

      <div className={styles.selectWrap}>
        <select
          id={id}
          name={id}
          className={clsx(styles.select, error && styles.selectError)}
          value={value ?? ""}
          onChange={handleChange}
          disabled={disabled}
          aria-invalid={!!error}
          aria-required={isRequired}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <div className={styles.feedback} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
};

export default DropdownBase;
