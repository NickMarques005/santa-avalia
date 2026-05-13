import React from "react";
import UserNotificationsPopover from "@/features/notifications/components/UserNotificationsPopover";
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
        email={user.email}
        status={user.status as "awaiting_approval"}
        placement="bottom-end"
      />
    );
  }

  return (
    <>
      <UserNotificationsPopover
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