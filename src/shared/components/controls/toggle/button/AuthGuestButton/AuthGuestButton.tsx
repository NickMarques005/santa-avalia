import React, { useRef } from "react";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import styles from "./AuthGuestButton.module.scss";
import { AuthGuestButtonProps } from "./types";
import { FaUser } from "react-icons/fa6";

const AuthGuestButton: React.FC<AuthGuestButtonProps> = ({
  onAuthToggle,
  isAuthOpen,
  variant = "ghost",
  scheme = "primary",
  size = "md",
}) => {
  const toggleRef = useRef<HTMLButtonElement>(null);
  return (
    <div className={styles.container}>
      <IconToggleButton
        ref={toggleRef}
        icon={FaUser}
        ariaLabel="Menu de autenticação"
        active={isAuthOpen}
        onClick={onAuthToggle}
        variant={variant}
        scheme={scheme}
        size={size}
        className={styles.toggleBtn}
      />
    </div>
  );
};

export default AuthGuestButton;
