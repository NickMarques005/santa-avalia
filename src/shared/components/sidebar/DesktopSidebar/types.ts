import { DesktopSidebarMenuKey, SidebarSettingsStructure, SidebarStructure } from "@/shared/types/components/sidebar";
import { UserData } from "@/shared/types/user/user";
import { Location } from "react-router-dom";

export interface DesktopSidebarProps {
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
