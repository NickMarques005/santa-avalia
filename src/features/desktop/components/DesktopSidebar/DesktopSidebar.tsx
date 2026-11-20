import { Sidebar } from "react-pro-sidebar";
import DesktopSidebarMenu from "./components/DesktopSidebarMenu";
import DesktopSidebarSettingsMenu from "./components/DesktopSidebarSettingsMenu";
import styles from "./DesktopSidebar.module.scss";
import { DesktopSidebarProps } from "./types";
import DesktopSidebarHeader from "./components/DekstopSidebarHeader";
import { useSidebarControlsBehavior } from "./hooks/useSidebarControlsBehavior";
import SidebarGlobalSearch from "@/features/search/components/SidebarGlobalSearch";
import LiveEventsSidebar from "@/features/events/components/LiveEventsSidebarWidget";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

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
  toggles
}: DesktopSidebarProps) => {
  const { handleBlurWithin, handleFocusWithin,
    handleMouseEnterSidebar, handleMouseLeaveSidebar,
    showSidebarControls } = useSidebarControlsBehavior();

  // Widgets flutuantes (DraggableFloating) desviam deste elemento.
  const obstacleRef = useFloatingObstacle();

  return (
    <div
      ref={obstacleRef}
      className={styles.sidebarWrapper}
      onMouseEnter={handleMouseEnterSidebar}
      onMouseLeave={handleMouseLeaveSidebar}
      onFocus={handleFocusWithin}       // captura focus via teclado
      onBlur={handleBlurWithin}>
      <Sidebar
        collapsed={collapsed}
        rtl={rtl}
        collapsedWidth="80px"
        backgroundColor="transparent"
        className={`${styles.desktopSidebar} ${collapsed ? styles.desktopSidebarCollapsed : ""}`}
      >
        <DesktopSidebarHeader
          collapsed={collapsed}
          handleToggleSidebarCollapse={handleToggleSidebarCollapse}
          handleToggleSidebarRtl={handleToggleSidebarRtl}
          showControls={showSidebarControls}
        />

        <SidebarGlobalSearch collapsed={!!collapsed} />
        <div className={styles.sidebarDivider} />

        <LiveEventsSidebar mode={collapsed ? "compact" : "full"} />

        <div className={styles.menuWrapper}>
          <DesktopSidebarMenu
            collapsed={collapsed}
            rtl={rtl}
            menuItems={desktopMenuItems}
            desktopLocation={desktopLocation}
            userRole={user?.role}
          />
        </div>

        <div className={styles.settingsWrapper}>
          <DesktopSidebarSettingsMenu
            collapsed={collapsed}
            settingsItems={desktopMenuSettingItems}
            accountImageUri={user?.avatar}
            accountName={user?.name}
            accountEmail={user?.email}
            rtl={rtl}
            handleOptionClick={handleOptionClick}
            toggles={toggles}
          />
        </div>
      </Sidebar>
    </div>
  );
};

export default DesktopSidebar;
