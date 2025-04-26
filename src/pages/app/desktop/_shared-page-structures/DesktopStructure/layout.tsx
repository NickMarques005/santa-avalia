
import { useDesktopSidebar } from "@/providers/app/DesktopSideBarProvider";
import DesktopSidebar from "@/shared-components/sidebar/DesktopSidebar";
import { Outlet } from "react-router-dom";
import "./styles.css";
import { desktopSidebarOptions } from "@/resources/options/DesktopSidebarOptions";

const DesktopLayout = () => {

    const {
        collapsed,
        rtl,
        desktopLocation,
        handleToggleSidebarCollapse,
        handleToggleSidebarRtl
    } = useDesktopSidebar();

    return (
        <div 
        className="desktop-layout"
        style={{
            flexDirection: rtl ? 'row-reverse' : 'row'
        }}
        >
            <DesktopSidebar
                collapsed={collapsed}
                rtl={rtl}
                desktopLocation={desktopLocation}
                handleToggleSidebarCollapse={handleToggleSidebarCollapse}
                handleToggleSidebarRtl={handleToggleSidebarRtl}
                menuItems={desktopSidebarOptions}
            />
            <main className="desktop-content">
                <Outlet />
            </main>
        </div>
    );
};

export default DesktopLayout;