import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";

export interface MobileMainPageSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems?: SidebarStructure[];
  width?: number | string;
  closeOnEsc?: boolean;
  userRole?: UserRole;
}