import React from "react";
import { Sidebar } from "react-pro-sidebar";
import styles from "./MobileDesktopSidebar.module.scss";
import { MobileDesktopSidebarProps } from "./types";
import { desktopSidebarOptions } from "@/features/desktop/constants/DesktopSidebar.options";
import AnimatedSidebarWrapper from "@/shared/components/navigation/sidebar/sub-components/AnimatedSidebarWrapper";
import MobileDesktopSidebarMenu from "./components/MobileDesktopSidebarMenu";
import MobileDesktopSidebarHeader from "./components/MobileDesktopSidebarHeader";
import { useOverlayWidth } from "@/shared/hooks/ui/useOverlayWidth";
import LiveEventsSidebarWidget from "@/features/events/components/LiveEventsSidebarWidget";

const MobileDesktopSidebar: React.FC<MobileDesktopSidebarProps> = ({
  isOpen,
  onClose,
  menuItems = desktopSidebarOptions,
  width = 280,
  closeOnEsc = true,
  userRole,
  desktopLocation,
}) => {

  // Calcula o width responsivo automaticamente
  const { width: responsiveWidth, isFallback } = useOverlayWidth({
    defaultWidth: width,
    fallbackScreenWidth: "96%",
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
      ariaLabel="Menu de navegação desktop mobile"
      slideDistance={320}
      showOverlay={true}
      closeOnOverlayClick={true}
    >
      <Sidebar
        backgroundColor="transparent"
        width={responsiveWidth}
        className={styles.sidebarInner}
        data-fallback={isFallback}
      >
        <div className={styles.headerSection}>
          <MobileDesktopSidebarHeader onClose={onClose} />
        </div>

        <div className={styles.body}>
          <LiveEventsSidebarWidget mode="full" isMobile />

          <div className={styles.menuSection}>
            <MobileDesktopSidebarMenu
              menuItems={menuItems}
              userRole={userRole}
              desktopLocation={desktopLocation}
            />
          </div>
        </div>
      </Sidebar>
    </AnimatedSidebarWrapper>
  );
};

export default MobileDesktopSidebar;