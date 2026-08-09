import { NotificationType } from "@/features/notifications/types/notification.types";
import { NotificationTypeProps } from "../types";
import {
  FaArrowsRotate,
  FaCalendarDay,
  FaCalendarPlus,
  FaUserPen,
  FaFileLines,
  FaEnvelope
} from "react-icons/fa6";

export const notificationTypeOptions: Record<
  NotificationType,
  NotificationTypeProps
> = {
  form: {
    icon: FaFileLines,
  },
  event: {
    icon: FaCalendarDay,
  },
  event_invitation: {
    icon: FaCalendarPlus,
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
};
