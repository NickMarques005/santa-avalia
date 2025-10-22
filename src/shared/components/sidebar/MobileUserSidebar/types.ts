import { UserRole } from "@/shared/types/auth/userRole.types";
import { SidebarStructure } from "@/shared/types/components/sidebar.types";

export type MobileUserSidebarVariant = "dark" | "light";

export interface MobileUserSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  username: string;
  accountImageUri?: string | null;
  menuItems?: SidebarStructure[];
  width?: number | string;
  closeOnEsc?: boolean;
  userRole?: UserRole;
  variant?: MobileUserSidebarVariant;
  onChatToggle?: () => void;
  isChatOpen?: boolean;
  onNotificationsToggle?: () => void;
  isNotificationsOpen?: boolean;
}