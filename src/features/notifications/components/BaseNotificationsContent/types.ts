import { NotificationStructure } from "@/shared/types/features/notification/notification.types";
import { NotificationType } from "../NotificationCard/types";

export interface BaseNotificationsContentProps {
    notifications: NotificationStructure<NotificationType>[];
    onClose?: () => void;
}