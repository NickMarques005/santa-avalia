
import { useDesktopSidebar } from "@/providers/app/DesktopSideBarProvider";
import DesktopSidebar from "@/shared-components/sidebar/DesktopSidebar";
import { Outlet } from "react-router-dom";
import "./styles.css";
import { desktopSidebarOptions, desktopSidebarSettingsOptions } from "@/resources/options/DesktopSidebarOptions";
import { useUser } from "@/providers/user/UserProvider";
import WaitPage from "@/pages/app/wait/WaitPage";
import { useDesktopSidebarOptionHandler } from "@/hooks/options/useDesktopSidebarOptionHandler";
import { useAuth } from "@/providers/auth/AuthProvider";

const DesktopLayout = () => {

    const {
        collapsed,
        rtl,
        desktopLocation,
        handleToggleSidebarCollapse,
        handleToggleSidebarRtl
    } = useDesktopSidebar();
    const { logoutUser } = useAuth();

    const { handleOptionClick } = useDesktopSidebarOptionHandler({ logout: logoutUser});

    const { userLoading, user } = useUser();

    return (
        <>
            {
                !user && userLoading ? <WaitPage/> :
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
                        desktopMenuItems={desktopSidebarOptions}
                        desktopMenuSettingItems={desktopSidebarSettingsOptions}
                        user={user}
                        handleOptionClick={handleOptionClick}
                    />
                    <main className="desktop-content">
                        <Outlet />
                    </main>
                </div>}
        </>
    );
};

export default DesktopLayout;