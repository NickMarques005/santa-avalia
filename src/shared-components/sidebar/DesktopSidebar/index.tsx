import { Sidebar } from "react-pro-sidebar";

import "./styles.css";
import { DesktopSidebarHeader } from "./components/DesktopSideBarHeader";
import { DesktopSidebarMenu } from "./components/DesktopSidebarMenu";
import { DesktopSidebarSettingsMenu } from "./components/DesktopSidebarSettingsMenu";
import { desktopSidebarOptions, desktopSidebarSettingsOptions } from "@/resources/options/DesktopSidebarOptions";

interface DesktopSidebarProps {
    collapsed: boolean;
    handleToggleSidebarCollapse: () => void;
    handleToggleSidebarRtl: () => void;
    accountImageUri?: string;
}

const DesktopSidebar = ({ collapsed, rtl, handleToggleSidebarCollapse, handleToggleSidebarRtl, accountImageUri }: DesktopSidebarProps) => {
    return (
        <Sidebar collapsed={collapsed} rtl={rtl} backgroundColor="transparent" className="desktop-sidebar">
            <DesktopSidebarHeader
                collapsed={collapsed}
                handleToggleSidebarCollapse={handleToggleSidebarCollapse}
                handleToggleSidebarRtl={handleToggleSidebarRtl}
            />
            <div className="sidebar-divider" />
            <DesktopSidebarMenu collapsed={collapsed} rtl={rtl} menuItems={desktopSidebarOptions} />
            <div className="sidebar-divider" />
            <DesktopSidebarSettingsMenu
                collapsed={collapsed}
                settingsItems={desktopSidebarSettingsOptions}
                accountImageUri={accountImageUri}
                accountName={"João Silva"}
                accountEmail={"joao@email.com"}
                rtl={rtl}
            />
        </Sidebar>
    );
};

export default DesktopSidebar;