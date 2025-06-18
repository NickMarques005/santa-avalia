
import { useDesktopSidebar } from "@/app/providers/app/DesktopSideBarProvider";
import { Outlet } from "react-router-dom";
import styles from "./DesktopStructure.module.scss";
import { desktopSidebarOptions, desktopSidebarSettingsOptions } from "@/resources/options/DesktopSidebarOptions";
import { useUser } from "@/app/providers/user/UserProvider";
import { useDesktopSidebarOptionHandler } from "@/shared/hooks/options/useDesktopSidebarOptionHandler";
import { useEffect } from "react";
import { useSignOut } from "@/shared/hooks/auth/useSignOut";
import DesktopSidebar from "@/shared/components/sidebar/DesktopSidebar/component";
import WaitPage from "@/features/wait/pages/WaitPage";

const DesktopLayout = () => {

    const {
        collapsed,
        rtl,
        desktopLocation,
        handleToggleSidebarCollapse,
        handleToggleSidebarRtl
    } = useDesktopSidebar();

    const { handleLogout } = useSignOut();

    const { handleOptionClick } = useDesktopSidebarOptionHandler(
        {
            logout: handleLogout
        });

    const { userLoading, user, verifySessionUser } = useUser();

    // Verifica se usuário está autenticado ou não
    useEffect(() => {
        if (!user) verifySessionUser();
    }, [user]);

    return (
        <>
            {
                !user && userLoading ? <WaitPage /> :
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