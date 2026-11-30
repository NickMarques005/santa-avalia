import { ToggleHandlers } from "@/shared/hooks/toggle/useToggleManager";
import { DesktopSidebarMenuKey, SidebarSettingsStructure, SidebarStructure } from "@/shared/types/components/sidebar.types";
import { UserData } from "@/features/user/types/user.types";
import { Location } from "react-router-dom";

export interface DesktopSidebarProps {
    rtl: boolean;
    collapsed: boolean;
    handleToggleSidebarCollapse: () => void;
    handleToggleSidebarRtl: () => void;
    desktopLocation: Location<unknown>;
    desktopMenuItems: SidebarStructure[];
    desktopMenuSettingItems: SidebarSettingsStructure[];
    user: UserData | null;
    handleOptionClick: (key: DesktopSidebarMenuKey) => void;
    toggles: Record<string, ToggleHandlers>;
}
