
import styles from "./ChatNotificationToast.module.scss";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { ChatNotificationToastProps } from "./types";
import BaseChatToast from "../BaseChatToast";


const ChatNotificationToast: React.FC<ChatNotificationToastProps> = ({
  visible,
  message,
  sender,
  timestamp,
  onClick,
}) => {
  const timeAgo = formatDistanceToNow(new Date(timestamp), {
    addSuffix: true,
    locale: ptBR,
  });

  return (
    <BaseChatToast visible={visible} onClick={onClick}>
      <div className={styles.chatToastContent}>
        <div className={styles.iconContainer}>
          <BaseIcon name="FaComments" size={20} color="#fff" />
        </div>
        <div className={styles.textContainer}>
          <strong>{sender}</strong>
          <p>{message}</p>
        </div>
        <span className={styles.timestamp}>{timeAgo}</span>
      </div>
    </BaseChatToast>
  );
};

export default ChatNotificationToast;
