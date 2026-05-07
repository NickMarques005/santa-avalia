import { NotificationType, NotificationTypeProps } from "../types";
import {
  FaArrowsRotate,
  FaCalendarDay,
  FaFileLines,
  FaMessage,
  FaUserPlus,
} from "react-icons/fa6";

export const notificationTypeOptions: Record<
  NotificationType,
  NotificationTypeProps
> = {
  chat: {
    icon: FaMessage,
  },
  form: {
    icon: FaFileLines,
  },
  event: {
    icon: FaCalendarDay,
  },
  solicitation: {
    icon: FaUserPlus,
  },
  update: {
    icon: FaArrowsRotate,
  },
};
