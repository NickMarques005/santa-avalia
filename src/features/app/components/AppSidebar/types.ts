import { ToggleHandlers } from "@/shared/hooks/toggle/useToggleManager";
import { AppSidebarMenuKey, SidebarSettingsStructure, SidebarStructure } from "@/shared/types/components/sidebar.types";
import { Location } from "react-router-dom";
import { UserData } from "@/features/user/types/user.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface AppSidebarProps {
  appLocation: Location;
  menuItems: SidebarStructure[];
  toolsItems: SidebarSettingsStructure[];
  user: UserData | null;
  handleOptionClick: (key: AppSidebarMenuKey) => void;
  toggles: Record<string, ToggleHandlers>;
  className?: string;
  userRole?: UserRole;
}