import React from "react";
import UserNotificationsPopover from "@/features/notifications/components/UserNotificationsPopover";
import UserMenuPopover from "@/shared/components/navigation/UserMenuPopover/component";
import { MainOverlaysContainerProps } from "./types";

const MainOverlaysContainer: React.FC<MainOverlaysContainerProps> = ({
  notificationsOpen,
  onNotificationsClose,
  notificationsTriggerRef,
  accountMenuOpen,
  onAccountMenuClose,
  accountMenuTriggerRef,
}) => {

  console.log(notificationsTriggerRef);

  return (
    <>
      <UserNotificationsPopover
        isOpen={notificationsOpen}
        onClose={onNotificationsClose}
        triggerRef={notificationsTriggerRef}
        placement="bottom-start"
        style={{ height: "50rem" }}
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