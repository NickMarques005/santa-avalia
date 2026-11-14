import React from "react";
import clsx from "clsx";
import styles from "./ResponseShortTextField.module.scss";
import { ResponseShortTextFieldProps } from "./types";

const ResponseShortTextField: React.FC<ResponseShortTextFieldProps> = ({
  questionId,
  config,
  value = "",
  onChange,
  readOnly = false,
  showValidation = false,
  validationError,
  className,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <input
        type="text"
        autoComplete="off"
        id={questionId}
        name={questionId}
        value={value as string}
        onChange={handleChange}
        placeholder={config.placeholder || "Sua resposta"}
        disabled={readOnly}
        className={clsx(
          styles.input,
          "theme-input-focus",
          showValidation && validationError && styles.invalid,
          readOnly && styles.readOnly,
        )}
        aria-invalid={showValidation && !!validationError}
        aria-describedby={
          showValidation && validationError ? `${questionId}-error` : undefined
        }
      />
    </div>
  );
};

export default ResponseShortTextField;
