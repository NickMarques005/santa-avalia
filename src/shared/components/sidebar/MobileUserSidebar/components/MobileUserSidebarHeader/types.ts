import { MobileUserSidebarVariant } from "../../types";

export interface MobileUserSidebarHeaderProps {
  onClose: () => void;
  userName: string;
  username: string;
  accountImageUri?: string | null;
  variant?: MobileUserSidebarVariant;
  onChatToggle?: () => void;
  isChatOpen?: boolean;
  onNotificationsToggle?: () => void;
  isNotificationsOpen?: boolean;
}