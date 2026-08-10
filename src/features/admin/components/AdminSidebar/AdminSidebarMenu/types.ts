import { Location } from "react-router-dom";
import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface AdminSidebarMenuProps {
  menuItems: SidebarMenuItem[];
  adminLocation: Location<any>;
  userRole?: UserRole;
}