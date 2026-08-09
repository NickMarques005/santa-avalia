import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { UserData } from "@/features/user/types/user.types";

export interface MainSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  menuItems?: SidebarStructure[];
  userRole?: UserRole;
  user?: UserData | null;
  className?: string;
  width?: number | string;
  closeOnEsc?: boolean;
}


