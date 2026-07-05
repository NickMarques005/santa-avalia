import React from "react";
import clsx from "clsx";
import styles from "./IconToggleButton.module.scss";
import buttonStyles from "@/shared/components/controls/toggle/button/Button/Button.module.scss";
import { IconToggleButtonProps } from "./types";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";

const IconToggleButton = React.forwardRef<
  HTMLButtonElement,
  IconToggleButtonProps
>(
  (
    {
      icon: Icon,
      iconSize = 18,
      ariaLabel,
      active = false,
      onClick,
      className,
      title,
      variant = "filled",
      scheme = "neutral",
      size = "md",
      radius = "circle",
      style,
      disabled = false,
      isLoading = false,
      spinOnLoading = false,
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;
    const cssVars = style as React.CSSProperties;

    return (
      <button
        ref={ref}
        type="button"
        aria-label={ariaLabel}
        title={title ?? ariaLabel}
        aria-pressed={active}
        aria-busy={isLoading}
        disabled={isDisabled}
        style={cssVars}
        className={clsx(
          styles.iconToggleBtn,
          buttonStyles[`scheme-${scheme}`],
          buttonStyles[`variant-${variant}`],
          styles[`size-${size}`],
          styles[`radius-${radius}`],
          active && styles.active,
          isLoading && styles.loading,
          className,
        )}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
        }}
      >
        <span
          className={clsx(
            styles.iconWrap,
            spinOnLoading && isLoading && styles.spinning,
          )}
          aria-hidden={isLoading && !spinOnLoading}
        >
          {(spinOnLoading || !isLoading) && Icon && (
            <Icon size={iconSize} color="currentColor" />
          )}
        </span>

        {!spinOnLoading && isLoading && (
          <span
            className={styles.loaderOverlay}
            role="status"
            aria-live="polite"
          >
            <BaseLoader size={iconSize - 4} color="currentColor" />
          </span>
        )}
      </button>
    );
  },
);

IconToggleButton.displayName = "IconToggleButton";
export default IconToggleButton;
