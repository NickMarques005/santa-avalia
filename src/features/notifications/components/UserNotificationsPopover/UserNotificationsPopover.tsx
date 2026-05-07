import React from "react";
import styles from "./UserNotificationsPopover.module.scss";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { UserNotificationsPopoverProps } from "./types";
import BaseNotificationsContent from "../BaseNotificationsContent/BaseNotificationsContent";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext";

const UserNotificationsPopover: React.FC<UserNotificationsPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  style,
  placement = "bottom-end",
}) => {
  const { notifications } = useNotifications();

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.notificationPopoverContainer}
      maxWidth={488}
      maxHeight={800}
      style={style}
      overflowEnabled={false}
      placement={placement}
    >
      <BaseNotificationsContent
        onClose={onClose}
        notifications={notifications}
      />
    </BasePopover>
  );
};

export default UserNotificationsPopover;
