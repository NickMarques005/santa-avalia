import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { Location } from "react-router-dom";

export interface MobileDesktopSidebarMenuProps {
  menuItems: SidebarStructure[];
  userRole?: UserRole;
  desktopLocation: Location<unknown>;
}