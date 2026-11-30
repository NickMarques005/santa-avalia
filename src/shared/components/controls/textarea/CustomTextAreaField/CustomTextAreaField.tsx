import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./CustomTextAreaField.module.scss";
import { LuCircleAlert } from "react-icons/lu";
import { CustomTextAreaFieldProps } from "./types";
const CustomTextAreaField: React.FC<CustomTextAreaFieldProps> = ({
  // Textarea props
  id,
  value,
  placeholder,
  onChange,
  onBlur,
  disabled,
  rows = 4,
  maxLength,
  // Label props
  label,
  labelIcon: LabelIcon,
  labelIconSize = 16,
  required = false,
  // Footer props
  showCharCount = false,
  errorMessage,
  errorIcon: ErrorIcon = LuCircleAlert,
  errorIconSize = 14,
  // Style props
  containerClassName,
  labelClassName,
  requiredClassName,
  textareaClassName,
  footerClassName,
  charCountClassName,
  errorClassName,
  // Layout
  height,
  maxHeight = 140,
  fullHeight = false,
  resizable = false // Por padrão, não permite redimensionar
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange) onChange(e);
  };
  const currentLength = value?.length || 0;

  // Calcula o estilo inline do textarea
  const textareaStyle = useMemo<React.CSSProperties>(() => {
    const style: React.CSSProperties = {};
    if (height && !fullHeight) {
      style.height = typeof height === "number" ? `${height}px` : height;
    }
    if (maxHeight) {
      style.maxHeight = typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight;
    }
    return style;
  }, [height, maxHeight, fullHeight]);
  return <div className={clsx(styles.container, containerClassName)}>
            {/* Label */}
            {label && <label htmlFor={id} className={clsx(styles.label, labelClassName)}>
                    {LabelIcon && <LabelIcon size={labelIconSize} color={"currentColor"} />}
                    <span>
                        {label}
                        {required && <span className={clsx(styles.required, requiredClassName)}>*</span>}
                    </span>
                </label>}

            {/* Textarea */}
            <textarea id={id} className={clsx(styles.textarea, textareaClassName, errorMessage && styles.error, fullHeight && styles.fullHeight, !resizable && styles.noResize)} placeholder={placeholder} value={value ?? ""} onChange={handleChange} onBlur={onBlur} disabled={disabled} rows={rows} maxLength={maxLength} style={textareaStyle} />

            {/* Footer */}
            {(errorMessage || showCharCount) && <div className={clsx(styles.footer, footerClassName)}>
                    {/* Error Message */}
                    {errorMessage && <span className={clsx(styles.errorMessage, errorClassName)}>
                            <ErrorIcon size={errorIconSize} color="currentColor" />
                            {errorMessage}
                        </span>}

                    {/* Character Count */}
                    {showCharCount && maxLength && <span className={clsx(styles.charCount, charCountClassName)}>
                            {currentLength} / {maxLength}
                        </span>}
                </div>}
        </div>;
};
export default CustomTextAreaField;