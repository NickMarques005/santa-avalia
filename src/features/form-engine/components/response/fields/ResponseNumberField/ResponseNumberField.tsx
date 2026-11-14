import React from "react";
import clsx from "clsx";
import styles from "./ResponseNumberField.module.scss";
import { ResponseNumberFieldProps } from "./types";

const ResponseNumberField: React.FC<ResponseNumberFieldProps> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  showValidation = false,
  validationError,
  className,
}) => {
  const numberValue = value as number | undefined;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (readOnly) return;
    const val = e.target.value;
    onChange?.(val ? Number(val) : undefined);
  };

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <input
        type="number"
        autoComplete="off"
        id={questionId}
        name={questionId}
        value={numberValue ?? ""}
        onChange={handleChange}
        placeholder={config.placeholder || "Digite um número"}
        min={config.min}
        max={config.max}
        step={config.step || 1}
        disabled={readOnly}
        className={clsx(
          styles.input,
          "theme-input-focus",
          showValidation && validationError && styles.invalid,
          readOnly && styles.readOnly,
        )}
        aria-invalid={showValidation && !!validationError}
      />
    </div>
  );
};

export default ResponseNumberField;
