import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./SidebarToggle.module.scss";
import { SidebarToggleProps } from "./types";

const SidebarToggle = forwardRef<HTMLButtonElement, SidebarToggleProps>(
  (
    {
      onClick,
      title,
      ariaLabel,
      ariaPressed,
      icon: Icon,
      outlined = false,
      size = 18,
      className = "",
      disabled = false,
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        className={clsx(
          styles.sidebarToggle,
          outlined && styles.outlined,
          className,
        )}
        onClick={onClick}
        title={title}
        aria-label={ariaLabel}
        aria-pressed={ariaPressed}
        disabled={disabled}
      >
        {Icon
          ? <Icon color="currentColor" size={size} />
          : null}
      </button>
    );
  },
);

export default SidebarToggle;
