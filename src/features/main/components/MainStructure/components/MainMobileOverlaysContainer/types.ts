import { UserRole } from "@/shared/types/auth/userRole.types";

export interface MainMobileOverlaysContainerProps {
  // Main Menu Sidebar
  mainMenuOpen: boolean;
  onMainMenuClose: () => void;

  // User Account Sidebar (only for tablet-large-down)
  showUserSidebar: boolean;
  userAccountOpen: boolean;
  onUserAccountClose: () => void;
  userName?: string;
  username?: string;
  accountImageUri?: string | null;
  userRole?: UserRole;

  // User sidebar toggles
  onChatToggle: () => void;
  isChatOpen: boolean;
  onNotificationsToggle: () => void;
  isNotificationsOpen: boolean;
}
