import { NotificationType } from "@/features/notifications/types/notification.types";
import { NotificationTypeProps } from "../types";
import {
  FaArrowsRotate,
  FaCalendarDay,
  FaCalendarPlus,
  FaUserPen,
  FaUserPlus,
  FaFileLines,
  FaEnvelope,
  FaListCheck,
  FaPersonChalkboard,
} from "react-icons/fa6";

export const notificationTypeOptions: Record<
  NotificationType,
  NotificationTypeProps
> = {
  form: {
    icon: FaFileLines,
  },
  task: {
    icon: FaListCheck,
  },
  event: {
    icon: FaCalendarDay,
  },
  event_invitation: {
    icon: FaCalendarPlus,
  },
  event_entry_request: {
    icon: FaUserPlus,
  },
  solicitation: {
    icon: FaEnvelope,
  },
  account: {
    icon: FaUserPen,
  },
  update: {
    icon: FaArrowsRotate,
  },
  presentation: {
    icon: FaPersonChalkboard,
  },
};
