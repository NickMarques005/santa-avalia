import { NotificationStructure } from "../../features/notification/notification.types";

export interface NotificationsMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  unread: number;
}

export interface NotificationsPage {
  notifications: NotificationStructure[];
  meta: NotificationsMeta;
}
