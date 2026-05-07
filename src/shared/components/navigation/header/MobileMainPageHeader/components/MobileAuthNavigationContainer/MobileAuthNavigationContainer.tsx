import React, { useRef } from "react";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import styles from "./MobileAuthNavigationContainer.module.scss";
import { MobileAuthNavigationContainerProps } from "./types";
import { FaUser } from "react-icons/fa6";

const MobileAuthNavigationContainer: React.FC<
  MobileAuthNavigationContainerProps
> = ({ onAuthToggle, isAuthOpen }) => {
  const toggleRef = useRef<HTMLButtonElement>(null);
  return (
    <div className={styles.container}>
      <IconToggleButton
        ref={toggleRef}
        icon={FaUser}
        ariaLabel="Menu de autenticação"
        active={isAuthOpen}
        onClick={onAuthToggle}
        variant="ghost"
        className={styles.toggleBtn}
      />
    </div>
  );
};

export default MobileAuthNavigationContainer;
