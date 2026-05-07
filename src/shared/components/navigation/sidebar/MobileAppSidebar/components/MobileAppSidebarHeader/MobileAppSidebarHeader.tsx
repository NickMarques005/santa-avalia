import React from "react";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import { MobileAppSidebarHeaderProps } from "./types";
import styles from "./MobileAppSidebarHeader.module.scss";

const MobileAppSidebarHeader: React.FC<MobileAppSidebarHeaderProps> = ({
  onClose,
}) => {
  const { navigateToMainRoot } = useMainNavigation();

  const handleLogoClick = () => {
    navigateToMainRoot();
    onClose();
  };

  return (
    <div className={styles.header}>
      <div className={styles.logoContainer}>
        <WrapperLogoApp
          showLabel={true}
          isLink={true}
          variant={"filled-red"}
          navigateTo={handleLogoClick}
        />
      </div>
    </div>
  );
};

export default MobileAppSidebarHeader;