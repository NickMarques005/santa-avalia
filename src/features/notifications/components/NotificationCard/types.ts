import { NotificationData } from "@/features/notifications/types/notification.types";
import type { IconType } from "react-icons";

export interface NotificationCardProps {
  notification: NotificationData;
  isLastItem: boolean;
  onMarkAsRead: (id: string) => void;
}

export interface NotificationTypeProps {
  icon: IconType;
}
