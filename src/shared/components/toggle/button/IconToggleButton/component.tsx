import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./IconToggleButton.module.scss";
import { IconToggleButtonProps } from "./types";

const IconToggleButton = React.forwardRef<HTMLButtonElement, IconToggleButtonProps>(
  (
    {
      icon,
      iconSize = 18,
      ariaLabel,
      active = false,
      badge = null,
      onClick,
      className,
      title,
      variant = "default",
      size = "md",
      radius = "circle",
      style,
      disabled = false,
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={ariaLabel}
        title={title ?? ariaLabel}
        aria-pressed={active}
        disabled={disabled}
        className={clsx(
          styles.iconBtn,
          styles[variant],
          styles[size],
          styles[radius],
          active && styles.active,
          className
        )}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
        }}
        style={style}
      >
        <div className={styles.iconWrap}>
          <BaseIcon name={icon} size={iconSize} color="currentColor" />
        </div>

        {typeof badge === "number" && badge > 0 && (
          <span className={styles.badge} aria-hidden="true">
            {badge > 99 ? "99+" : badge}
          </span>
        )}
      </button>
    );
  }
);

IconToggleButton.displayName = "IconToggleButton";

export default IconToggleButton;