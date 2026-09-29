import { forwardRef, useRef } from "react";
import { FormInputFieldProps } from "./types";
import styles from "./FormInputField.module.scss";
import BaseInputField from "../BaseInputField";
import clsx from "clsx";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ErrorBalloon from "@/shared/components/display/error/ErrorBalloon";
import FieldErrorMessage from "@/shared/components/display/error/FieldErrorMessage";
import RequiredFieldLabel from "@/shared/components/composition/label/RequiredFieldLabel";

const FormInputField = forwardRef<HTMLInputElement, FormInputFieldProps>(
  (
    {
      id,
      placeholder,
      showPlaceholderLabel = false,
      value,
      errorMessage,
      showErrorBalloon = true,
      errorMessageColor = "default",
      errorMessagePosition = "right",
      disabled,
      variant = "default",
      theme = "default",
      radius = "rounded",
      showTitle = false,
      titleColor = "default",
      title,
      maxWidth,
      required,
      requiredColor,
      wrapperClassName,
      ...rest
    },
    ref,
  ) => {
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
          <RequiredFieldLabel
            htmlFor={id}
            required={required}
            requiredColor={requiredColor}
            className={clsx(styles.title, styles[titleColor])}
          >
            {title}
          </RequiredFieldLabel>
        )}

        <div
          ref={wrapperRef}
          className={clsx(
            styles.inputWrapper,
            theme && styles[`wrapper-${theme}`],
            styles[`radius-${radius}`],
            showFloatingLabel && styles.hasFloatingLabel,
            wrapperClassName,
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
            ref={ref}
            id={id}
            placeholder={placeholder}
            value={value}
            disabled={disabled}
            {...rest}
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
          <FieldErrorMessage message={errorMessage} color={errorMessageColor} />
        )}
      </div>
    );
  },
);

FormInputField.displayName = "FormInputField";

export default FormInputField;
