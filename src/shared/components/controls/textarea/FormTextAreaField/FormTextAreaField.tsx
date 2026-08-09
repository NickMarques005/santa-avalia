import React, { useMemo } from "react";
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
  maxHeight,
  minHeight,
  theme = "default",
  variant = "default",
  radius = "rounded",
  showCharCount = false,
  maxLength,
  value,
  ...rest
}) => {
  const isFullHeight = height === "100%";

  const charCount = useMemo(() => {
    if (!showCharCount || maxLength === undefined) return null;
    const current = typeof value === "string" ? value.length : 0;
    return { current, max: maxLength };
  }, [showCharCount, maxLength, value]);

  const isNearLimit = charCount
    ? charCount.current >= charCount.max * 0.9
    : false;

  const isAtLimit = charCount ? charCount.current >= charCount.max : false;

  return (
    <div
      className={clsx(
        styles.container,
        theme && styles[`theme-${theme}`],
        variant && styles[`variant-${variant}`],
        className,
      )}
      style={
        isFullHeight
          ? { height: "100%", display: "flex", flexDirection: "column" }
          : undefined
      }
    >
      {showTitle && label && (
        <label htmlFor={id} className={clsx(styles.title, styles[titleColor])}>
          {label}
        </label>
      )}

      <div
        className={clsx(styles.textareaWrapper, styles[`radius-${radius}`])}
        style={isFullHeight ? { flex: 1, display: "flex" } : undefined}
      >
        <BaseTextAreaField
          id={id}
          className={clsx(
            isFullHeight && styles.fullHeight,
            charCount && styles.withCharCount,
          )}
          height={height}
          maxHeight={maxHeight}
          minHeight={minHeight}
          maxLength={maxLength}
          value={value}
          {...rest}
        />

        {charCount && (
          <span
            className={clsx(
              styles.charCount,
              isAtLimit && styles.charCountLimit,
              !isAtLimit && isNearLimit && styles.charCountNear,
            )}
          >
            {charCount.current}/{charCount.max}
          </span>
        )}
      </div>

      {errorMessage && (
        <div className={clsx(styles.errorMessage, styles[errorMessageColor])}>
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default FormTextAreaField;
