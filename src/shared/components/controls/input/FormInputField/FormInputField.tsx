import { useRef } from "react";
import { FormInputFieldProps } from "./types";
import styles from "./FormInputField.module.scss";
import BaseInputField from "../BaseInputField";
import clsx from "clsx";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ErrorBalloon from "@/shared/components/display/error/ErrorBalloon";

const FormInputField = ({
  id,
  type = "text",
  placeholder,
  showPlaceholderLabel = false,
  value,
  onChange,
  errorMessage,
  showErrorBalloon = true,
  errorMessageColor = "default",
  errorMessagePosition = "right",
  leftIcon,
  rightIcon,
  iconSize,
  iconColor,
  disabled,
  variant = "default",
  theme = "default",
  onLeftIconPress,
  onRightIconPress,
  onBlur,
  showTitle = false,
  titleColor = "default",
  title,
  maxWidth,
}: FormInputFieldProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { isTabletDown } = useResponsive();
  const isMobile = isTabletDown;

  const shouldShowErrorBalloon = !isMobile && showErrorBalloon;
  const showBasicError = showErrorBalloon
    ? isMobile && errorMessage
    : errorMessage;

  const showFloatingLabel =
    !showTitle && !!placeholder && showPlaceholderLabel && value;

  return (
    <div
      className={clsx(
        styles.container,
        theme && styles[`theme-${theme}`],
        variant && styles[`variant-${variant}`],
        disabled && styles.disabled,
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {showTitle && title && (
        <label htmlFor={id} className={clsx(styles.title, styles[titleColor])}>
          {title}
        </label>
      )}

      <div
        ref={wrapperRef}
        className={clsx(
          styles.inputWrapper,
          theme && styles[`wrapper-${theme}`],
          showFloatingLabel && styles.hasFloatingLabel,
        )}
      >
        {showFloatingLabel && (
          <label
            htmlFor={id}
            className={styles.floatingLabel}
            aria-hidden="true"
          >
            {placeholder}
          </label>
        )}

        <BaseInputField
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          iconSize={iconSize}
          iconColor={iconColor}
          disabled={disabled}
          onLeftIconPress={onLeftIconPress}
          onRightIconPress={onRightIconPress}
          onBlur={onBlur}
        />
      </div>

      {shouldShowErrorBalloon && (
        <ErrorBalloon
          anchorRef={wrapperRef}
          message={errorMessage}
          color={errorMessageColor}
          position={errorMessagePosition}
        />
      )}

      {showBasicError && (
        <span className={clsx(styles.errorMessage, styles[errorMessageColor])}>
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default FormInputField;
