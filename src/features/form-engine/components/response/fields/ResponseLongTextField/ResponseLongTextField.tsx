import React from "react";
import clsx from "clsx";
import styles from "./ResponseLongTextField.module.scss";
import { ResponseLongTextFieldProps } from "./types";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";

const ResponseLongTextField: React.FC<ResponseLongTextFieldProps> = ({
  questionId,
  config,
  value = "",
  onChange,
  readOnly = false,
  showValidation = false,
  validationError,
  className,
}) => {
  const handleChange = (newValue: string) => {
    onChange?.(newValue);
  };

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <AutoExpandTextarea
        value={value as string}
        onValueChange={handleChange}
        placeholder={config.placeholder || "Sua resposta"}
        disabled={readOnly}
        className={clsx(
          styles.textarea,
          `theme-input-focus`,
          showValidation && validationError && styles.invalid,
          readOnly && styles.readOnly,
        )}
        minRows={3}
        maxRows={15}
        fontSize={14}
        aria-invalid={showValidation && !!validationError}
        aria-describedby={
          showValidation && validationError ? `${questionId}-error` : undefined
        }
      />
    </div>
  );
};

export default ResponseLongTextField;
