import React from "react";
import { Sidebar } from "react-pro-sidebar";
import styles from "./MobileAppSidebar.module.scss";
import { MobileAppSidebarProps } from "./types";
import MobileAppSidebarHeader from "./components/MobileAppSidebarHeader";
import MobileAppSidebarMenu from "./components/MobileAppSidebarMenu";
import { appSidebarOptions } from "@/features/app/constants/AppSidebar.options";
import AnimatedSidebarWrapper from "@/shared/components/navigation/sidebar/sub-components/AnimatedSidebarWrapper";
import { useOverlayWidth } from "@/shared/hooks/ui/useOverlayWidth";
import LiveEventsSidebarWidget from "@/features/events/components/LiveEventsSidebarWidget";


const MobileAppSidebar: React.FC<MobileAppSidebarProps> = ({
  isOpen,
  onClose,
  menuItems = appSidebarOptions,
  width = 260,
  closeOnEsc = true,
  userRole,
  appLocation,
}) => {
  // Calcula o width responsivo automaticamente
  const { width: responsiveWidth, isFallback } = useOverlayWidth({
    defaultWidth: width,
    fallbackScreenWidth: "96%",
    minScreenMargin: 16,
  });

  // Flatten menu items
  const flatMenuItems = menuItems.flatMap((s) => s.items ?? []);

  return (
    <AnimatedSidebarWrapper
      isOpen={!!isOpen}
      onClose={onClose}
      position="left"
      animationType="slide-fade-left"
      width={responsiveWidth}
      closeOnEscape={!!closeOnEsc}
      lockScroll={true}
      ariaLabel="Menu de navegação app mobile"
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
          <MobileAppSidebarHeader onClose={onClose} />
        </div>

        <div className={styles.body}>
          <LiveEventsSidebarWidget mode="full" isMobile />

          <div className={styles.menuSection}>
            <MobileAppSidebarMenu
              menuItems={flatMenuItems}
              userRole={userRole}
              appLocation={appLocation}
            />
          </div>
        </div>
      </Sidebar>
    </AnimatedSidebarWrapper>
  );
};

export default MobileAppSidebar;