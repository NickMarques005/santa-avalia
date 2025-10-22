
import { ToggleHandlers } from "@/shared/hooks/toggle/useToggleManager";
import { DesktopSidebarMenuKey, SidebarSettingsStructure } from "@/shared/types/components/sidebar.types";

export interface DesktopSidebarSettingsMenuProps {
    rtl: boolean;
    collapsed: boolean;
    settingsItems: SidebarSettingsStructure[];
    accountImageUri?: string;
    accountName?: string;
    accountEmail?: string;
    handleOptionClick: (key: DesktopSidebarMenuKey) => void;
    toggles: Record<string, ToggleHandlers>;
}