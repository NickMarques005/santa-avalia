export interface DesktopSidebarHeaderProps {
    collapsed: boolean;
    handleToggleSidebarCollapse: () => void;
    handleToggleSidebarRtl?: () => void;
    showControls: boolean;
}