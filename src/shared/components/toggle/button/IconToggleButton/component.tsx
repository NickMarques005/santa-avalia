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
      color = "#6b6b6b",
      hoverColor,
      activeColor = "#fff",
      badgeColor,
      className,
      title,
      variant = "default",
      size = "md",
      radius = "circle",
      style,
    },
    ref
  ) => {
    const vars: React.CSSProperties = {
      ["--icon-color" as string]: color,
      ...(hoverColor ? { ["--icon-hover-color" as string]: hoverColor } : {}),
      ["--icon-active-color" as string]: activeColor,
      ...(badgeColor ? { ["--badge-color" as string]: badgeColor } : {}),
      ...style,
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-label={ariaLabel}
        title={title ?? ariaLabel}
        aria-pressed={active}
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
        style={vars}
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