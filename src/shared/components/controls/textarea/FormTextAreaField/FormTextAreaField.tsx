import React from "react";
import clsx from "clsx";
import styles from "./FormTextAreaField.module.scss";
import { FormTextAreaFieldProps } from "./types";
import BaseTextAreaField from "../BaseTextAreaField";

const FormTextAreaField: React.FC<FormTextAreaFieldProps> = ({
  id,
  label,
  showTitle = false,
  titleColor = "default",
  errorMessage,
  errorMessageColor = "default",
  className,
  height,
  theme = "default",
  variant = "default",
  ...rest
}) => {
  return (
    <div
      className={clsx(
        styles.container,
        theme && styles[`theme-${theme}`],
        variant && styles[`variant-${variant}`],
        className
      )}
      style={height === "100%" ? { height: "100%", display: "flex", flexDirection: "column" } : undefined}
    >
      {showTitle && label && (
        <label htmlFor={id} className={clsx(styles.title, styles[titleColor])}>
          {label}
        </label>
      )}

      <div className={styles.textareaWrapper} style={height === "100%" ? { flex: 1, display: "flex" } : undefined}>
        <BaseTextAreaField
          id={id}
          className={clsx(height === "100%" && styles.fullHeight)}
          {...rest}
          height={height}
        />
      </div>

      {errorMessage && <div className={clsx(styles.errorMessage, styles[errorMessageColor])}>{errorMessage}</div>}
    </div>
  );
};

export default FormTextAreaField;