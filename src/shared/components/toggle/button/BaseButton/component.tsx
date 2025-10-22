import React from "react";
import BaseLoader from "@/shared/components/loader/BaseLoader";
import { BaseButtonProps } from "./types";
import styles from "./BaseButton.module.scss";
import clsx from "clsx";

const BaseButton: React.FC<BaseButtonProps> = ({
  onClick,
  textLabel,
  type = "button",
  disabled = false,
  loading = false,
  style,
  variant = "default"
}) => {

  const isDisabled = disabled || loading;
  const loadingColor = variant === "outlined" || variant === "danger" ? "#ff1530" : "#ffffff";

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={isDisabled}
      style={style}
      className={clsx(
        styles.baseContainer,
        !disabled && styles.containerHover,
        isDisabled && styles.disabled,
        isDisabled && styles.disabledHoverOverride,
        variant === "outlined" && styles.outlined,
        variant === "danger" && styles.danger,
        loading && styles.loading
      )}
      aria-disabled={isDisabled}
      aria-busy={loading}
    >
      {/* Conteúdo permanece no DOM (preserva largura/altura) */}
      <span className={styles.content} aria-hidden={loading}>
        <span className={styles.baseLabel}>{textLabel}</span>
      </span>

      {/* Loader overlay centralizado (aparece quando loading === true) */}
      {loading && (
        <span className={styles.loaderOverlay} role="status" aria-live="polite">
          <BaseLoader size={18} color={loadingColor} loading={loading} />
        </span>
      )}
    </button>
  );
};

export default BaseButton;