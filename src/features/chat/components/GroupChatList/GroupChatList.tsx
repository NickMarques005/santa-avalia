import { GroupChatListProps } from "./types";
import styles from "./GroupChatList.module.scss";
import CounterBadge from "@/shared/components/primitives/badge/CounterBadge";
import images from "@/shared/utils/ui/images/images";

const GroupChatList = ({ event, groups, onSelectGroup }: GroupChatListProps) => {
  return (
    <div className={styles.container}>
      {groups.map((group) => (
        <div
          key={group.id}
          className={styles.card}
          onClick={() => onSelectGroup(group)}
        >
          <div className={styles.leftSection}>
            <div className={styles.iconContainer}>
              <img className={styles.imageIcon} alt={"group-chat-icon"} src={images.chat_images.logo.santaavalia_chat_vector_icon} />
            </div>
            <div className={styles.texts}>
              <div className={styles.title}>{group.title}</div>
              <div className={styles.subtitle}>Última mensagem do grupo...</div>
            </div>
          </div>
          <div className={styles.badgeWrapper}>
            <CounterBadge count={3} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default GroupChatList;