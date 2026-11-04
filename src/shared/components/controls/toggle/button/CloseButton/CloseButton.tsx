import React from "react";
import clsx from "clsx";
import { IoMdClose } from "react-icons/io";
import styles from "./CloseButton.module.scss";
import { CloseButtonProps, CloseButtonSize } from "./types";

const DEFAULT_ICON_SIZE: Record<CloseButtonSize, number> = {
  xs: 16,
  sm: 18,
  md: 20,
  lg: 24,
  xl: 26,
  xxl: 28,
};

const CloseButton = React.forwardRef<HTMLButtonElement, CloseButtonProps>(
  (
    {
      onClick,
      variant = "glass",
      size = "md",
      iconSize,
      ariaLabel = "Fechar",
      disabled = false,
      className,
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={ariaLabel}
        title={ariaLabel}
        disabled={disabled}
        onClick={onClick}
        className={clsx(
          styles.closeButton,
          styles[`variant-${variant}`],
          styles[`size-${size}`],
          className,
        )}
      >
        <IoMdClose size={iconSize ?? DEFAULT_ICON_SIZE[size]} />
      </button>
    );
  },
);

CloseButton.displayName = "CloseButton";

export default CloseButton;
