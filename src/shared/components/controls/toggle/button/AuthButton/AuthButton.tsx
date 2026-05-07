import React from "react";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { AuthButtonProps } from "./types";
import styles from "./AuthButton.module.scss";
import clsx from "clsx";

const AuthButton: React.FC<AuthButtonProps> = ({
  onClick,
  textLabel,
  type = "submit",
  userRole,
  style,
  disabled = false,
  loading = false,
}) => {
  const isAdmin = userRole === "administrador";
  const isDisabled = disabled || loading;
  const loadingColor = "#ffffff";

  return (
    <button
      onClick={onClick}
      type={type}
      style={style}
      disabled={isDisabled}
      className={clsx(
        styles.container,
        isAdmin ? styles.admin : styles.user,
        !disabled && (isAdmin ? styles.adminHover : styles.userHover),
        isDisabled && styles.disabled,
        isDisabled && styles.disabledHoverOverride,
        loading && styles.loading
      )}
      aria-disabled={isDisabled}
      aria-busy={loading}
    >
      {/* conteúdo */}
      <span className={styles.content} aria-hidden={loading}>
        <span className={styles.label}>{textLabel}</span>
      </span>

      {/* overlay loading */}
      {loading && (
        <span className={styles.loaderOverlay} role="status" aria-live="polite">
          <BaseLoader size={18} color={loadingColor} loading={loading} />
        </span>
      )}
    </button>
  );
};

export default AuthButton;