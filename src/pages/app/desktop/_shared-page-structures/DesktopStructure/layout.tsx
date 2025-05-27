
import { useDesktopSidebar } from "@/providers/app/DesktopSideBarProvider";
import DesktopSidebar from "@/shared-components/sidebar/DesktopSidebar";
import { Outlet } from "react-router-dom";
import styles from "./desktopStructure.module.css";
import { desktopSidebarOptions, desktopSidebarSettingsOptions } from "@/resources/options/DesktopSidebarOptions";
import { useUser } from "@/providers/user/UserProvider";
import WaitPage from "@/pages/app/wait/WaitPage";
import { useDesktopSidebarOptionHandler } from "@/hooks/options/useDesktopSidebarOptionHandler";
import { useAuth } from "@/providers/auth/AuthProvider";
import { useAuthNavigation } from "@/hooks/navigation/nav-types/useAuthNavigation";
import { useEffect } from "react";

const DesktopLayout = () => {

    const {
        collapsed,
        rtl,
        desktopLocation,
        handleToggleSidebarCollapse,
        handleToggleSidebarRtl
    } = useDesktopSidebar();

    const { logoutUser } = useAuth();
    const { navigateToSignIn } = useAuthNavigation();

    const { handleOptionClick } = useDesktopSidebarOptionHandler({ logout: () => navigateToSignIn({replace: true }, logoutUser())});

    const { userLoading, user, verifySessionUser } = useUser();

    // Verifica se usuário está autenticado ou não
    useEffect(() => {
        if(!user) verifySessionUser();
    }, [user])

    return (
        <>
            {
                !user && userLoading ? <WaitPage/> :
                <div
                    className={styles.desktopLayout}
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
                    <main className={styles.desktopContent}>
                        <Outlet />
                    </main>
                </div>}
        </>
    );
};

export default DesktopLayout;