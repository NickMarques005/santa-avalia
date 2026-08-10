import { MobileUserSidebarVariant } from "../../types";

export interface MobileUserSidebarHeaderProps {
  onClose: () => void;
  userName: string;
  username: string;
  accountImageUri?: string | null;
  variant?: MobileUserSidebarVariant;
  onNotificationsToggle?: () => void;
  isNotificationsOpen?: boolean;
}