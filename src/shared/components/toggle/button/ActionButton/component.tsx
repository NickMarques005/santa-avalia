import React from "react";
import styles from "./ActionButton.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { ActionButtonProps } from "./types";
import clsx from "clsx";
import BaseLoader from "@/shared/components/loader/BaseLoader";

const ActionButton: React.FC<ActionButtonProps> = ({
  nameIcon,
  iconSize = 16,
  disabled = false,
  loading = false,
  content,
  onClick,
  variant = "action",
  size = "md",
  radius = "rounded",
  style,
  className,
  ariaLabel,
  width,
}) => {
  const isDisabled = disabled || loading;
  const onlyIcon = nameIcon && !content;

  const cssVars = {
    ...(width && { width }),
    ...style,
  } as React.CSSProperties;

  return (
    <button
      className={clsx(
        styles.actionButton,
        styles[variant],
        styles[size],
        styles[radius],
        onlyIcon && styles.onlyIcon,
        isDisabled && styles.disabled,
        loading && styles.loading,
        className
      )}
      disabled={isDisabled}
      onClick={onClick}
      style={cssVars}
      aria-disabled={isDisabled}
      aria-busy={loading}
      aria-label={ariaLabel}
    >
      <span className={styles.content} aria-hidden={loading}>
        {nameIcon && (
          <span className={styles.iconWrapper}>
            <BaseIcon name={nameIcon} size={iconSize} color="currentColor" />
          </span>
        )}
        {content && <span className={styles.label}>{content}</span>}
      </span>

      {loading && (
        <span className={styles.loaderOverlay} aria-hidden={false}>
          <BaseLoader size={18} color="currentColor" />
        </span>
      )}
    </button>
  );
};

export default ActionButton;