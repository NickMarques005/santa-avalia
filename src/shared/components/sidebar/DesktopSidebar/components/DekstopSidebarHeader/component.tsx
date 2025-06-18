import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import CircleLogoApp from "@/shared/components/logo/CircleLogoApp";
import { DesktopSidebarHeaderProps } from "./types";
import styles from './DesktopSidebarHeader.module.scss';

const DesktopSidebarHeader = ({
    collapsed, handleToggleSidebarCollapse,
    handleToggleSidebarRtl }: DesktopSidebarHeaderProps) => {

    const { navigateToMainRoot } = useMainNavigation();

    return (
        <div className={styles.sidebarHeader}>
            <div
                className={styles.sidebarHeaderToggleContainer}
                style={{
                    justifyContent: collapsed ? "center" : "space-between",
                }}
            >
                {!collapsed && (
                    <button className={styles.sidebarToggle} onClick={handleToggleSidebarRtl}>
                        <BaseIcon name="FaRetweet" color="#fff" size={24} />
                    </button>
                )}
                <button className={styles.sidebarToggle} onClick={handleToggleSidebarCollapse}>
                    <BaseIcon name={collapsed ? "FaBars" : "FaXmark"} color="#fff" size={24} />
                </button>
            </div>
            <CircleLogoApp showLabel={!collapsed} isLink={true} navigateTo={() => navigateToMainRoot()} />
        </div>
    )
};

export default DesktopSidebarHeader;