import React from "react";
import { BaseTextAreaFieldProps } from "./types";
import clsx from "clsx";
import styles from "./BaseTextAreaField.module.scss";

const BaseTextAreaField: React.FC<BaseTextAreaFieldProps> = ({
  id,
  value,
  placeholder,
  onChange,
  onBlur,
  disabled,
  rows = 4,
  maxLength,
  className,
  style,
  height,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange) onChange(e);
  };

  return (
    <textarea
      id={id}
      className={clsx(styles.textarea, className, height === "100%" && styles.fullHeight)}
      placeholder={placeholder}
      value={value ?? ""}
      onChange={handleChange}
      onBlur={onBlur}
      disabled={disabled}
      rows={rows}
      maxLength={maxLength}
      style={{ ...(style || {}), ...(height && height !== "100%" ? { height } : {}) }}
    />
  );
};

export default BaseTextAreaField;