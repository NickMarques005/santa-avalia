import React from "react";
import { Sidebar } from "react-pro-sidebar";
import styles from "./MainSidebar.module.scss";
import { MainSidebarProps } from "./types";
import MainSidebarHeader from "./components/MainSidebarHeader";
import MainSidebarContent from "./components/MainSidebarContent";
import MainSidebarMenu from "./components/MainSidebarMenu";
import AnimatedSidebarWrapper from "@/shared/components/navigation/sidebar/sub-components/AnimatedSidebarWrapper";
import { useOverlayWidth } from "@/shared/hooks/ui/useOverlayWidth";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import LiveEventsSidebar from "@/features/events/components/LiveEventsSidebarWidget";

const MainSidebar: React.FC<MainSidebarProps> = ({
  isOpen,
  onClose,
  menuItems = [],
  userRole,
  width = 320,
  closeOnEsc = true,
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
      ariaLabel="Menu principal"
      slideDistance={320}
      showOverlay={true}
      closeOnOverlayClick={true}
    >
      <Sidebar
        backgroundColor="transparent"
        width={responsiveWidth}
        data-fallback={isFallback}
        className={styles.sidebarInner}
        collapsed={false}
      >
        {/* Header fixo */}
        <div className={styles.headerSection}>
          <MainSidebarHeader onClose={onClose} />
        </div>

        {/* Body com scroll controlado */}
        <div className={styles.body}>
          <LiveEventsSidebar mode="full" allowExpand={false} />

          {/* Menu sem scroll */}
          <div className={styles.menuSection}>
            <MainSidebarMenu menuItems={menuItems} userRole={userRole} />
          </div>

          <BaseDivider margin={"0"} />

          {/* Content com scroll apenas na lista */}
          <div className={styles.contentSection}>
            <MainSidebarContent />
          </div>
        </div>
      </Sidebar>
    </AnimatedSidebarWrapper>
  );
};

export default MainSidebar;
