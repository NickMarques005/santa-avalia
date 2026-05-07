import React from "react";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import { MobileDesktopSidebarHeaderProps } from "./types";
import styles from "./MobileDesktopSidebarHeader.module.scss";

const MobileDesktopSidebarHeader: React.FC<MobileDesktopSidebarHeaderProps> = ({
  onClose,
}) => {
  const { navigateToMainRoot } = useMainNavigation();

  const handleLogoClick = () => {
    navigateToMainRoot();
    onClose();
  };

  return (
    <div className={styles.sidebarHeader}>
      <div className={styles.logoContainer}>
        <WrapperLogoApp
          showLabel={true}
          size={"3rem"}
          isLink={true}
          variant={"filled-red"}
          navigateTo={handleLogoClick}
        />
      </div>
    </div>
  );
};

export default MobileDesktopSidebarHeader;