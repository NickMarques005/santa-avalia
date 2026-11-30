import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { Location } from "react-router-dom";

export interface DesktopSidebarMenuProps {
    collapsed: boolean;
    rtl: boolean;
    menuItems: SidebarStructure[];
    desktopLocation: Location<unknown>;
    userRole?: UserRole;
}