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
  variant = "default",
  style,
  className,
  ariaLabel,
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      className={clsx(
        styles.actionButton,
        styles[variant],
        isDisabled && styles.disabled,
        loading && styles.loading,
        className
      )}
      disabled={isDisabled}
      onClick={onClick}
      style={style}
      aria-disabled={isDisabled}
      aria-busy={loading}
      aria-label={ariaLabel}
    >
      {/* Conteúdo */}
      <span className={styles.content} aria-hidden={loading}>
        {nameIcon && (
          /* icon herda color do botão via currentColor */
          <BaseIcon name={nameIcon} size={iconSize} color="currentColor" />
        )}
        {content && <span className={styles.label}>{content}</span>}
      </span>

      {/* Loader overlay */}
      {loading && (
        <span className={styles.loaderOverlay} aria-hidden={false}>
          <BaseLoader size={18} color="currentColor" />
        </span>
      )}
    </button>
  );
};

export default ActionButton;