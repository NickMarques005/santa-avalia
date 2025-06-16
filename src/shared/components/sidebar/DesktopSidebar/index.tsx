import { Sidebar } from "react-pro-sidebar";
import { DesktopSidebarHeader } from "./components/DesktopSideBarHeader";
import { DesktopSidebarMenu } from "./components/DesktopSidebarMenu";
import { DesktopSidebarSettingsMenu } from "./components/DesktopSidebarSettingsMenu";
import { Location } from "react-router-dom";
import "./styles.css";
import { DesktopSidebarMenuKey, SidebarSettingsStructure, SidebarStructure } from "@shared/types/components/sidebar";
import { UserData } from "@/shared/types/user/user";

interface DesktopSidebarProps {
    rtl: boolean;
    collapsed: boolean;
    handleToggleSidebarCollapse: () => void;
    handleToggleSidebarRtl: () => void;
    desktopLocation: Location<any>;
    desktopMenuItems: SidebarStructure[];
    desktopMenuSettingItems: SidebarSettingsStructure[];
    user: UserData | null;
    handleOptionClick: (key: DesktopSidebarMenuKey) => void;
}

const DesktopSidebar = ({
    collapsed, rtl,
    handleToggleSidebarCollapse,
    handleToggleSidebarRtl,
    desktopLocation, desktopMenuItems,
    desktopMenuSettingItems, user,
    handleOptionClick
}: DesktopSidebarProps) => {
    return (
        <Sidebar collapsed={collapsed} rtl={rtl} backgroundColor="transparent" className="desktop-sidebar">
            <DesktopSidebarHeader
                collapsed={collapsed}
                handleToggleSidebarCollapse={handleToggleSidebarCollapse}
                handleToggleSidebarRtl={handleToggleSidebarRtl}
            />
            <div className="sidebar-divider" />
                <DesktopSidebarMenu
                    collapsed={collapsed}
                    rtl={rtl}
                    menuItems={desktopMenuItems}
                    desktopLocation={desktopLocation}
                    userRole={user?.role}
                />
            <div className="sidebar-divider" />
            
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