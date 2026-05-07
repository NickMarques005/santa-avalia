import React from "react";
import styles from "./MobileMainSidebarFooter.module.scss";
import AuthNavigationLinks from "@/shared/components/navigation/AuthNavigationLinks";

const MobileMainSidebarFooter: React.FC = () => {
  return (
    <div className={styles.footer}>
      <AuthNavigationLinks mode="dark" mobile={true} />
    </div>
  );
};

export default MobileMainSidebarFooter;
