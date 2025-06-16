import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { CircleLogoApp } from "@/shared/components/logo/CircleLogoApp";

interface DesktopSidebarHeaderProps {
    collapsed: boolean;
    handleToggleSidebarCollapse: () => void;
    handleToggleSidebarRtl: () => void;
}

export const DesktopSidebarHeader = ({
    collapsed, handleToggleSidebarCollapse,
    handleToggleSidebarRtl }: DesktopSidebarHeaderProps) => {

    const { navigateToMainRoot } = useMainNavigation();

    return (
        <div className="sidebar-header">
            <div
                className="sidebar-header-toggle-container"
                style={{
                    justifyContent: collapsed ? "center" : "space-between",
                }}
            >
                {!collapsed && (
                    <button className="sidebar-toggle" onClick={handleToggleSidebarRtl}>
                        <BaseIcon name="FaRetweet" color="#fff" size={24} />
                    </button>
                )}
                <button className="sidebar-toggle" onClick={handleToggleSidebarCollapse}>
                    <BaseIcon name={collapsed ? "FaBars" : "FaXmark"} color="#fff" size={24} />
                </button>
            </div>
            <CircleLogoApp showLabel={!collapsed} isLink={true} navigateTo={() => navigateToMainRoot()} />
        </div>
    )
};