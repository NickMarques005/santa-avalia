import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import { MobileAdminSidebarHeaderProps } from "./types";
import styles from "./MobileAdminSidebarHeader.module.scss";

const MobileAdminSidebarHeader: React.FC<MobileAdminSidebarHeaderProps> = ({
  onClose,
}) => {
  return (
    <div className={styles.header}>
      <div className={styles.logoContainer}>
        <WrapperLogoApp
          showLabel={true}
          variant={"filled-admin"}
          isLink={true}
          onClick={onClose}
        />
      </div>
    </div>
  );
};

export default MobileAdminSidebarHeader;