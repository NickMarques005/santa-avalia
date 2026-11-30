import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import { MobileAppSidebarHeaderProps } from "./types";
import styles from "./MobileAppSidebarHeader.module.scss";

const MobileAppSidebarHeader: React.FC<MobileAppSidebarHeaderProps> = ({
  onClose,
}) => {
  return (
    <div className={styles.header}>
      <div className={styles.logoContainer}>
        <WrapperLogoApp
          showLabel={true}
          isLink={true}
          variant={"filled-red"}
          onClick={onClose}
        />
      </div>
    </div>
  );
};

export default MobileAppSidebarHeader;