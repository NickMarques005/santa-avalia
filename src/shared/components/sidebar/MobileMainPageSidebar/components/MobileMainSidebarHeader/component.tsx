import React from "react";
import WrapperLogoApp from "@/shared/components/logo/WrapperLogoApp";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import styles from "./MobileMainSidebarHeader.module.scss";
import { MobileMainSidebarHeaderProps } from "./types";

const MobileMainSidebarHeader: React.FC<MobileMainSidebarHeaderProps> = ({ onClose }) => {
  const { navigateToMainRoot } = useMainNavigation();

  const handleLogoClick = () => {
    navigateToMainRoot();
    onClose();
  };

  return (
    <div className={styles.header}>
      <div className={styles.headerWrapper}>
        <button
          type="button"
          className={styles.logoBtn}
          aria-label="Ir para a página inicial"
          onClick={handleLogoClick}
        >
          <WrapperLogoApp size={"42px"} showLabel={false} isLink={false} />
        </button>

        <button
          type="button"
          aria-label="Fechar menu"
          title="Fechar"
          onClick={onClose}
          className={styles.closeBtn}
        >
          <BaseIcon name="IoMdClose" size={20} color="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default MobileMainSidebarHeader;