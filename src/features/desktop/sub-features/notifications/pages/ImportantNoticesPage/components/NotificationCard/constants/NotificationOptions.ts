import { NotificationType, NotificationTypeProps } from "../types";

export const notificationTypeOptions: Record<NotificationType, NotificationTypeProps> = {
  chat: {
    icon: 'FaMessage',
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  form: {
    icon: 'FaFileLines',
    gradient: 'linear-gradient(135deg, #9a93fb, #4245e3)',
  },
  event: {
    icon: 'FaCalendarDay',
    gradient: 'linear-gradient(135deg, #e9437a, #a32121)',
  },
  solicitation: {
    icon: 'FaUserPlus',
    gradient: 'linear-gradient(135deg, #ff7591, #d13d3f)',
  },
  update: {
    icon: 'FaArrowsRotate',
    gradient: 'linear-gradient(135deg, #ff9966, #ff5e62)',
  },
};
