
import { DesktopSidebarMenuKey, SidebarSettingsStructure } from "@shared/types/components/sidebar";

export interface DesktopSidebarSettingsMenuProps {
    rtl: boolean;
    collapsed: boolean;
    settingsItems: SidebarSettingsStructure[];
    accountImageUri?: string;
    accountName?: string;
    accountEmail?: string;
    handleOptionClick: (key: DesktopSidebarMenuKey) => void;
}