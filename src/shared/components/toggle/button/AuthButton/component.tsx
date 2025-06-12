import React from "react";
import { BaseLoader } from "@/shared/components/loader/BaseLoader";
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

  return (
    <button
      onClick={onClick}
      type={type}
      style={style}
      disabled={disabled}
      className={clsx(
        styles.container,
        isAdmin ? styles.admin : styles.user,
        !disabled && (isAdmin ? styles.adminHover : styles.userHover),
        disabled && styles.disabled,
        disabled && styles.disabledHoverOverride
      )}
    >
      {loading ? <BaseLoader size={18} loading={loading} /> : <span className={styles.label}>{textLabel}</span>}
    </button>
  );
};

export default AuthButton;
