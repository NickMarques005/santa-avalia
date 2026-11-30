import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import { MobileDesktopSidebarHeaderProps } from "./types";
import styles from "./MobileDesktopSidebarHeader.module.scss";

const MobileDesktopSidebarHeader: React.FC<MobileDesktopSidebarHeaderProps> = ({
  onClose,
}) => {
  return (
    <div className={styles.sidebarHeader}>
      <div className={styles.logoContainer}>
        <WrapperLogoApp
          showLabel={true}
          size={"3rem"}
          isLink={true}
          variant={"filled-red"}
          onClick={onClose}
        />
      </div>
    </div>
  );
};

export default MobileDesktopSidebarHeader;