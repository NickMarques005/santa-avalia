import { NotificationData } from "@/shared/types/features/notification/notification.types";
import type { IconType } from "react-icons";

export interface NotificationCardProps {
  notification: NotificationData;
  isLastItem: boolean;
  onMarkAsRead: (id: string) => void;
}

export interface NotificationTypeProps {
  icon: IconType;
}
