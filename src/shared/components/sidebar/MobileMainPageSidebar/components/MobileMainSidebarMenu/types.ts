import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";

export interface MobileMainSidebarMenuProps {
  menuItems?: SidebarStructure[];
  userRole?: UserRole;
  onNavigate?: (path: string) => void;
}