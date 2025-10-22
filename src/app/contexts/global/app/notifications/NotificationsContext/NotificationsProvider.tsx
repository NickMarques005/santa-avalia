import { useReducer, useEffect } from "react";
import { NotificationsContext } from "./NotificationsContext";
import {
  NotificationsState,
  NotificationActions,
} from "./types";
import { mockNotifications } from "@/shared/mocks/notificationMockData";

const initialState: NotificationsState = {
  notifications: [],
  unreadCount: 0,
};

const calculateUnreadCount = (notifications: NotificationsState["notifications"]) =>
  notifications.filter((n) => !n.read).length;

const reducer = (
  state: NotificationsState,
  action: NotificationActions
): NotificationsState => {
  switch (action.type) {
    case "ADD_NOTIFICATION": {
      const notifications = [action.payload, ...state.notifications];
      return {
        notifications,
        unreadCount: calculateUnreadCount(notifications),
      };
    }

    case "ADD_MULTIPLE_NOTIFICATIONS": {
      const notifications = [...action.payload, ...state.notifications];
      return {
        notifications,
        unreadCount: calculateUnreadCount(notifications),
      };
    }

    case "REMOVE_NOTIFICATION": {
      const notifications = state.notifications.filter(
        (n) => n.id !== action.payload.id
      );
      return {
        notifications,
        unreadCount: calculateUnreadCount(notifications),
      };
    }

    case "CLEAR_ALL_NOTIFICATIONS": {
      return {
        notifications: [],
        unreadCount: 0,
      };
    }

    case "MARK_AS_READ": {
      const notifications = state.notifications.map((n) =>
        n.id === action.payload.id ? { ...n, read: true } : n
      );
      return {
        notifications,
        unreadCount: calculateUnreadCount(notifications),
      };
    }

    case "MARK_ALL_AS_READ": {
      const notifications = state.notifications.map((n) => ({
        ...n,
        read: true,
      }));
      return {
        notifications,
        unreadCount: 0,
      };
    }

    default:
      return state;
  }
};

export const NotificationsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Mock para desenvolvimento
  useEffect(() => {
    dispatch({
      type: "ADD_MULTIPLE_NOTIFICATIONS",
      payload: mockNotifications,
    });
  }, []);

  return (
    <NotificationsContext.Provider
      value={{
        notifications: state.notifications,
        unreadCount: state.unreadCount,
        dispatch,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
};