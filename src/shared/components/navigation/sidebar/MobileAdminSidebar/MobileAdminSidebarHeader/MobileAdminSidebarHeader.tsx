import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import { MobileAdminSidebarHeaderProps } from "./types";
import styles from "./MobileAdminSidebarHeader.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const MobileAdminSidebarHeader: React.FC<MobileAdminSidebarHeaderProps> = ({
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
          variant={"filled-admin"}
          isLink={true}
          navigateTo={handleLogoClick}
        />
      </div>
    </div>
  );
};

export default MobileAdminSidebarHeader;