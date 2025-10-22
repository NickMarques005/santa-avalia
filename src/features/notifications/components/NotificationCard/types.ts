import { NotificationStructure } from "@/shared/types/features/notification/notification.types";

export interface NotificationCardProps {
  notification: NotificationStructure;
  isLastItem: boolean;
}

export type NotificationType = 'chat' | 'form' | 'event' | 'solicitation' | 'update';

export interface NotificationTypeProps {
  icon: string;
}
