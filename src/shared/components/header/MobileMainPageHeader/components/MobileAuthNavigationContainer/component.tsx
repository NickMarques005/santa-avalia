import React, { useRef } from "react";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import styles from "./MobileAuthNavigationContainer.module.scss";
import { MobileAuthNavigationContainerProps } from "./types";

const MobileAuthNavigationContainer: React.FC<MobileAuthNavigationContainerProps> = ({
  onAuthToggle,
  isAuthOpen,
}) => {
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    <div className={styles.container}>
      <IconToggleButton
        ref={toggleRef}
        icon="FaUser"
        ariaLabel="Menu de autenticação"
        active={isAuthOpen}
        onClick={onAuthToggle}
        badge={null}
        color="#dbdbdb"
        hoverColor="#ffffff"
        activeColor="#ffffff"
        variant="ghost"
        className={styles.toggleBtn}
      />
    </div>
  );
};

export default MobileAuthNavigationContainer;