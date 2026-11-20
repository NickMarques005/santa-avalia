import React from "react";
import { Sidebar } from "react-pro-sidebar";

import styles from "./AppSidebar.module.scss";
import { AppSidebarProps } from "./types";
import AppSidebarMenu from "./AppSidebarMenu";
import AppSidebarHeader from "./AppSidebarHeader";
import AppSidebarToolsMenu from "./AppSidebarTools/AppSidebarTools";
import SidebarGlobalSearch from "@/features/search/components/SidebarGlobalSearch";
import LiveEventsSidebarWidget from "@/features/events/components/LiveEventsSidebarWidget";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

const AppSidebar: React.FC<AppSidebarProps> = ({
  appLocation,
  menuItems,
  user,
  toggles,
  className = "",
  toolsItems = [],
  handleOptionClick,
  userRole
}) => {
  const flatMenuItems = menuItems.flatMap((s) => s.items ?? []);
  const toolsBlock = toolsItems?.[0]?.items ?? [];

  // Widgets flutuantes (DraggableFloating) desviam deste elemento.
  const obstacleRef = useFloatingObstacle();

  return (
    <div ref={obstacleRef} className={styles.sidebarWrapper}>
      <Sidebar
        width={"80px"}
        backgroundColor="transparent"
        className={`${styles.appSidebar} ${className}`}
      >
        <AppSidebarHeader />

        <SidebarGlobalSearch collapsed />

        <div className={styles.sidebarDivider} />

        <LiveEventsSidebarWidget mode="compact" />

        <div className={styles.menuWrapper}>
          <AppSidebarMenu
            menuItems={flatMenuItems}
            appLocation={appLocation}
            userRole={userRole}
          />
        </div>

        <div className={styles.settingsWrapper}>
          <AppSidebarToolsMenu
            settingsItems={toolsBlock}
            accountImageUri={user?.avatar}
            accountName={user?.name}
            accountEmail={user?.email}
            handleOptionClick={handleOptionClick}
            toggles={toggles}
          />
        </div>
      </Sidebar>
    </div>
  );
};

export default AppSidebar;