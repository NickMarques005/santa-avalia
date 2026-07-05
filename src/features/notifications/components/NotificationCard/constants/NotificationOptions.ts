import { NotificationType } from "@/shared/types/features/notification/notification.types";
import { NotificationTypeProps } from "../types";
import {
  FaArrowsRotate,
  FaCalendarDay,
  FaCalendarPlus,
  FaUserPen,
  FaFileLines,
  FaMessage,
  FaEnvelope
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
