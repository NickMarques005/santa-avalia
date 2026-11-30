import React from "react";
import NotificationController from "@/features/notifications/controller/NotificationController";
import UserMenuPopover from "@/shared/components/navigation/UserMenuPopover/UserMenuPopover";
import AwaitingApprovalPopover from "@/shared/components/overlay/popover/AwaitingApprovalPopover";
import { MainOverlaysContainerProps } from "./types";

const MainOverlaysContainer: React.FC<MainOverlaysContainerProps> = ({
  user,
  isUserActive,
  notificationsOpen,
  onNotificationsClose,
  notificationsTriggerRef,
  accountMenuOpen,
  onAccountMenuClose,
  accountMenuTriggerRef,
  awaitingApprovalOpen,
  onAwaitingApprovalClose,
  awaitingApprovalTriggerRef,
}) => {
  if (!isUserActive) {
    return (
      <AwaitingApprovalPopover
        isOpen={awaitingApprovalOpen}
        onClose={onAwaitingApprovalClose}
        triggerRef={awaitingApprovalTriggerRef}
        name={user.name}
        email={user.email ?? ""}
        avatarUri={user.avatar}
        status={user.status as "awaiting_approval"}
        placement="bottom-end"
      />
    );
  }

  return (
    <>
      <NotificationController
        isOpen={notificationsOpen}
        onClose={onNotificationsClose}
        triggerRef={notificationsTriggerRef}
        placement="bottom-end"
      />

      <UserMenuPopover
        isOpen={accountMenuOpen}
        onClose={onAccountMenuClose}
        triggerRef={accountMenuTriggerRef}
      />
    </>
  );
};

export default MainOverlaysContainer;
