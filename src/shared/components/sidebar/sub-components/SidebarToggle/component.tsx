import { forwardRef } from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./SidebarToggle.module.scss";
import { SidebarToggleProps } from "./types";

const SidebarToggle = forwardRef<HTMLButtonElement, SidebarToggleProps>(({
  onClick,
  title,
  ariaLabel,
  ariaPressed,
  iconName,
  outlined = false,
  size = 18,
  className = "",
  disabled = false,
}, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      className={clsx(styles.sidebarToggle, outlined && styles.outlined, className)}
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      disabled={disabled}
    >
      {iconName ? <BaseIcon name={iconName} color="currentColor" size={size} /> : null}
    </button>
  );
});

export default SidebarToggle;
