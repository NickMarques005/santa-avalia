import React from "react";
import { AppUser } from "@/shared/types/user/user.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface MainMobileOverlaysContainerProps {
  mainMenuOpen: boolean;
  onMainMenuClose: () => void;
  showUserSidebar: boolean;
  userAccountOpen: boolean;
  onUserAccountClose: () => void;
  userName?: string | null;
  username?: string | null;
  accountImageUri?: string | null;
  userRole?: UserRole;
  onChatToggle: () => void;
  isChatOpen: boolean;
  onNotificationsToggle: () => void;
  isNotificationsOpen: boolean;
  isAwaitingApproval: boolean;
  awaitingApprovalOpen: boolean;
  onAwaitingApprovalClose: () => void;
  awaitingApprovalTriggerRef: React.RefObject<HTMLElement>;
  user?: AppUser | null;
}