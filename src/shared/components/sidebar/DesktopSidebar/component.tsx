import { Sidebar } from "react-pro-sidebar";
import DesktopSidebarMenu from "./components/DesktopSidebarMenu";
import DesktopSidebarSettingsMenu from "./components/DesktopSidebarSettingsMenu";
import styles from "./DesktopSidebar.module.scss";
import { DesktopSidebarProps } from "./types";
import DesktopSidebarHeader from "./components/DekstopSidebarHeader";

const DesktopSidebar = ({
  collapsed,
  rtl,
  handleToggleSidebarCollapse,
  handleToggleSidebarRtl,
  desktopLocation,
  desktopMenuItems,
  desktopMenuSettingItems,
  user,
  handleOptionClick,
}: DesktopSidebarProps) => {
  return (
    <Sidebar
      collapsed={collapsed}
      rtl={rtl}
      backgroundColor="transparent"
      className={`${styles.desktopSidebar} ${collapsed ? styles.desktopSidebarCollapsed : ""}`}
    >
      <DesktopSidebarHeader
        collapsed={collapsed}
        handleToggleSidebarCollapse={handleToggleSidebarCollapse}
        handleToggleSidebarRtl={handleToggleSidebarRtl}
      />
      <div className={styles.sidebarDivider} />
      <DesktopSidebarMenu
        collapsed={collapsed}
        rtl={rtl}
        menuItems={desktopMenuItems}
        desktopLocation={desktopLocation}
        userRole={user?.role}
      />
      <div className={styles.sidebarDivider} />
      <DesktopSidebarSettingsMenu
        collapsed={collapsed}
        settingsItems={desktopMenuSettingItems}
        accountImageUri={user?.avatar}
        accountName={user?.name}
        accountEmail={user?.email}
        rtl={rtl}
        handleOptionClick={handleOptionClick}
      />
    </Sidebar>
  );
};

export default DesktopSidebar;
