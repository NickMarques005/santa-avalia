import { NotificationStructure } from "@shared/types/features/notification/notification";

export interface NotificationCardProps {
  notification: NotificationStructure;
  isLastItem: boolean;
}

export type NotificationType = 'chat' | 'form' | 'event' | 'solicitation' | 'update';

export interface NotificationTypeProps {
  icon: string;
  gradient: string;
}
