import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { Location } from "react-router-dom";

export interface MobileAdminSidebarMenuProps {
  menuItems: SidebarMenuItem[];
  userRole?: UserRole;
  adminLocation: Location<any>;
}