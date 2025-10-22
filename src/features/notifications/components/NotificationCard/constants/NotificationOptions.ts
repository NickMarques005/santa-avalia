import { NotificationType, NotificationTypeProps } from "../types";

export const notificationTypeOptions: Record<NotificationType, NotificationTypeProps> = {
  chat: { icon: 'FaMessage' },
  form: { icon: 'FaFileLines' },
  event: { icon: 'FaCalendarDay' },
  solicitation: { icon: 'FaUserPlus' },
  update: { icon: 'FaArrowsRotate' },
};