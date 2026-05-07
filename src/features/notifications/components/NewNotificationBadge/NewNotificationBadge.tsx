import React from "react";

import CounterBadge from "@/shared/components/primitives/badge/CounterBadge";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext";
import { NewNotificationsBadgeProps } from "./types";

const NewNotificationsBadge: React.FC<NewNotificationsBadgeProps> = ({
  className,
  style,
  size,
}) => {
  const { unreadCount } = useNotifications();

  if (!unreadCount || unreadCount <= 0) return null;

  return (
    <CounterBadge
      count={unreadCount}
      className={className}
      style={style}
      size={size}
    />
  );
};

export default React.memo(NewNotificationsBadge);
