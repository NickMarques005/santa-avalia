import React from "react";
import { Sidebar } from "react-pro-sidebar";
import styles from "./MobileMainPageSidebar.module.scss";
import { MobileMainPageSidebarProps } from "./types";
import MobileMainSidebarHeader from "./components/MobileMainSidebarHeader";
import MobileMainSidebarMenu from "./components/MobileMainSidebarMenu";
import { mainPageSidebarOptions } from "@/features/main/constants/MainPageSidebar.options";
import AnimatedSidebarWrapper from "@/shared/components/navigation/sidebar/sub-components/AnimatedSidebarWrapper";
import { useOverlayWidth } from "@/shared/hooks/ui/useOverlayWidth";

const MobileMainPageSidebar: React.FC<MobileMainPageSidebarProps> = ({
  isOpen,
  onClose,
  menuItems = mainPageSidebarOptions,
  width = 280,
  closeOnEsc = true,
  userRole,
}) => {
  // Calcula o width responsivo automaticamente
  const { width: responsiveWidth, isFallback } = useOverlayWidth({
    defaultWidth: width,
    fallbackScreenWidth: "100%",
    minScreenMargin: 16,
  });

  return (
    <AnimatedSidebarWrapper
      isOpen={!!isOpen}
      onClose={onClose}
      position="left"
      animationType="slide-fade-left"
      width={responsiveWidth}
      closeOnEscape={!!closeOnEsc}
      lockScroll={true}
      ariaLabel="Menu de navegação mobile"
      slideDistance={320}
      showOverlay={true}
      closeOnOverlayClick={true}
    >
      <Sidebar
        backgroundColor="transparent"
        width={responsiveWidth}
        className={styles.sidebarInner}
        collapsed={false}
        data-fallback={isFallback}
      >
        <div className={styles.headerSection}>
          <MobileMainSidebarHeader onClose={onClose} />
        </div>

        <div className={styles.body}>
          <div className={styles.menuSection}>
            <MobileMainSidebarMenu menuItems={menuItems} userRole={userRole} />
          </div>
        </div>
      </Sidebar>
    </AnimatedSidebarWrapper>
  );
};

export default MobileMainPageSidebar;
