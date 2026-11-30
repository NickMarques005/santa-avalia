import React from "react";
import clsx from "clsx";
import styles from "./Button.module.scss";
import NeuroNoiseShader from "@/shared/components/primitives/background/NeuroNoiseShader";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { ButtonProps } from "@/shared/types/components/toggle.types";
import { BUTTON_ICON_SIZE } from "@/shared/constants/controls/control-size.constants";

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      onClick,
      type = "button",
      disabled = false,
      loading = false,
      loadingText,
      showLoadingText = true,
      variant = "filled",
      scheme = "primary",
      size = "md",
      radius = "pill",
      iconOnly = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      iconSize,
      width,
      height,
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
    const resolvedIconSize = iconSize ?? BUTTON_ICON_SIZE[size];

    const cssVars = {
      ...(width && { width: typeof width === "number" ? `${width}px` : width }),
      ...(height && { height: typeof height === "number" ? `${height}px` : height }),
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
        {variant === "caustics" && <NeuroNoiseShader />}
        <span className={styles.content} aria-hidden={loading}>
          {LeftIcon && (
            <span className={styles.iconLeft} aria-hidden="true">
              <LeftIcon size={resolvedIconSize} color={"currentColor"} />
            </span>
          )}

          {!isIconOnly && children && (
            <span className={styles.label}>{children}</span>
          )}

          {RightIcon && (
            <span className={styles.iconRight} aria-hidden="true">
              <RightIcon size={resolvedIconSize} color={"currentColor"} />
            </span>
          )}
        </span>

        {loading && (
          <span
            className={styles.loaderOverlay}
            role="status"
            aria-live="polite"
          >
            {showLoadingText && loadingText ? (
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
