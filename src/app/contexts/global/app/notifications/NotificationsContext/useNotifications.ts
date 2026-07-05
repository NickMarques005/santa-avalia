import { useContext } from "react";
import { NotificationsContext } from "./NotificationsContext";

export const useNotifications = () => {
  const context = useContext(NotificationsContext);
  if (!context)
    throw new Error(
      "useNotifications deve ser usado dentro de NotificationsProvider",
    );
  return context;
};
