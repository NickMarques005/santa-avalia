import { Location } from "react-router-dom";
import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface AppSidebarMenuProps {
  menuItems: SidebarMenuItem[];
  appLocation: Location<unknown>;
  userRole?: UserRole;
}
