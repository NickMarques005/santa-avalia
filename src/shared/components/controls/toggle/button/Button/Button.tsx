import React from "react";
import clsx from "clsx";
import styles from "./Button.module.scss";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { ButtonProps } from "@/shared/types/components/toggle.types";

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      onClick,
      type = "button",
      disabled = false,
      loading = false,
      loadingText,
      variant = "filled",
      scheme = "primary",
      size = "md",
      radius = "pill",
      iconOnly = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      width,
      style,
      className,
      "aria-label": ariaLabel,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    const hasIcon = LeftIcon || RightIcon;
    const isIconOnly = iconOnly && hasIcon;
    const isBlock = variant === "block";

    const cssVars = {
      ...(width && { width: typeof width === "number" ? `${width}px` : width }),
      ...style,
    } as React.CSSProperties;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        onClick={onClick}
        style={cssVars}
        aria-disabled={isDisabled}
        aria-busy={loading}
        aria-label={ariaLabel}
        className={clsx(
          styles.button,
          styles[`scheme-${scheme}`],
          isBlock ? styles["variant-block"] : styles[`variant-${variant}`],
          !isBlock && styles[`size-${size}`],
          !isBlock && styles[`radius-${radius}`],
          isIconOnly && styles.iconOnly,
          loading && styles.loading,
          className,
        )}
        {...rest}
      >
        <span className={styles.content} aria-hidden={loading}>
          {LeftIcon && (
            <span className={styles.iconLeft} aria-hidden="true">
              <LeftIcon
                size={size === "sm" ? 16 : size === "md" ? 20 : 24}
                color={"currentColor"}
              />
            </span>
          )}

          {!isIconOnly && children && (
            <span className={styles.label}>{children}</span>
          )}

          {RightIcon && (
            <span className={styles.iconRight} aria-hidden="true">
              <RightIcon
                size={size === "sm" ? 16 : size === "md" ? 20 : 24}
                color={"currentColor"}
              />
            </span>
          )}
        </span>

        {loading && (
          <span
            className={styles.loaderOverlay}
            role="status"
            aria-live="polite"
          >
            {loadingText ? (
              <span className={styles.loadingText}>{loadingText}</span>
            ) : (
              <BaseLoader size={16} color="currentColor" />
            )}
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
