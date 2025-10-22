import { NotificationStructure } from "@/shared/types/features/notification/notification.types";

export interface NotificationsState {
  notifications: NotificationStructure[];
  unreadCount: number;
}

export type NotificationActions =
  | { type: "ADD_NOTIFICATION"; payload: NotificationStructure }
  | { type: "ADD_MULTIPLE_NOTIFICATIONS"; payload: NotificationStructure[] }
  | { type: "REMOVE_NOTIFICATION"; payload: { id: string } }
  | { type: "CLEAR_ALL_NOTIFICATIONS" }
  | { type: "MARK_AS_READ"; payload: { id: string } }
  | { type: "MARK_ALL_AS_READ" };
