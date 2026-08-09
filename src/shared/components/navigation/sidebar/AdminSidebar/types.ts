import { ToggleHandlers } from "@/shared/hooks/toggle/useToggleManager";
import { AdminSidebarMenuKey, SidebarSettingsStructure, SidebarStructure } from "@/shared/types/components/sidebar.types";
import { UserData } from "@/features/user/types/user.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { Location } from "react-router-dom";

export interface AdminSidebarProps {
    adminLocation: Location<any>;
    menuItems: SidebarStructure[];
    toolsItems: SidebarSettingsStructure[];
    user: UserData | null;
    handleOptionClick: (key: AdminSidebarMenuKey) => void;
    toggles: Record<string, ToggleHandlers>;
    className?: string;
    userRole?: UserRole;
}