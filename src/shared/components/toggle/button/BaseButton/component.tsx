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

  const loadingColor = variant === "outlined" ? "#ff1530" : "#ffffff"

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      style={style}
      className={clsx(
        styles.baseContainer,
        !disabled && styles.containerHover,
        disabled && styles.disabled,
        disabled && styles.disabledHoverOverride,
        variant === "outlined" && styles.outlined
      )}
    >
      {loading ? <BaseLoader size={18} color={loadingColor} loading={loading} /> : <span className={styles.baseLabel}>{textLabel}</span>}
    </button>
  );
};

export default BaseButton;
