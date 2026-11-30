import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { Location } from "react-router-dom";

export interface MobileAppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems?: SidebarStructure[];
  width?: number | string;
  closeOnEsc?: boolean;
  userRole?: UserRole;
  appLocation: Location<unknown>;
}