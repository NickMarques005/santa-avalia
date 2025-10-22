import React, { useRef } from "react";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import styles from "./AuthGuestButton.module.scss";
import { AuthGuestButtonProps } from "./types";

const AuthGuestButton: React.FC<AuthGuestButtonProps> = ({
  onAuthToggle,
  isAuthOpen,
  variant = "ghost",
  size = "md",
}) => {
  const toggleRef = useRef<HTMLButtonElement>(null);

  const colorConfig = {
    ghost: {
      color: "#dbdbdb",
      hoverColor: "#ffffff",
      activeColor: "#ffffff",
    },
    default: {
      color: "#666666",
      hoverColor: "#333333",
      activeColor: "#d12a30",
    },
  };

  const config = colorConfig[variant];

  return (
    <div className={styles.container}>
      <IconToggleButton
        ref={toggleRef}
        icon="FaUser"
        ariaLabel="Menu de autenticação"
        active={isAuthOpen}
        onClick={onAuthToggle}
        badge={null}
        color={config.color}
        hoverColor={config.hoverColor}
        activeColor={config.activeColor}
        variant={variant}
        size={size}
        className={styles.toggleBtn}
      />
    </div>
  );
};

export default AuthGuestButton;