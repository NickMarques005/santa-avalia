import React from "react";
import { AppUser } from "@/features/user/types/user.types";

export interface MainOverlaysContainerProps {
  user: AppUser;
  isUserActive: boolean;
  notificationsOpen: boolean;
  onNotificationsClose: () => void;
  notificationsTriggerRef: React.RefObject<HTMLElement>;
  accountMenuOpen: boolean;
  onAccountMenuClose: () => void;
  accountMenuTriggerRef: React.RefObject<HTMLElement>;
  awaitingApprovalOpen: boolean;
  onAwaitingApprovalClose: () => void;
  awaitingApprovalTriggerRef: React.RefObject<HTMLElement>;
}
