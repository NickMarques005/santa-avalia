import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { MobileUserSidebarVariant } from "../../types";
import { UserMainOptionKey } from "@/shared/types/ui/menu/user-main-menu.types";

export interface MobileUserSidebarMenuProps {
  menuItems: SidebarStructure[];
  userRole?: UserRole;
  variant?: MobileUserSidebarVariant;
  onItemClick?: (key: UserMainOptionKey ) => void;
}