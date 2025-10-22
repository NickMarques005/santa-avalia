export interface ChatNotificationToastProps {
  visible: boolean;
  message: string;
  sender: string;
  timestamp: string | Date;
  onClick?: () => void;
}
