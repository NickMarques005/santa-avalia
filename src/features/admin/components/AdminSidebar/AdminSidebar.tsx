import React from "react";
import { Sidebar } from "react-pro-sidebar";

import styles from "./AdminSidebar.module.scss";
import { AdminSidebarProps } from "./types";
import AdminSidebarMenu from "./AdminSidebarMenu";
import SidebarGlobalSearch from "@/features/search/components/SidebarGlobalSearch";
import AdminSidebarHeader from "./AdminSidebarHeader";
import AdminSidebarToolsMenu from "./AdminSidebarTools";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

const AdminSidebar: React.FC<AdminSidebarProps> = ({
  adminLocation,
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
        className={`${styles.adminSidebar} ${className}`}
      >
        <AdminSidebarHeader />

        <SidebarGlobalSearch collapsed />

        <div className={styles.sidebarDivider} />

        <div className={styles.menuWrapper}>
          <AdminSidebarMenu
            menuItems={flatMenuItems}
            adminLocation={adminLocation}
            userRole={userRole}
          />
        </div>

        <div className={styles.settingsWrapper}>
          <AdminSidebarToolsMenu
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

export default AdminSidebar;