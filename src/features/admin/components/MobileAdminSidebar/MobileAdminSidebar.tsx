import React from "react";
import { Sidebar } from "react-pro-sidebar";
import styles from "./MobileAdminSidebar.module.scss";
import { MobileAdminSidebarProps } from "./types";
import { adminSidebarOptions } from "@/features/admin/constants/AdminSidebar.options";
import AnimatedSidebarWrapper from "@/shared/components/navigation/sidebar/sub-components/AnimatedSidebarWrapper";
import { useOverlayWidth } from "@/shared/hooks/ui/useOverlayWidth";
import MobileAdminSidebarHeader from "./MobileAdminSidebarHeader";
import MobileAdminSidebarMenu from "./MobileAdminSidebarMenu";

const MobileAdminSidebar: React.FC<MobileAdminSidebarProps> = ({
  isOpen,
  onClose,
  menuItems = adminSidebarOptions,
  width = 260,
  closeOnEsc = true,
  userRole,
  adminLocation,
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
      ariaLabel="Menu de navegação admin mobile"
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
          <MobileAdminSidebarHeader onClose={onClose} />
        </div>

        <div className={styles.body}>
          <div className={styles.menuSection}>
            <MobileAdminSidebarMenu
              menuItems={flatMenuItems}
              userRole={userRole}
              adminLocation={adminLocation}
            />
          </div>
        </div>
      </Sidebar>
    </AnimatedSidebarWrapper>
  );
};

export default MobileAdminSidebar;