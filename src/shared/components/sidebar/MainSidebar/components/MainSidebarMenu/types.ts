import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";

export interface MainSidebarMenuProps {
  menuItems?: SidebarStructure[];
  userRole?: UserRole;
  onNavigate?: (path: string) => void;
}