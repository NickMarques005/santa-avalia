import { createContext } from "react";
import { NotificationStructure } from "@/shared/types/features/notification/notification.types";
import { NotificationActions } from "./types";

export interface NotificationsContextType {
  notifications: NotificationStructure[];
  dispatch: React.Dispatch<NotificationActions>;
  unreadCount: number;
}

export const NotificationsContext = createContext<NotificationsContextType>(
  {} as NotificationsContextType
);
